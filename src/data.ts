/* =====================================================================
   Portfolio Content — Shamyraj SM
   ===================================================================== */

export const profile = {
  name: "Shamyraj SM",
  first: "Shamyraj",
  role: "Web & Mobile App Developer · Aspiring Product Founder",
  stack: ["React Native", "React", "Node.js", "MongoDB", "SQLite"],
  location: "Theni, Tamil Nadu, India",
  /** IANA time zone */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock */
  timezoneLabel: "IST",
  intro:
    "I build fast websites and cross-platform mobile apps for clients—and I'm turning real-world user workflows into scalable software products.",
  links: {
    github: "https://github.com/shamyrajsm",
    linkedin: "https://linkedin.com/in/shamyraj-s-m",
    leetcode: "https://leetcode.com/u/LrKhILZNr6",
    email: "shamyraj1234@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "https://shamyraj.vercel.app",
  title: "Shamyraj SM · Web & Mobile App Developer",
  description:
    "Portfolio of Shamyraj SM — Web & Mobile App Developer and aspiring product founder building MERN and React Native software from Theni, Tamil Nadu, India.",
};

/** Signature shown in the header, loading screen and book covers. */
export const signature = {
  text: "Shamyraj",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to client projects",
  headline: "I build fast web apps, mobile tools, and future products.",
  work: {
    heading: "Products & systems built end to end.",
    intro:
      "Case studies across offline-first React Native utilities and full-stack MERN applications.",
  },
  projects: {
    heading: "Built from real workflows.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé, copy my email, or connect on LinkedIn & GitHub.",
  deskNote: "Open to Web & Mobile App Client Projects · Building toward a Product-Based Company",
  deskNoteSmall: "Theni, India · Remote",
  photoCaption: "Theni, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it concise so it fits without clipping. */
export const about = {
  paragraphs: [
    "I'm a B.Tech Artificial Intelligence and Data Science student at Bannari Amman Institute of Technology (2023–2027) and a full-stack web and mobile developer. I work directly with clients to turn ideas into responsive web platforms and React Native mobile apps.",
    "My long-term mission is building a product-based software company. Every client project sharpens how I design systems, solve data bottlenecks, and ship software people enjoy using.",
  ],
  values: [
    "Offline-first UX: fast, zero-lag local data before network bloat.",
    "End-to-end ownership: UI, REST APIs, database schema, and delivery.",
    "CS fundamentals in action: DSA, DBMS, OOPs, OS, and Networks.",
    "Client work to products: turning real workflows into scalable tools.",
  ],
  /** Set to "" to hide */
  award: "Google Cloud Agentic AI Day 2025 & AWS Solutions Architecture Certified",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "quickNotify", value: "scheduleAlert(sqlite, docImg)" },
    { key: "notesApi", value: "POST /api/notes -> MERN CRUD" },
    { key: "founderCfg", value: "MERN + RN · clientReady: true" },
  ],
};

/** The 4 big numbers/highlights under the hero. */
export const metrics = [
  { value: "Web + App", label: "End-to-end delivery across MERN & React Native" },
  { value: "Offline-1st", label: "Local SQLite architecture for zero-lag mobile UX" },
  { value: "Full CRUD", label: "REST API & database systems built from scratch" },
  { value: "2023–27", label: "B.Tech in AI & Data Science · Cloud Certified" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "quicknotify",
    tag: "Mobile Product",
    title: "QuickNotify — Timetable & Doc Alert App",
    summary:
      "Automated timetable notifications paired with offline in-app document image storage.",
    problem:
      "Students and busy professionals miss critical class or meeting updates when schedules change and reference files are buried across folders.",
    approach: [
      "Built QuickNotify using React Native (Expo) for cross-platform mobile UX",
      "Architected local SQLite storage for schedules and document images",
      "Automated timely timetable alerts with instant offline document recall",
    ],
    result: [
      { value: "Offline-1st", label: "zero-latency local SQLite" },
      { value: "In-App Docs", label: "instant image reference" },
    ],
    stack: ["React Native", "Expo", "SQLite"],
    diagram: [
      { label: "Schedule Input", kind: "in" },
      { label: "SQLite Storage", kind: "db" },
      { label: "Doc-to-Image Cache", kind: "aws" },
      { label: "Alert Trigger", kind: "ai" },
      { label: "Instant Recall", kind: "out" },
    ],
  },
  {
    id: "quick-revision-notes",
    tag: "Web Application",
    title: "Quick Revision Notes App",
    summary:
      "Full-stack MERN web app with custom REST APIs and full CRUD for concise revision cards.",
    problem:
      "Long-form note apps slow down rapid review sessions when learners need structured, bite-sized summaries under tight deadlines.",
    approach: [
      "Built a clean React interface designed for rapid, distraction-free review",
      "Engineered Node.js and Express.js REST APIs with full CRUD validation",
      "Connected MongoDB for structured note persistence and fast retrieval",
    ],
    result: [
      { value: "Full CRUD", label: "end-to-end MERN REST API" },
      { value: "Rapid Recall", label: "bite-sized revision cards" },
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "REST API"],
    diagram: [
      { label: "Client UI", kind: "in" },
      { label: "REST API Layer", kind: "aws" },
      { label: "CRUD Validation", kind: "ai" },
      { label: "MongoDB Store", kind: "db" },
      { label: "Fast Retrieval", kind: "out" },
    ],
  },
];

/** First entry = your current/main work. The rest = education. */
export const experience = [
  {
    role: "Freelance Web & Mobile Developer",
    company: "Client Projects & Product R&D",
    period: "Present",
    place: "Theni / Remote",
    points: [
      "Consult directly with clients to scope, design, and build custom websites and mobile apps.",
      "Architect full-stack web solutions (MERN) and cross-platform mobile apps (React Native).",
      "Develop reusable internal tools and MVP frameworks toward launching a product-based company.",
    ],
  },
  {
    role: "B.Tech in Artificial Intelligence and Data Science",
    company: "Bannari Amman Institute of Technology",
    period: "2023 – 2027",
    place: "Sathyamangalam",
    points: [
      "CGPA: 7.37 · Coursework in DSA, DBMS, OOPs, OS & Networks · AWS, Google Cloud, Cisco & Udemy certified.",
    ],
  },
  {
    role: "Higher Secondary Education",
    company: "Vailankanni Matha Matric Higher Secondary School",
    period: "Theni",
    place: "Theni",
    points: ["Completed higher secondary education in Theni, Tamil Nadu."],
  },
];

/** The first project gets the large card. */
export const projects = [
  {
    title: "QuickNotify — Timetable & Doc Alert App",
    tag: "Mobile Product · Offline-First",
    description:
      "React Native (Expo) and SQLite mobile utility combining automated timetable notifications with in-app document image storage for instant offline recall.",
    stack: ["React Native", "Expo", "SQLite"],
    repo: "https://github.com/shamyrajsm",
    live: "",
    image: "/images/quicknotify.png",
  },
  {
    title: "Quick Revision Notes App",
    tag: "Web Application · MERN Stack",
    description:
      "Full-stack MERN web app with custom REST APIs and full CRUD operations, built around clean, concise revision cards for rapid exam preparation.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "REST API"],
    repo: "https://github.com/shamyrajsm",
    live: "",
    image: "/images/quick-notes.png",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Shamyraj SM", sub: "Web & Mobile Developer", color: "#17214d" },
  about: { title: "About me", sub: "Founder vision & craft", color: "#1d2a63" },
  work: { title: "Selected work", sub: "Mobile & MERN builds", color: "#8f5d19" },
  projects: { title: "Projects", sub: "Apps shipped & live", color: "#733024" },
  journey: { title: "My journey", sub: "How I got here", color: "#1b445e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#5c2444" },
  contact: { title: "Contact", sub: "Let's build something", color: "#945b18" },
};

/** The roadmap. */
export const journey = [
  {
    year: "2023",
    title: "Started B.Tech in AI & DS",
    place: "Bannari Amman Institute of Technology",
    text: "Built foundations in C, Java, DSA, OOPs, and DBMS.",
    tag: "Education",
  },
  {
    year: "2024",
    title: "Mastered Core Systems & Python",
    place: "Cisco & Udemy",
    text: "Completed Cisco Python Essentials 1 & OS Basics and Udemy C Programming.",
    tag: "Foundations",
  },
  {
    year: "2025",
    title: "Shipped QuickNotify & Notes App",
    place: "React Native + MERN",
    text: "Built offline-first SQLite mobile alerts and full-stack CRUD web apps.",
    tag: "Shipping",
  },
  {
    year: "2025",
    title: "Cloud & Agentic AI Certified",
    place: "AWS & Google Cloud",
    text: "Earned AWS Solutions Architecture & Google Cloud Agentic AI Day 2025.",
    tag: "Cloud & AI",
  },
  {
    year: "2026",
    title: "Client Delivery & Product Vision",
    place: "Theni / Remote",
    text: "Delivering client websites & mobile apps while building toward a product-based company.",
    tag: "Founder Path",
  },
];

export const moreRepos = [
  { name: "DSA & Problem Solving", note: "C, Java & Python solutions · LeetCode" },
  { name: "React Native + SQLite", note: "Offline-first mobile utilities & local storage" },
  { name: "MERN REST APIs", note: "Full CRUD backends with Express & MongoDB" },
  { name: "Cloud & Agentic AI", note: "AWS Solutions Architecture & Google Cloud" },
];

export const skills = [
  {
    group: "Mobile Development",
    items: ["React Native", "Expo", "SQLite", "Offline Storage"],
  },
  {
    group: "Web Full-Stack",
    items: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    group: "Languages",
    items: ["Java", "C", "JavaScript", "Python"],
  },
  {
    group: "Cloud & AI",
    items: ["AWS Solutions Architecture", "Google Cloud", "Agentic AI Basics"],
  },
  {
    group: "CS Foundations",
    items: [
      "Data Structures & Algorithms",
      "DBMS",
      "OOPs",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];
