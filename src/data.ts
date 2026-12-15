export const profile = {
  name: "Hasan Rana",
  title: "Software Engineer (Frontend)",
  resume: "https://drive.google.com/uc?export=download&id=1FB5K-7FOkNadGImHhOEwANrjfkugc8yM",
  stackLine: "React.js · Vue.js · TypeScript · Next.js · Nuxt",
  location: "Chattogram, Bangladesh",
  email: "hasanrana178821@gmail.com",
  years: "4.5+",
  summary:
    "Software Engineer (Frontend) with 4.5+ years of experience building and contributing to the delivery of production-ready digital products across Real-Estate, FinTech and SaaS. Experienced in translating product requirements into scalable, intuitive user experiences and delivering complex workflows, including loan provisioning, BNPL, and real estate platforms. Strong in end-to-end feature ownership, product collaboration, API integration, and frontend architecture, with a focus on usability, performance, reliability, and business impact.",
};

export const links = {
  github: "https://github.com/hasanrana21",
  linkedin: "https://linkedin.com/in/hasanrana21",
  medium: "https://medium.com/@hasanrana178821",
  email: `mailto:${profile.email}`,
};

export const focus = [
  { n: "01", title: "Start from the user problem", text: "I clarify the requirement and the outcome before choosing a solution, then own the feature through to release." },
  { n: "02", title: "Design for reuse", text: "Components with clear APIs and consistent patterns, so teams ship faster without rewriting UI." },
  { n: "03", title: "Make failure states first-class", text: "Loading, error and empty states are part of the product, especially in financial workflows where trust matters." },
  { n: "04", title: "Protect quality and performance", text: "I set code standards, refactor early and keep the runtime fast. Maintainability is a feature." },
  { n: "05", title: "Secure by default", text: "User input and sessions are untrusted. XSS, CSRF and CSP fundamentals shape how I write front-end code." },
  { n: "06", title: "Collaborate across disciplines", text: "Close work with product, design and backend: agreed API contracts, early feedback and clear communication." },
  { n: "07", title: "Strong fundamentals", text: "JavaScript depth, data structures and algorithms and C/C++ foundations sharpen how I reason about trade-offs." },
  { n: "08", title: "AI as a force multiplier", text: "AI-driven workflows speed up R&D and delivery, while architecture, review and correctness stay human decisions." },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages & Frameworks", items: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Vue.js 2/3", "Nuxt", "HTML5", "CSS3"] },
  { group: "State & Data Flow", items: ["Redux", "Pinia", "Vuex", "REST API integration", "Loading & error handling"] },
  { group: "UI Engineering", items: ["Component architecture", "Figma-to-UI", "Responsive design", "Tailwind CSS", "Material UI", "Vuetify", "Element Plus", "react-i18next"] },
  { group: "Engineering Practices", items: ["Code standards", "Refactoring", "Performance optimization", "Debugging (Chrome DevTools)", "Cross-functional delivery", "R&D"] },
  { group: "Quality & Security (working knowledge)", items: ["Jest", "React Testing Library", "XSS · CSRF · CSP", "Accessibility"] },
  { group: "Computer Science", items: ["Data Structures & Algorithms", "C/C++", "OOP", "Problem solving"] },
  { group: "Tooling & AI", items: ["Git & GitHub", "Chart.js / ApexCharts", "CKEditor", "Claude", "ChatGPT", "Gemini", "Codex"] },
];

export const experience = [
  {
    role: "Software Engineer (Frontend)",
    company: "Blubird Interactive Ltd",
    place: "Remote",
    period: "Sep 2023 – Present",
    points: [
      "Architected and scaled production-grade real-estate web applications using Vue.js (Vue 2/3, Pinia), focusing on reusable component patterns, responsive UI, and optimal runtime performance.",
      "Drove architectural decisions across the frontend, establishing code standards and scalability guidelines adopted by the engineering team.",
      "Work cross-functionally with product and backend teams to ship features.",
      "Collaborated cross-functionally with product and backend teams to turn ambiguous business requirements into robust, user-centric features, owning them from solution design through release.",
      "Led technical R&D and AI-driven development workflows, evaluating tools to accelerate delivery and resolve complex frontend bottlenecks.",
    ],
  },
  {
    role: "Frontend Developer (Contractual)",
    company: "Buildnw",
    place: "Remote",
    period: "May 2022 – Jul 2022",
    points: [
      "Led frontend architecture and execution of a secure loan-provisioning (buy-now-pay-later) web application using React.js, Next.js, and Redux.",
      "Defined the core structure, design, and user workflows, delivering a high-performance, responsive interface with multi-language support using react-i18next.",
      "Partnered with backend engineers to design optimized REST API payloads, ensuring reliable data synchronization and clear error handling across financial workflows.",
    ],
  },
  {
    role: "Junior Frontend Developer",
    company: "iQuantile LLC",
    place: "Dhaka",
    period: "Jan 2022 – Aug 2023",
    points: [
      "Designed and developed core modules for Quantibly, an NGO SaaS platform: employee history management, dynamic reporting, and board member management.",
      "Worked with UI/UX designers and backend teams to build responsive, accessible, high-performance interfaces from design specs.",
      "Performed testing, debugging (Chrome DevTools), and refactoring, resolving UI issues to keep the production environment stable.",
    ],
  },
];

export const projects = [
  {
    name: "Buildnw (Aajil)",
    variant: "fin" as "fin" | "re" | "ngo",
    image: "/projects/buildnw.jpg",
    kind: "Fintech · BNPL · Saudi Arabia",
    text: "Secure loan-provisioning and buy-now-pay-later web app. I led the frontend: structure, workflows, multi-language support and API error handling for financial flows.",
    stack: ["Next.js", "React.js", "Redux", "Tailwind CSS", "react-i18next"],
    href: "https://aajil.sa/",
  },
  {
    name: "My Broker Cloud",
    variant: "re" as "fin" | "re" | "ngo",
    image: "/projects/mybrokercloud.jpg",
    kind: "AI real-estate platform",
    text: "Real-estate platform built at Blubird with reusable component patterns, rich content editing and data visualization.",
    stack: ["Vue.js", "Pinia", "Element Plus", "Vuetify", "CKEditor", "ApexCharts"],
    href: "https://mybrokercloud.com/",
  },
  {
    name: "Quantibly",
    variant: "ngo" as "fin" | "re" | "ngo",
    image: "/projects/quantibly.jpg",
    kind: "NGO SaaS platform",
    text: "Employee history, dynamic reporting and board member management for NGOs, built in close collaboration with design and backend.",
    stack: ["Vue.js", "Vuex", "Tailwind CSS", "Chart.js", "Popper.js"],
    href: "https://quantibly.com/",
  },
];

export const earlierProjects = [
  { name: "Flash Shoots", text: "Full-stack photography booking app with payments, reviews and an admin dashboard." },
  { name: "Laptop Village", text: "Full-stack laptop store with authentication, orders and admin product management." },
  { name: "Dining Out", text: "Full-stack restaurant app with cart, orders and an admin food dashboard." },
];

export const solving: { name: string; handle: string; href: string; live: boolean; stats: [string, string | null][] }[] = [
  // live: true = numbers load automatically on the deployed site. Coding Ninjas has no public API, so fill its values by hand (or leave null to hide the tiles).
  { name: "LeetCode", handle: "hasan_rana", href: "https://leetcode.com/u/hasan_rana/", live: true, stats: [["Solved", null], ["Contest rating", null], ["Best streak", null]] },
  { name: "Codeforces", handle: "hasanrana_21", href: "https://codeforces.com/profile/hasanrana_21", live: true, stats: [["Rating", null], ["Max rating", null], ["Rank", null]] },
  { name: "Coding Ninjas", handle: "Code360 profile", href: "https://www.naukri.com/code360/profile/1cce4fb1-fea9-4762-9890-2d19fc484511", live: false, stats: [["Solved", null], ["Level", null], ["Badges", null]] },
];

export const writing = [
  { title: "Think in a React Way", href: "https://hasanrana178821.medium.com/think-in-a-react-way-80b5f662f1f8" },
  { title: "10 JavaScript Things Developers Should Know", href: "https://hasanrana178821.medium.com/10-javascript-thing-developers-should-know-7760e5dd99c1" },
  { title: "Common JavaScript Interview Questions", href: "https://hasanrana178821.medium.com/common-javascript-interview-question-9a7b1a6d8f73" },
  { title: "JavaScript Behind the Scenes", href: "https://hasanrana178821.medium.com/overview-of-some-javascript-things-behind-the-scene-d955834f7c10" },
];

export const education = [
  { title: "CSE Fundamental", org: "Phitron", note: "12-month course", tags: ["C", "C++", "Data Structure", "Algorithm", "OOP", "Database", "Software Development"] },
  { title: "Web Development Course (6 months)", org: "Programming Hero", note: "Certificate", href: "https://drive.google.com/file/d/11ns9hPC59ZDPKLvDV1eE-M-rcSq6RHVv/view?usp=sharing" },
  { title: "Responsive Web Design", org: "freeCodeCamp", note: "Certificate", href: "https://drive.google.com/file/d/10rCE7_6aSsiT8v08vNdHKt9MX10Se9-O/view?usp=sharing" },
];
