export const PROFILE = {
  name: "Yashika",
  fullName: "Yashika Parashar",
  initials: "YP",
  email: "yuhiiyashi@gmail.com",
  linkedin: "https://www.linkedin.com/in/yuhiiyashi6/", 
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_PARAS = [
  "I am a Software Developer with 1+ year of professional experience in developing modern web applications. My primary expertise is React.js, JavaScript, responsive UI development, reusable components, and API integration.",
  "During my professional journey, I have contributed to enterprise-level applications involving role-based access control, document management, approval workflows, and data handling.",
  "Alongside frontend development, I have knowledge of Node.js, Express.js, MongoDB, and REST APIs. I am continuously improving my full-stack development skills and enjoy solving real-world problems through technology.",
];

export const STATS = [
  { icon: "briefcase", value: "1+", label: "Years Professional Experience" },
  { icon: "atom", value: "React.js", label: "Core Development Focus" },
  { icon: "building", value: "Enterprise", label: "Application Experience" },
  { icon: "layers", value: "MERN", label: "Stack Knowledge" },
];

export const SKILLS = [
  {
    icon: "code",
    title: "Frontend",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design", "Reusable Components", "Form Validation"],
  },
  {
    icon: "server",
    title: "Backend Knowledge",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    icon: "plug",
    title: "Integration",
    items: ["REST API Integration", "SAP API Integration"],
  },
  {
    icon: "puzzle",
    title: "Development Concepts",
    items: [
      "Role-Based Access Control (RBAC)",
      "API Integration",
      "Conditional Rendering",
      "Multi-Level Approval Workflows",
      "File Upload",
      "Document Management",
      "Version Control",
    ],
  },
  { icon: "wrench", title: "Tools", items: ["VS Code", "Postman", "Git", "GitLab", "GitHub"] },
  { icon: "sparkles", title: "AI Development Tools", items: ["GitHub Copilot", "Claude Code", "Gemini", "ChatGPT"] },
];

export const EXPERIENCE = {
  role: "Software Developer",
  company: "Enterprise software company",
  period: "August 2025 - Present",
  summary:
    "Working as a Software Developer, contributing to enterprise-level web applications with a primary focus on React.js and frontend development.",
  points: [
    "Developed responsive and reusable UI components using React.js and JavaScript.",
    "Built enterprise application interfaces with role-based access control.",
    "Implemented multi-level approval workflows and conditional rendering.",
    "Integrated REST APIs and SAP APIs.",
    "Worked on form validation, document management, file uploads, and status tracking.",
    "Improved UI functionality and application usability.",
    "Collaborated with cross-functional teams using GitLab.",
    "Used AI-assisted development tools for debugging and code optimization.",
  ],
};

export const PROJECTS = [
  {
    type: "Enterprise Web Application",
    title: "E-PaperLess System",
    desc: "A role-based paperless board meeting management application designed to simplify meeting scheduling, document management, and role-based collaboration.",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "Custom CSS", "REST APIs"],
    contributions: [
      "Developed reusable React components.",
      "Created role-based interfaces and access permissions.",
      "Implemented meeting creation and scheduling interfaces.",
      "Developed document upload and management functionality.",
      "Created meeting history and tracking interfaces.",
      "Integrated REST APIs.",
      "Improved responsive UI and user experience.",
    ],
  },
  {
    type: "Enterprise Web Application",
    title: "Cash Allotment System",
    desc: "A role-based cash management application (Admin, User, Finance and 5-level Approver roles) designed to manage requests, approval processes, and status tracking.",
    tags: ["React.js", "JavaScript", "Custom CSS", "REST APIs", "SAP API Integration"],
    contributions: [
      "Developed role-specific dashboards.",
      "Implemented multi-level approval workflows.",
      "Built request creation and file upload interfaces.",
      "Implemented Approve, Reject, and Send Back actions.",
      "Developed approval-limit-based routing interfaces.",
      "Integrated REST APIs and SAP APIs.",
      "Created administrative interfaces for user management, approval-level/limit configuration and operation-log monitoring.",
    ],
  },
];

export const FULLSTACK = [
  { title: "Node.js", desc: "Runtime fundamentals and server-side JavaScript" },
  { title: "Express.js", desc: "Routing, middleware and modular structure" },
  { title: "MongoDB", desc: "Document modelling and data access" },
  { title: "REST API Development", desc: "Designing and consuming clean endpoints" },
  { title: "Backend Architecture", desc: "Separating concerns, keeping code maintainable" },
  { title: "Data Validation", desc: "Guarding inputs on client and server" },
  { title: "Full-Stack Applications", desc: "Bringing React and the backend together" },
];

export const EDUCATION = {
  degree: "B.Tech – Computer Science & Engineering",
  clg: "Sri Aurobindo Institute Of Technology, Indore (M.P)",
  school:"ST. Sebastian's Higher Secondary School, Indore (M.P)",
  years: "2021 - 2025",
  cgpa: "CGPA: 6.68",
  certs: [
    { title: "Full Stack Web Development", org: "Coding Thinker" },
    { title: "Information Technology Excellence Programme (ITEP 2024–25)", org: "InfoBeans Foundation" },
  ],
};
