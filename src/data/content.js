export const profile = {
  monogram: "FK",
  name: "Faizan Khatib",
  title: "Full-Stack Python & Web Developer",
  location: "Dondaicha, Maharashtra, India",
  shortLocation: "Maharashtra, IN",
  pitch:
    "Aspiring Full Stack Python Developer and Computer Technology student building end-to-end web applications with React, Next.js, Flask, and the MERN stack—backed by three internships and peer-reviewed research.",
  aboutLead:
    "I'm a Computer Technology student and aspiring Full Stack Python Developer with hands-on experience across three internships, building full-stack web apps in Python, JavaScript, and TypeScript—alongside published research on technology and mental health.",
  email: "khatibfaizan141@gmail.com",
  phone: "+91 79725 33832",
  phoneHref: "tel:+917972533832",
  linkedin: "https://linkedin.com/in/faizankhatib",
  github: "https://github.com/faizankhatib-ctrl",
  resumes: [
    { label: "Full-Stack & Python Résumé", href: "/Faizan-Khatib-Resume.pdf" },
  ],
};

export const heroStats = [
  { value: 3, decimals: 0, suffix: "", label: "Tech internships" },
  { value: 56, decimals: 0, suffix: "", label: "Automated tests" },
  { value: 1, decimals: 0, suffix: "", label: "JATIR publication" },
  { value: 6, decimals: 0, suffix: "", label: "Skill domains" },
];

export const navSections = [
  { id: "hero", label: "Home", num: "00" },
  { id: "projects", label: "Projects", num: "01" },
  { id: "experience", label: "Experience", num: "02" },
  { id: "about", label: "About", num: "03" },
  { id: "skills", label: "Skills", num: "04" },
  { id: "education", label: "Education", num: "05" },
  { id: "credentials", label: "Research & Certs", num: "06" },
  { id: "contact", label: "Contact", num: "07" },
];

export const focusAreas = [
  {
    tag: "Frontend",
    title: "Frontend & UI",
    detail:
      "Crafting responsive interfaces, interactive dashboards, and progressive web apps with modern React, Next.js, and TypeScript.",
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Responsive Design", "PWA"],
  },
  {
    tag: "Backend",
    title: "Backend & APIs",
    detail:
      "Building REST APIs, real-time notifications, role-based access control, and secure OAuth/JWT authentication flows.",
    stack: ["Python", "Flask", "Node.js", "Express.js", "REST APIs", "Socket.io", "JWT", "Google OAuth 2.0"],
  },
  {
    tag: "Data & AI",
    title: "Databases & AI Integration",
    detail:
      "Modeling relational and real-time NoSQL databases while integrating Gemini AI assistants and foundational data science workflows.",
    stack: ["MongoDB", "PostgreSQL", "Supabase", "Firebase / Firestore", "Gemini API", "AI-Assisted Dev"],
  },
  {
    tag: "Quality",
    title: "Testing & Deployment",
    detail:
      "Ensuring reliability through Playwright E2E and automated backend test suites, shipped to Vercel, Render, and Netlify.",
    stack: ["Playwright", "Automated Testing", "Postman", "Git / GitHub", "Vercel", "Render", "Netlify"],
  },
];

export const projects = [
  {
    tag: "PROJ-01",
    year: "MERN · AI",
    title: "TaskFlow",
    subtitle: "Smart Task Management System",
    video: "/video/taskflow-demo.mp4",
    coverVariant: "kanban",
    liveUrl: "https://smart-task-management-system-omega.vercel.app/",
    problem:
      "Project teams need a single workspace to organize tasks, track time, monitor analytics, and spot schedule risks before deadlines slip.",
    approach: [
      "Built a MERN project management app with Kanban boards, time tracking, analytics, and CSV/PDF export.",
      "Added a Gemini-powered AI assistant that turns plain English into structured tasks and flags project risks.",
      "Implemented JWT authentication, role-based access, and Socket.io notifications; verified with Playwright E2E tests.",
    ],
    result:
      "Shipped a live full-stack task platform combining real-time Socket.io collaboration, AI task generation, and Playwright E2E coverage.",
    stack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Socket.io",
      "Gemini API",
      "JWT",
      "Playwright",
    ],
  },
  {
    tag: "PROJ-02",
    year: "Next.js · Flask",
    title: "Hairdrama Tech",
    subtitle: "Task Management Web Application",
    video: "/video/hairdrama-demo.mp4",
    coverVariant: "workflow",
    liveUrl: "https://hairdrama-tech.vercel.app",
    problem:
      "Coordinating team task assignment, filtering, and role-based permissions requires a typed frontend backed by a tested relational API and reliable notifications.",
    approach: [
      "Built a full-stack task manager with a Next.js (TypeScript) frontend and Python Flask REST API on Supabase PostgreSQL, with Google OAuth 2.0 and JWT authentication.",
      "Implemented task CRUD, filtering, assignment, role-based access, and dashboard stats; wrote 56 automated tests.",
      "Added Gmail SMTP email notifications via a background thread; deployed the frontend on Vercel.",
    ],
    result:
      "Delivered a production-deployed task manager backed by 56 automated tests, Supabase PostgreSQL persistence, and background email alerts.",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "Flask",
      "Supabase",
      "PostgreSQL",
      "Google OAuth 2.0",
      "JWT",
      "Gmail SMTP",
      "Vercel",
    ],
  },
];

export const experiences = [
  {
    tag: "01",
    role: "Data Science Intern",
    company: "The Skybrisk",
    period: "Sep 2026 – Dec 2026",
    type: "3-Month Internship",
    bullets: [
      "Successfully completed a three-month Data Science internship and received a Certificate of Completion.",
    ],
    stack: ["Python", "Data Science"],
  },
  {
    tag: "02",
    role: "Frontend Developer Intern",
    company: "Vier Labs",
    period: "Oct 2025 – Jan 2026",
    type: "Agency",
    bullets: [
      "Developed front-end components for a live client project at Vier Labs, an agency.",
      "Built and implemented UI components using the MERN stack (MongoDB, Express.js, React.js, Node.js).",
      "Integrated Firebase and Firestore for real-time database functionality and data management within the application.",
    ],
    stack: ["React.js", "MERN Stack", "Firebase", "Firestore"],
  },
  {
    tag: "03",
    role: "Web Development Intern",
    company: "Codveda Technologies",
    period: "Aug 2025 – Sep 2025",
    type: "Internship",
    bullets: [
      "Worked on developing and maintaining front-end and back-end components for web-based projects.",
      "Enhanced skills in HTML, CSS, JavaScript, and Python while contributing to live project modules.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Python"],
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3", "SQL", "C", "C++", "Java"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Responsive Web Design", "Progressive Web Apps (PWA)"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "Flask", "REST APIs", "Socket.io", "JWT", "Google OAuth 2.0"],
  },
  {
    label: "Databases & Services",
    items: ["MongoDB", "PostgreSQL", "Firebase", "Firestore", "Supabase"],
  },
  {
    label: "Tools & Deployment",
    items: ["Git", "GitHub", "Postman", "Playwright", "VS Code", "Vercel", "Render", "Netlify"],
  },
  {
    label: "AI & Core Skills",
    items: [
      "Gemini API",
      "AI Coding Assistants",
      "AI-Assisted Debugging",
      "Code Generation",
      "Documentation",
      "Problem Solving",
      "Business Logic",
      "Requirement Understanding",
      "Debugging",
      "Rapid Learning",
    ],
  },
];

export const education = [
  {
    period: "2023 – 2027",
    title: "B.Tech in Computer Technology",
    org: "Ahinsa Institute of Technology · Dondaicha, Maharashtra",
    detail: "Undergraduate Degree",
  },
  {
    period: "2023",
    title: "HSC (12th)",
    org: "Maharashtra State Board · Maharashtra, India",
    detail: "72.00%",
  },
  {
    period: "2021",
    title: "SSC (10th)",
    org: "Maharashtra State Board · Maharashtra, India",
    detail: "70.40%",
  },
];

export const publications = [
  {
    title: "Digital Minds, Troubled Hearts: A Survey on Technology and Mental Health Among Young Adults",
    journal: "Journal of Academic Trends & Innovative Research (JATIR), Vol. 2, Issue 6",
    date: "Jun 2026",
    url: "https://jatir.org/article.php?paperid=140305",
    bullets: [
      "Co-authored a peer-reviewed paper on how smartphone, social media, and AI use affect young adults' well-being in India.",
      "Published in JATIR with Fakir Mohammad Kasim Salim Shah, Shaikh Ammar Shaikh Vajid, and Prof. Kalpesh Marathe; awarded a Certificate of Research Publication.",
    ],
  },
];

export const certifications = [
  {
    title: "Full Stack Python Training",
    issuer: "ITVIEW Inspired Learning",
    period: "02/26 – 08/26",
  },
  {
    title: "Machine Learning Course",
    issuer: "Scholiverse Educare Private Limited",
    period: "2025",
    badge: "Grade A",
  },
  {
    title: "Web Development Course",
    issuer: "Internshala Trainings, Scholiverse Educare Pvt. Ltd.",
    period: "2025",
  },
];
