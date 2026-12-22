export const profile = {
  name: "Samunder Singh",
  firstName: "Samunder",
  title: "Design Engineer at C-DAC Bangalore",
  shortRole: "Design Engineer · AI & GPU Systems",
  roles: [
    "GPU Design Engineer",
    "AI/ML Systems Engineer",
    "Compiler & Runtime Builder",
    "Open Source Contributor",
  ],
  typewriterLines: [
    "Hi, I'm Samunder Singh",
    "Building Custom GPU Stacks",
    "Compiling LLMs for the Edge",
    "PyTorch · OpenCL · C++ · CUDA",
  ],
  location: "Bengaluru, Karnataka, India",
  avatar: "/avatar.png",
  resume: "/samunder_singh.pdf",
  headline:
    "Building LLMs for the edge, Vision AI, and the compiler & runtime software stack behind custom GPU hardware.",
  summary:
    "I'm an AI/ML Design Engineer working at the intersection of LLMs, distributed systems, GPU computing, and AI infrastructure. Currently at C-DAC Bengaluru, I build 1B–7B small language models with a focus on distributed training, inference optimization, quantization, and deployment. I also work on the software stack for custom GPU hardware — OpenCL kernels, RISC-V, POCL, compiler/runtime development — and enabling PyTorch-like AI workloads on custom accelerators.",
  extra:
    "Previously at Lincode I built and deployed production ML/CV systems using PyTorch, YOLO, DETR, CLIP, TensorRT, torch.compile, and distributed training. I'm passionate about LLM systems, GPU programming, compilers, AI accelerators, and hardware–software co-design, and actively contribute to open source including Unify Ivy, Keras, and CrossGL.",
  highlights: [
    { value: "89+", label: "GitHub Repositories" },
    { value: "80+", label: "PRs Merged in Unify Ivy" },
    { value: "6", label: "Keras OpenVINO PRs" },
    { value: "1B–7B", label: "Edge SLMs & Custom GPU" },
  ],
  education: {
    degree: "B.Tech in Electrical, Electronics and Communications Engineering",
    school: "Tezpur University, Assam, India",
    years: "2020 – 2024",
  },
  experience: [
    {
      company: "C-DAC Bangalore",
      shortName: "CD",
      url: "https://www.cdac.in/",
      role: "Design Engineer",
      location: "Bengaluru, India",
      dates: "Jul 2026 – Present",
      stack: ["PyTorch", "C++", "OpenCL", "RISC-V", "POCL", "Quantization", "SLMs"],
      bullets: [
        "SLM Training & Inference: Building end-to-end infrastructure for distributed SLM training and inference, covering training pipelines, inference optimization, and quantization for in-house 1B–7B parameter models.",
        "Custom GPU Accelerator Stack: Developing the software stack for a custom GPU accelerator at the compiler/runtime level using OpenCL kernels, a RISC-V POC, and POCL to run efficient AI/LLM workloads.",
        "Frameworks & LLM Inference: Enabling PyTorch-like AI frameworks and LLM inference on custom hardware, bridging low-level kernels and compilers with high-level AI workloads.",
      ],
    },
    {
      company: "Lincode.ai",
      shortName: "LC",
      url: "https://lincode.ai/",
      role: "Associate Data Scientist",
      location: "Bengaluru, India",
      dates: "Sep 2024 – Jul 2026",
      stack: ["PyTorch DDP", "YOLOv8", "DETR", "CLIP", "TensorRT", "MCP", "Django"],
      bullets: [
        "Synthetic Data Pipeline: Built and shipped a structured defect library pipeline covering defect generation, augmentation, and dataset versioning to solve rare-class imbalance in industrial inspection.",
        "Distributed Training & Cloud Storage: Scaled training across multi-GPU, multi-host clusters using PyTorch DDP and integrated multi-bucket cloud storage (AWS S3, DigitalOcean Spaces, Storj).",
        "Defect Detection & Inference: Trained and deployed YOLOv8, DETR, CLIP, segmentation, and PaddleOCR pipelines; optimized serving with torch.compile and TensorRT for edge and cloud.",
        "MCP Server & Explainability: Built an MCP server and custom AI tools for LLM-driven workflow automation; applied K-Means, DBSCAN, Grad-CAM, and SHAP for defect discovery and explanations.",
      ],
    },
    {
      company: "Lincode.ai",
      shortName: "LC",
      url: "https://lincode.ai/",
      role: "Data Science Intern",
      location: "United States (Remote)",
      dates: "May 2024 – Sep 2024",
      stack: ["YOLO", "DETR", "PaddleOCR", "Django", "OpenCV"],
      bullets: [
        "Developed and integrated object detection models (YOLO, DETR) into production inspection pipelines, improving real-time defect detection accuracy.",
        "Built image augmentation pipelines to improve model generalization across diverse manufacturing lines.",
        "Contributed to the Django-MongoDB backend — API performance improvements, bug fixes, and production deployment of segmentation and PaddleOCR pipelines.",
      ],
    },
    {
      company: "Unify.AI (Ivy)",
      shortName: "UN",
      url: "https://github.com/ivy-llc/ivy",
      role: "Top Open-Source Contributor",
      location: "Remote",
      dates: "Feb 2024 – May 2024",
      stack: ["PyTorch", "JAX", "TensorFlow", "PaddlePaddle", "XLA / SHLO"],
      bullets: [
        "Merged 80+ PRs across JAX, PyTorch, TensorFlow, and PaddlePaddle backends — implementing activation/statistical functions, fixing critical test suites, and reviewing PRs.",
        "Worked on deep transpiler and compiler internals, complex dtypes across backends, and SHLO/XLA improvements.",
        "Built an LLM comparison & ranking playground with a live global leaderboard allowing side-by-side prompting and voting.",
      ],
    },
  ],
  projects: [
    {
      name: "Vetra",
      subtitle: "Mobile-First Multi-Family LLM Inference Engine",
      url: "https://github.com/samthakur587/Vetra",
      docsUrl: "",
      tags: ["C++17", "Mobile NPU/GPU/CPU", "Android arm64-v8a", "C API", "CMake"],
      category: "GPU & Compilers",
      language: "C++",
      stars: 0,
      featured: true,
      year: "2026",
      description:
        "Lightweight, zero-bloat C++17 LLM inference engine built from scratch to run across mobile CPU, GPU, and NPU targets (-fno-exceptions, -fno-rtti, plain C ABI, custom .llmpk model packaging, and Android 16 KB page-aligned builds).",
    },
    {
      name: "Tvarant (torch_tvarant)",
      subtitle: "Out-of-Tree PyTorch Backend for RISC-V GPGPU",
      url: "https://github.com/samthakur587/Tvarant",
      docsUrl: "https://samthakur587.github.io/Tvarant/",
      tags: ["C++", "PyTorch", "OpenCL", "POCL", "RISC-V", "JIT Fusion"],
      category: "GPU & Compilers",
      language: "C++",
      stars: 1,
      featured: true,
      year: "2026",
      description:
        "Open-source out-of-tree PyTorch device backend for the Tvarant RISC-V SIMT GPGPU (Xilinx Alveo U55C). Develop on a CPU simulator, deploy via OpenCL → POCL → libtvarant, with a JIT graph compiler for LLM inference fusion.",
    },
    {
      name: "SLX",
      subtitle: "Shader-Compiled Deep Learning Framework",
      url: "https://github.com/samthakur587/SLX",
      docsUrl: "",
      tags: ["Slang", "PyTorch", "Python", "CUDA", "Custom Shaders"],
      category: "GPU & Compilers",
      language: "Python",
      stars: 0,
      featured: true,
      year: "2025",
      description:
        "High-performance deep learning framework on top of PyTorch supporting custom shader-based CUDA kernels compiled through Slang for tighter kernel–operator integration and low-level GPU optimization.",
    },
    {
      name: "Distributed GPU Training & Qwen3.5-9B",
      subtitle: "Multi-Node Training & LoRA Fine-Tuning",
      url: "https://github.com/samthakur587",
      docsUrl: "",
      tags: ["PyTorch", "DeepSpeed ZeRO", "Unsloth", "TRL", "k3s", "NCCL/RCCL"],
      category: "LLM & Vision",
      language: "Python",
      stars: 0,
      featured: true,
      year: "2026",
      description:
        "Multi-node GPU training stack spanning RTX 2060 and AMD MI300X clusters with torchrun, NCCL/RCCL, k3s orchestration, and DeepSpeed ZeRO; fine-tuned Qwen3.5-9B with LoRA via Unsloth and HuggingFace TRL.",
    },
    {
      name: "CrossGL Translator",
      subtitle: "Universal Bidirectional Shader IR",
      url: "https://github.com/samthakur587/CrossGL-Translator_sam",
      docsUrl: "",
      tags: ["Python", "Compiler IR", "Vulkan", "Metal", "DirectX", "OpenGL"],
      category: "GPU & Compilers",
      language: "Python",
      stars: 0,
      featured: false,
      year: "2025",
      description:
        "Universal shader intermediate representation enabling bidirectional translation between CrossGL and native GPU shader languages across Metal, DirectX, Vulkan, and OpenGL.",
    },
    {
      name: "YOLO LangChain Agent",
      subtitle: "Natural-Language Vision Model Ops",
      url: "https://github.com/samthakur587/yolo_agent",
      docsUrl: "",
      tags: ["YOLOv8", "LangChain", "OpenAI", "Python", "Agents"],
      category: "LLM & Vision",
      language: "Python",
      stars: 1,
      featured: false,
      year: "2026",
      description:
        "Agentic workflow integrating Ultralytics YOLO with LangChain and OpenAI so engineers can train, validate, export, and deploy object detection models through natural language.",
    },
    {
      name: "Shruti-Drishti",
      subtitle: "Fifth Elephant Hackathon Award Winner",
      url: "https://github.com/samthakur587/shruti-drishti",
      docsUrl: "",
      tags: ["MediaPipe", "TensorFlow", "CNN / LSTM", "Flask", "Python"],
      category: "LLM & Vision",
      language: "Python",
      stars: 0,
      featured: false,
      year: "2024",
      description:
        "Real-time Indian Sign Language recognition translating continuous hand and pose landmarks into text/speech at 90%+ accuracy with MediaPipe, CNN, and LSTM.",
    },
  ],
  webDesigns: [
    {
      name: "CRUNCH BLR",
      subtitle: "3D Interactive Storefront · Cold-Pressed Protein Bars",
      liveUrl: "https://protine-bar-ten.vercel.app/",
      codeUrl: "https://github.com/samthakur587/protine-bar",
      domainLabel: "protine-bar-ten.vercel.app",
      thumbnail: "/web_designs/crunch-blr.png",
      year: "2026",
      accent: "Three.js 3D · Dynamic Flavour Theming",
      tags: ["Next.js 15", "Three.js", "Motion", "Tailwind CSS", "TypeScript"],
      description:
        "Interactive D2C web experience for cold-pressed protein bars featuring a real-time Three.js 3D bar showcase, site-wide flavour theming across five bold flavours, interactive hero choreography, and cart flow.",
    },
    {
      name: "cocoa comes home",
      subtitle: "Tailoring Made Convenient · Luxury Editorial Studio",
      liveUrl: "https://homes-web-xi.vercel.app/",
      codeUrl: "https://github.com/samthakur587/homes_web",
      domainLabel: "homes-web-xi.vercel.app",
      thumbnail: "/web_designs/homes-web.png",
      year: "2026",
      accent: "GSAP · Lenis · Three.js · Sanity CMS",
      tags: ["Next.js 16", "GSAP", "Three.js", "Lenis", "Sanity", "Supabase"],
      description:
        "Editorial doorstep tailoring experience for Bengaluru (Pickup · Design · Stitch · Deliver) with fluid Lenis scrolling, GSAP motion, interactive booking popup, B&W theme toggle, MapLibre integration, and Sanity CMS.",
    },
  ],
  papers: [
    {
      title: "Round the Sink, Not the Basis: Learned Sink Rounding for Low-Bit LLM Quantization",
      authors: "Yongkang Yang, Yi Liu, Yangrong Hu, Peijie Dong, et al.",
      venue: "arXiv:2612.21533",
      date: "Dec 2026",
      topic: "LLM Quantization",
      paperUrl: "https://arxiv.org/abs/2612.21533",
      notesUrl:
        "https://medium.com/@samthakur/i-read-this-paper-today-round-the-sink-not-the-basis-b222dd6f44be",
      notesLabel: "Read My Breakdown",
      takeaway:
        "Learned orthogonal rotations in low-bit LLM quantization primarily neutralize outliers on a single token — the attention sink. SinkRound replaces heavy dense rotations with targeted learned sink rounding for far simpler low-bit deployment.",
    },
    {
      title: "Tailor: Compiling Triton and PyTorch for a Configurable Open GPU",
      authors: "Chihyo Ahn, Shinnung Jeong, Hyesoon Kim (Georgia Tech)",
      venue: "arXiv:2612.25381",
      date: "Dec 2026",
      topic: "GPU Compilers",
      paperUrl: "https://arxiv.org/abs/2612.25381",
      notesUrl:
        "https://medium.com/@samthakur/i-read-this-paper-today-tailor-compiling-triton-and-pytorch-for-a-configurable-open-gpu-7a43752b56f9",
      notesLabel: "Read My Breakdown",
      takeaway:
        "Analyzes how progressive lowering (PyTorch graph → Triton tiles → thread/virtual ISA → open GPU assembly) handles warp width, CTA sizing, and shared memory on configurable non-NVIDIA open GPU architectures.",
    },
    {
      title: "SAM 3: Segment Anything with Concepts",
      authors: "Meta AI Research",
      venue: "arXiv:2511.16719",
      date: "Nov 2025",
      topic: "Computer Vision",
      paperUrl: "https://arxiv.org/abs/2511.16719",
      notesUrl:
        "https://medium.com/@samthakur/sam-3-the-next-evolution-in-promptable-segmentation-complete-guide-66f9f023f95f",
      notesLabel: "Read My Complete Guide",
      takeaway:
        "Unifies detection, segmentation, and tracking across images and video via Promptable Concept Segmentation (PCS) — allowing open-vocabulary concept prompts to segment every matching instance simultaneously.",
    },
    {
      title: "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale (ViT)",
      authors: "Alexey Dosovitskiy et al. (Google Research)",
      venue: "ICLR 2021 · arXiv:2010.11929",
      date: "Dec 2025",
      topic: "Computer Vision",
      paperUrl: "https://arxiv.org/abs/2010.11929",
      notesUrl:
        "https://medium.com/@samthakur/the-5-counter-intuitive-ideas-that-gave-ai-its-vision-2bd0f99887a4",
      notesLabel: "Read My Essay",
      takeaway:
        "Explored how dropping hand-crafted spatial inductive biases and treating image patches like language tokens let compute and data scale vision models beyond classic CNNs.",
    },
    {
      title: "Unbiased Multivariate Correlation Analysis (UMC)",
      authors: "Research Paper Implementation",
      venue: "Information Theory & Feature Selection",
      date: "Sep 2023",
      topic: "Statistical ML",
      paperUrl: "https://github.com/samthakur587/UMC/blob/main/UMC_paper.pdf",
      notesUrl: "https://github.com/samthakur587/UMC",
      notesLabel: "View Python Implementation",
      takeaway:
        "Implemented conditional entropy ranking, distinct-value binning, and hypercube aggregation in pure NumPy to score true multivariate feature contributions without bias.",
    },
  ],
  articles: [
    {
      title: "I Read This Paper Today: Round the Sink, Not the Basis",
      url: "https://medium.com/@samthakur/i-read-this-paper-today-round-the-sink-not-the-basis-b222dd6f44be",
      source: "Medium",
      date: "Dec 22, 2026",
      series: "Paper Breakdown",
      tags: ["Quantization", "LLM", "PyTorch"],
      excerpt:
        "Why learned rotations in low-bit LLM quantization mostly act on a single attention-sink token — and how SinkRound simplifies the math.",
    },
    {
      title:
        "I Read This Paper Today: Tailor — Compiling Triton and PyTorch for a Configurable Open GPU",
      url: "https://medium.com/@samthakur/i-read-this-paper-today-tailor-compiling-triton-and-pytorch-for-a-configurable-open-gpu-7a43752b56f9",
      source: "Medium",
      date: "Dec 21, 2026",
      series: "Paper Breakdown",
      tags: ["Compilers", "GPU", "Triton", "LLM Inference"],
      excerpt:
        "Every time a new GPU or accelerator shows up, who rewrites the compiler stack? A deep dive into progressive lowering from PyTorch & Triton to open GPUs.",
    },
    {
      title: "SAM 3: The Next Evolution in Promptable Segmentation — Complete Guide",
      url: "https://medium.com/@samthakur/sam-3-the-next-evolution-in-promptable-segmentation-complete-guide-66f9f023f95f",
      source: "Medium",
      date: "Dec 31, 2025",
      series: "Technical Guide",
      tags: ["SAM 3", "Segmentation", "Computer Vision"],
      excerpt:
        "Architecture walkthrough and practical guide to Meta AI's SAM 3 and Promptable Concept Segmentation across images and videos.",
    },
    {
      title: "The 5 Counter-Intuitive Ideas That Gave AI Its Vision",
      url: "https://medium.com/@samthakur/the-5-counter-intuitive-ideas-that-gave-ai-its-vision-2bd0f99887a4",
      source: "Medium",
      date: "Dec 19, 2025",
      series: "Deep Dive",
      tags: ["Vision Transformers", "Deep Learning", "AI"],
      excerpt:
        "From The Bitter Lesson to reading image patches like sentences — the five surprising mental models behind modern computer vision.",
    },
    {
      title:
        "Building a Conversational Document Retrieval System with FastAPI and GPT-3.5 Turbo",
      url: "https://medium.com/@samthakur/building-a-conversational-document-retrieval-system-with-fastapi-and-gpt-3-5-turbo-cd02228af85e",
      source: "Medium",
      date: "Feb 3, 2024",
      series: "Engineering Tutorial",
      tags: ["FastAPI", "RAG", "LangChain", "LLM"],
      excerpt:
        "Step-by-step engineering guide to building a production REST API for PDF ingestion, vector retrieval, and conversational Q&A.",
    },
  ],
  openSource: [
    {
      org: "Unify.AI (Ivy)",
      period: "Jun 2023 – Present",
      metric: "80+ PRs Merged",
      url: "https://github.com/ivy-llc/ivy",
      description:
        "Implemented activation and statistical operations, complex dtype support, compiler/transpiler fixes, and SHLO/XLA improvements across JAX, PyTorch, TensorFlow, and PaddlePaddle.",
    },
    {
      org: "Keras",
      period: "Aug 2024 – Present",
      metric: "6 PRs Merged",
      url: "https://github.com/keras-team/keras",
      description:
        "Implemented NumPy-compatible tensor operations and backend parity enhancements for the Keras OpenVINO backend.",
    },
    {
      org: "CrossGL / CrossTL",
      period: "Jun 2024 – May 2025",
      metric: "Universal Shader IR",
      url: "https://github.com/samthakur587/CrossGL-Translator_sam",
      description:
        "Built universal shader intermediate representation passes enabling bidirectional translation across Metal, DirectX, Vulkan, and OpenGL.",
    },
  ],
  skills: {
    "Compilers & Hardware": [
      "OpenCL",
      "POCL",
      "RISC-V",
      "CUDA",
      "Slang",
      "Custom GPU Runtime",
      "Kernel Development",
    ],
    "LLM & Distributed": [
      "PyTorch DDP",
      "DeepSpeed ZeRO",
      "Quantization",
      "SLMs (1B–7B)",
      "TensorRT",
      "torch.compile",
      "Unsloth & TRL",
      "HuggingFace Accelerate",
      "k3s",
    ],
    "ML & Computer Vision": [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "JAX",
      "YOLOv8",
      "DETR",
      "CLIP",
      "PaddleOCR",
      "OpenCV",
      "MediaPipe",
      "Grad-CAM & SHAP",
    ],
    Languages: ["Python", "C++", "CUDA", "SQL"],
    "Backend & Cloud": [
      "MCP Server",
      "FastAPI",
      "Django",
      "Docker",
      "AWS S3",
      "GCP",
      "DigitalOcean",
      "MongoDB",
      "DVC",
    ],
  },
  skillHighlights: [
    { name: "PyTorch", level: 95, category: "ML & Systems", abbr: "PT" },
    { name: "C++17", level: 88, category: "Systems", abbr: "C++" },
    { name: "Python", level: 96, category: "Languages", abbr: "PY" },
    { name: "OpenCL", level: 86, category: "GPU Stack", abbr: "CL" },
    { name: "CUDA", level: 84, category: "GPU Stack", abbr: "CU" },
    { name: "RISC-V / POCL", level: 82, category: "Hardware", abbr: "RV" },
    { name: "TensorRT", level: 85, category: "Inference", abbr: "TRT" },
    { name: "DeepSpeed", level: 84, category: "Distributed", abbr: "DS" },
    { name: "Quantization", level: 88, category: "LLM Systems", abbr: "Q4" },
    { name: "YOLOv8 / DETR", level: 92, category: "Vision AI", abbr: "CV" },
    { name: "CLIP & OCR", level: 89, category: "Vision AI", abbr: "VL" },
    { name: "JAX & Keras", level: 83, category: "Frameworks", abbr: "JX" },
    { name: "FastAPI / MCP", level: 90, category: "Backend", abbr: "API" },
    { name: "Docker & k3s", level: 84, category: "Infra", abbr: "K3S" },
    { name: "AWS S3 / GCP", level: 82, category: "Cloud", abbr: "CLD" },
    { name: "Git & Linux", level: 92, category: "Core", abbr: "SH" },
  ],
  certifications: [
    {
      name: "Generative AI with Large Language Models",
      issuer: "AWS & deeplearning.ai",
      url: "https://www.coursera.org/account/accomplishments/verify/TU3M7QWV28FW",
    },
    {
      name: "Neural Networks and Deep Learning",
      issuer: "deeplearning.ai",
      url: "https://www.coursera.org/account/accomplishments/specialization/certificate/3PWEZ8XC8FHG",
    },
    {
      name: "Supervised Machine Learning: Regression and Classification",
      issuer: "deeplearning.ai",
      url: "https://www.coursera.org/account/accomplishments/specialization/certificate/ESKL5T4G84LP",
    },
    {
      name: "Structuring Machine Learning Projects",
      issuer: "deeplearning.ai",
      url: "https://www.coursera.org/",
    },
    {
      name: "Foundations: Data, Data, Everywhere",
      issuer: "Google",
      url: "https://www.coursera.org/",
    },
  ],
  recommendations: [
    {
      name: "Daniel Lenton",
      title: "CEO at Unify | YC W23",
      url: "https://www.linkedin.com/in/daniellenton/",
      date: "May 6, 2024",
      quote:
        "Samunder has done great work during his time as a top contributor working on Ivy. His enthusiasm was infectious to those around him, and he learned a lot during the role, picking up new skills very quickly, with a drive to get things done. I would recommend him for any role involving Machine Learning infrastructure, and especially those using a lot of Python!",
    },
  ],
  fun: {
    heading: "Outside work",
    intro: "A few things that keep me moving.",
    stories: [
      {
        title: "14,000 ft. Tawang, Arunachal Pradesh",
        body: "Fourteen thousand feet in Tawang — mist on the hills, a river underfoot, and no plans except go. Trails beat parties, every time.",
        photos: [
          {
            src: "/my_photos/IMG20240330090036.jpg",
            alt: "Looking out over a mountain valley in Tawang",
            caption: "14,000 ft. Tawang, India",
          },
          {
            src: "/my_photos/IMG20240330072549.jpg",
            alt: "By a river in the hills around Tawang",
            caption: "Find a trail. Take it.",
          },
        ],
      },
      {
        title: "The Fifth Elephant Hackathon Winner",
        body: "Built Shruti-Drishti and took home the trophy at Hasgeek's Fifth Elephant Hackathon. Show up, ship, win.",
        photos: [
          {
            src: "/my_photos/hackathon-present.jpg",
            alt: "Presenting after winning The Fifth Elephant hackathon",
            caption: "Winning The Fifth Elephant Hackathon",
          },
          {
            src: "/my_photos/hackathon-collab.jpg",
            alt: "Building at The Fifth Elephant hackathon",
            caption: "Shipping live on stage",
          },
        ],
      },
    ],
    items: [
      { emoji: "🏏", title: "Cricket", detail: "Play > watch" },
      { emoji: "🥊", title: "UFC", detail: "Fight nights. Always." },
      { emoji: "🥾", title: "Trekking", detail: "Find a trail. Take it." },
      { emoji: "🏕️", title: "Camping", detail: "Less signal. More nature." },
      { emoji: "🚗", title: "Exploring", detail: "New places > same routine" },
      { emoji: "🌲", title: "Outdoors", detail: "No plans. Just go." },
      { emoji: "🏆", title: "Hackathons", detail: "Show up. Ship. Win." },
    ],
    quote:
      "Not really a party person.\nGive me a game, a trail, a tent — or a hackathon.",
  },
  contact: {
    email: "singhsamunder270@gmail.com",
    phone: "+91 8741804051",
    github: "https://github.com/samthakur587",
    linkedin: "https://linkedin.com/in/samunder-singh",
    twitter: "https://x.com/iamsamthakur011",
    medium: "https://medium.com/@samthakur",
    website: "https://samthakur.vercel.app/",
  },
} as const;

export type Profile = typeof profile;
export type Project = (typeof profile.projects)[number];
export type Experience = (typeof profile.experience)[number];
export type Paper = (typeof profile.papers)[number];
export type Article = (typeof profile.articles)[number];
