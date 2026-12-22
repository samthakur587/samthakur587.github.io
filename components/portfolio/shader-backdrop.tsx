"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type ShaderMood = "alabaster" | "chrome" | "porcelain";

const MOOD_PALETTES: Record<
  ShaderMood,
  {
    label: string;
    swatch: string;
    bg: [number, number, number];
    c1: [number, number, number];
    c2: [number, number, number];
    c3: [number, number, number];
  }
> = {
  alabaster: {
    label: "Alabaster",
    swatch: "from-neutral-400 via-neutral-200 to-white",
    bg: [0.975, 0.976, 0.982], // crisp pure gallery white
    c1: [0.76, 0.77, 0.8], // sculpted architectural silver fold
    c2: [0.87, 0.88, 0.9], // soft satin pearl trough
    c3: [1.0, 1.0, 1.0], // luminous pure white crest
  },
  chrome: {
    label: "Chrome",
    swatch: "from-neutral-600 via-neutral-300 to-white",
    bg: [0.94, 0.945, 0.955], // bright metallic pearl
    c1: [0.64, 0.655, 0.69], // bold liquid mercury ribbon
    c2: [0.81, 0.82, 0.85], // brushed platinum wave
    c3: [1.0, 1.0, 1.0], // high-gloss specular white
  },
  porcelain: {
    label: "Porcelain",
    swatch: "from-stone-400 via-stone-200 to-stone-50",
    bg: [0.98, 0.974, 0.962], // warm gallery ivory
    c1: [0.8, 0.775, 0.742], // sculpted warm travertine silk
    c2: [0.9, 0.885, 0.862], // soft linen fold
    c3: [1.0, 0.996, 0.988], // warm alabaster light
  },
};

type ShaderContextValue = {
  mood: ShaderMood;
  setMood: (mood: ShaderMood) => void;
};

const ShaderContext = createContext<ShaderContextValue>({
  mood: "alabaster",
  setMood: () => {},
});

export function useShaderMood() {
  return useContext(ShaderContext);
}

export const SHADER_MOODS = Object.entries(MOOD_PALETTES) as [
  ShaderMood,
  (typeof MOOD_PALETTES)[ShaderMood],
][];

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform vec3 u_bg;
  uniform vec3 u_c1;
  uniform vec3 u_c2;
  uniform vec3 u_c3;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Smooth vertical flow linked to scroll
    p.y -= u_scroll * 0.35;

    float t = u_time * 0.14;

    // Interactive liquid-silk cursor pull + ripple ring
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
    float md = length(p - m);
    vec2 pull = normalize(p - m + 0.0001) * exp(-md * 2.4) * 0.16;
    float ripple = sin(md * 18.0 - u_time * 2.2) * exp(-md * 3.6) * 0.06;

    // Double domain-warped sculptural silk folds
    vec2 q = vec2(
      fbm(p * 1.35 + vec2(t * 0.52, -t * 0.3) + pull),
      fbm(p * 1.35 + vec2(5.2 - t * 0.28, 1.3 + t * 0.4) - pull)
    );

    vec2 r = vec2(
      fbm(p * 1.5 + 2.6 * q + vec2(1.7, 9.2) + t * 0.24),
      fbm(p * 1.5 + 2.6 * q + vec2(8.3, 2.8) - t * 0.2)
    );

    float f = fbm(p * 1.25 + 2.3 * r) + ripple;

    // Sculptural silk wave bands, architectural contour caustics & satin crests
    float valley = smoothstep(0.18, 0.78, f);
    float silkBand = smoothstep(0.28, 0.85, q.x * 0.65 + r.y * 0.55);
    float ridge = pow(1.0 - abs(fract(f * 2.4) * 2.0 - 1.0), 3.4);
    float highlight = pow(clamp(dot(q, r) * 1.45, 0.0, 1.0), 2.0);

    // High-key luxury alabaster canvas with unmistakable sculpted monochrome silk waves
    vec3 col = u_bg;
    col = mix(col, u_c2, valley * 0.88);
    col = mix(col, u_c1, silkBand * 0.72);
    // Crisp sunlit white silk crests along fold ridges
    col = mix(col, u_c3, ridge * 0.55);
    col = mix(col, u_c3, highlight * 0.48);

    // Soft luminous pearl glow following the cursor
    float cursorBloom = exp(-md * 2.5);
    col = mix(col, u_c3, cursorBloom * 0.52);

    // Keep subtle perimeter grounding while keeping the center clean and bright for black text
    float edge = smoothstep(0.55, 1.45, length((uv - 0.5) * vec2(aspect * 0.75, 1.0)));
    col = mix(col, u_c1 * 0.96, edge * 0.22);

    // Ultra-fine gallery film grain
    float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.01;
    col += grain;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function ShaderProvider({ children }: { children: ReactNode }) {
  const [mood, setMood] = useState<ShaderMood>("alabaster");

  return (
    <ShaderContext.Provider value={{ mood, setMood }}>
      <ShaderCanvas mood={mood} />
      {children}
    </ShaderContext.Provider>
  );
}

function ShaderCanvas({ mood }: { mood: ShaderMood }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const moodRef = useRef<ShaderMood>(mood);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uBg = gl.getUniformLocation(program, "u_bg");
    const uC1 = gl.getUniformLocation(program, "u_c1");
    const uC2 = gl.getUniformLocation(program, "u_c2");
    const uC3 = gl.getUniformLocation(program, "u_c3");

    const targetMouse = { x: 0.5, y: 0.5 };
    const smoothMouse = { x: 0.5, y: 0.5 };
    let smoothScroll = 0;

    const initial = MOOD_PALETTES[moodRef.current];
    const curBg = [...initial.bg];
    const curC1 = [...initial.c1];
    const curC2 = [...initial.c2];
    const curC3 = [...initial.c3];

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function resize() {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const scale = 0.75 * dpr;
      const w = Math.max(1, Math.floor(window.innerWidth * scale));
      const h = Math.max(1, Math.floor(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    function onPointerMove(e: PointerEvent) {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    function lerpVec3(
      cur: number[],
      dst: readonly [number, number, number],
      k: number
    ) {
      cur[0] += (dst[0] - cur[0]) * k;
      cur[1] += (dst[1] - cur[1]) * k;
      cur[2] += (dst[2] - cur[2]) * k;
    }

    function frame(now: number) {
      if (!gl || !canvas) return;
      const elapsed = reducedMotion ? 1.5 : (now - start) * 0.001;

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.04;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.04;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const targetScroll = window.scrollY / maxScroll;
      smoothScroll += (targetScroll - smoothScroll) * 0.05;

      const pal = MOOD_PALETTES[moodRef.current];
      lerpVec3(curBg, pal.bg, 0.06);
      lerpVec3(curC1, pal.c1, 0.06);
      lerpVec3(curC2, pal.c2, 0.06);
      lerpVec3(curC3, pal.c3, 0.06);

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, smoothMouse.x, smoothMouse.y);
      gl.uniform1f(uScroll, smoothScroll);
      gl.uniform3f(uBg, curBg[0], curBg[1], curBg[2]);
      gl.uniform3f(uC1, curC1[0], curC1[1], curC1[2]);
      gl.uniform3f(uC2, curC2[0], curC2[1], curC2[2]);
      gl.uniform3f(uC3, curC3[0], curC3[1], curC3[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(frame);
      }
    }

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f4f4f6]"
    >
      {!fallback ? (
        <canvas ref={canvasRef} className="h-full w-full" />
      ) : (
        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_25%,rgba(195,198,208,0.45),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(180,185,198,0.4),transparent_52%),#f6f6f8]" />
      )}
    </div>
  );
}
