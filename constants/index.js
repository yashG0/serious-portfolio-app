import devShowPreview from "../assets/projects/devshow-pic.webp";
import ledgerPreview from "../assets/projects/ledger-job-application-tracker.webp";
import chalkboardPreview from "../assets/projects/chalkboard-pic.webp";
import resonancePreview from "../assets/projects/resonance-pic-1.webp";
import smartBatchPreview from "../assets/projects/smart_batch_pdf-pic.webp";

export const HERO_CONTENT = `Python, FastAPI, Django REST Framework and PostgreSQL. Currently pursuing an MCA in Nagpur.`;

export const ABOUT_TEXT = `I'm a backend developer who likes knowing what happens underneath. My focus is backend development, APIs, databases and developer tools.

I started with a BCA and am currently pursuing an MCA in Nagpur, learning by building practical backend systems and developer tools.`;

export const PROJECTS = [
  {
    title: "DevShow",
    kind: "Web platform",
    image: devShowPreview,
    description:
      "A platform for developers to showcase their work, explore projects, and share what they are building.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "React"],
    keyDecision:
      "Argon2 password hashing, 7-day JWT bearer tokens, and server-side ownership checks protect private project edits; uploads go through a Pillow WebP pipeline (max 5 images per project).",
    github: "https://github.com/yashG0/Devshow-application",
    live: "https://devshow.yashgaurkar.me",
  },
  {
    title: "Ledger",
    subtitle: "Job Application Tracker",
    kind: "Web application",
    image: ledgerPreview,
    description:
      "A job application tracker with authentication, user data isolation, and application history across hiring stages.",
    technologies: ["Django REST Framework", "PostgreSQL", "React"],
    keyDecision: null,
    github: "https://github.com/yashG0/full-stack-job-application-tracker",
    live: "https://jobtracker.yashgaurkar.me/",
  },
  {
    title: "Chalkboard",
    kind: "Desktop app",
    image: chalkboardPreview,
    description:
      "An offline desktop whiteboard with bound arrows, inline Pango text, PNG and SVG export, and local .chalk files.",
    technologies: ["Python", "GTK4", "Libadwaita"],
    keyDecision: null,
    github: "https://github.com/yashG0/chalkboard",
    live: "https://chalkboard.yashgaurkar.me",
  },
  {
    title: "Resonance",
    kind: "Desktop app",
    image: resonancePreview,
    description:
      "A Linux-first, offline-friendly desktop client for testing HTTP APIs, with local SQLite storage.",
    technologies: ["Rust", "Slint", "SQLite", "HTTP"],
    keyDecision: null,
    github: "https://github.com/yashG0/resonance-api-testing-platform",
    live: null,
  },
  {
    title: "Smart Batch PDF Toolkit",
    kind: "Local utility",
    image: smartBatchPreview,
    description:
      "A local-first toolkit for batch PDF and image tasks: merge, split, convert, compress, and extract pages.",
    technologies: ["Python", "Streamlit", "PyMuPDF", "Pillow"],
    keyDecision: null,
    github:
      "https://github.com/yashG0/Smart-Batch-Converter-PDF-Image-Processing-GUI",
    live: null,
  },
];

export const CONTACT = {
  address: "Nagpur, India",
  email: "yashgaurkar0@gmail.com",
};

export const EDUCATION = [
  {
    period: "2025 — Present",
    degree: "Master of Computer Applications",
    institution: "GH Raisoni College, Nagpur",
  },
  {
    period: "2021 — 2024",
    degree: "Bachelor of Computer Applications",
    institution: "SFS College, Nagpur",
  },
];

export const PROFILE = [
  {
    label: "01",
    title: "Backend focused",
    description: "APIs, databases, services and application architecture.",
  },
  {
    label: "02",
    title: "Understands the whole product",
    description: "Can connect a backend to a working interface.",
  },
  {
    label: "03",
    title: "Builder mindset",
    description: "Learning by creating practical software and tools.",
  },
];
