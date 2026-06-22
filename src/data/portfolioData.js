export const personalInfo = {
  name: "Paritosh Wandhare",
  role: "Full Stack Web Developer",
  tagline: "Engineering at the speed of thought — scalable systems, backend precision.",
  location: "Pune, India",
  email: "paritoshwandhare@gmail.com",
  phone: "9503551971",
  linkedin: "https://www.linkedin.com/in/paritosh-wandhare-959615290/",
  github: "https://github.com/ParitoshWandhare",
  summary: "Third-year Information Technology undergraduate and MERN Stack Developer with strong focus on backend engineering, RESTful APIs, and scalable system design. Hands-on experience building production-grade applications using Node.js, Express, MongoDB, and integrating authentication, payments, and microservices."
};

export const skills = {
  Frontend: ["React.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "MVC Architecture"],
  Databases: ["MongoDB", "SQL", "Redis", "Qdrant (Vector DB)"],
  Tools: ["Docker", "Git", "GitHub", "BullMQ", "Socket.IO", "Cloudinary"]
};

// Telemetry-style proficiency values, derived for the new skills visualization.
// These are presentational only and do not alter any resume content above.
export const skillTelemetry = [
  { label: "Node.js",     value: 92 },
  { label: "React.js",    value: 88 },
  { label: "MongoDB",     value: 85 },
  { label: "Docker",      value: 78 },
  { label: "TypeScript",  value: 82 },
];

export const projects = [
  {
    id: 1,
    title: "NxtStep",
    subtitle: "AI-Powered Interview Preparation Platform",
    role: "Full Stack Web Developer",
    period: "03/2025 – 04/2026",
    featured: true,
    highlight: "FLAGSHIP",
    description: "A real-time AI interview platform with voice-based Q&A and LLM-driven evaluation, enabling dynamic question generation, scoring, and instant feedback.",
    achievements: [
      "Built real-time voice-based Q&A with Socket.IO",
      "LLM-driven dynamic scoring & instant feedback",
      "Async job queues via BullMQ + Redis caching",
      "Scalable MVC backend with service-layer abstraction"
    ],
    tech: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Redis", "BullMQ", "Socket.IO", "OpenRouter API"],
    color: "#E8002D",
    number: "01",
    github: "https://github.com/ParitoshWandhare/NxtStep"
  },
  {
    id: 2,
    title: "StudyNotion",
    subtitle: "Full-Stack EdTech Platform",
    role: "Full Stack Web Developer",
    period: "05/2025 – 06/2025",
    featured: true,
    highlight: "FEATURED",
    description: "A production-grade EdTech platform supporting course creation, enrollment, video streaming, and progress tracking with secure payment integration.",
    achievements: [
      "Role-based JWT authentication & authorization",
      "Razorpay payment gateway integration",
      "Video streaming + progress tracking at scale",
      "Scalable REST APIs following MVC principles"
    ],
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Cloudinary"],
    color: "#FF4D00",
    number: "02",
    github: "https://github.com/ParitoshWandhare/StudyNotion_EdTech_MERN-Project"
  },
  {
    id: 3,
    title: "Orchid",
    subtitle: "AI Marketplace Assistant for Local Artisans",
    role: "Backend Developer",
    period: "09/2025 – 11/2025",
    featured: false,
    description: "Scalable backend services for an AI-powered marketplace integrating FastAPI microservices and vector search.",
    achievements: [
      "FastAPI microservices for AI workflows",
      "Vector search optimization using Qdrant",
      "Authentication, product mgmt & payment APIs",
      "Modular API design for performance"
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "FastAPI", "Gemini API", "Qdrant", "Razorpay"],
    color: "#9B59B6",
    number: "03",
    github: "https://github.com/ParitoshWandhare/online-marketplace"
  },
  {
    id: 4,
    title: "Forest Fire AI",
    subtitle: "Classification & Spread Prediction",
    role: "Machine Learning Developer",
    period: "08/2025 – 11/2025",
    featured: false,
    description: "End-to-end deep learning pipeline for forest fire detection using satellite imagery with temporal spread modeling.",
    achievements: [
      "95.8% F1-score, 92.1% IoU achieved",
      "5-day fire spread prediction via ConvLSTM",
      "Satellite imagery processing with Rasterio",
      "U-Net segmentation architecture"
    ],
    tech: ["Python", "PyTorch", "U-Net", "ConvLSTM", "OpenCV", "Rasterio"],
    color: "#FF8C00",
    number: "04",
    github: "https://github.com/ParitoshWandhare/Fire-detection"
  }
];

export const education = [
  {
    degree: "B.Tech — Information Technology",
    institution: "BRACT'S Vishwakarma Institute of Information Technology",
    shortName: "VIIT Pune",
    period: "08/2023 – 05/2027 (Expected)",
    grade: "8.55 CGPA",
    status: "current"
  },
  {
    degree: "Class XII",
    institution: "St. Paul Junior College",
    shortName: "St. Paul",
    period: "06/2020 – 03/2022",
    grade: "85.83%",
    status: "completed"
  }
];

export const certificates = [
  {
    title: "Web Development Bootcamp [MERN Stack]",
    issuer: "CodeHelp",
    icon: "🏆"
  },
  {
    title: "Google Gen AI Exchange Hackathon",
    issuer: "Hack2Skill",
    icon: "⚡"
  },
  {
    title: "Forest Fire Classification & Spread Prediction",
    issuer: "Revogreen Technologies",
    icon: "🛰️"
  }
];
