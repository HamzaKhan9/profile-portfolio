// Single source of truth for the portfolio content, taken from the resume
// (src/Assets/Hamza_Resume.pdf). Keep the two in sync when either changes.

export const profile = {
  name: "M. Hamza Khan Lodhi",
  shortName: "Hamza",
  title: "Senior Software Engineer",
  company: "Rayon Studios",
  location: "Karachi, Pakistan",
  email: "hamzalodhi03163045212@gmail.com",
  github: "https://github.com/HamzaKhan9",
  githubLabel: "github.com/HamzaKhan9",
  linkedin: "https://www.linkedin.com/in/mohammed-hamza-khan-05950b204",
  linkedinLabel: "linkedin.com/in/mohammed-hamza-khan-05950b204",
  // Shown in the footer next to the city name.
  coordinates: "24.8607° N, 67.0011° E",
  careerStart: "2022-09-01",
  resumeFileName: "Hamza_Khan_Lodhi_Resume.pdf",
};

// Whole years since the first role, e.g. 4 for Sep 2022 -> Dec 2026.
export const yearsOfExperience = () => {
  const start = new Date(profile.careerStart);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  if (
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())
  )
    years -= 1;
  return Math.max(years, 1);
};

export const experience = [
  {
    company: "Rayon Studios",
    role: "Senior Software Engineer",
    dates: "Sep 2023 – Present",
    period: "2023 — Present",
    current: true,
    location: "Karachi, Pakistan",
    projects: [
      {
        title: "AI-Based Procurement SaaS",
        bullets: [
          "Created a dedicated Requisition module where requestors create and track part requests, and buyers review, update or merge requests from multiple requestors into streamlined RFQs for suppliers.",
          "Developed a new order management flow that lets buyers update order statuses (shipped, acknowledged, partially shipped, ready for pickup), significantly improving buyer experience.",
          "Designed and implemented RFQ and PO analytics dashboards with multiple chart types for volume, supplier response rate, team workload and on-time delivery.",
        ],
      },
      {
        title: "SenseiiWyze",
        bullets: [
          "Pioneered a Google Blockly-based coding puzzle game that captures problem-solving and persistence signals, feeding an AI readiness engine credited with more than tripling tech-training completion.",
          "Built the personality assessment and digital vision board experiences, turning a behavioral evaluation into an engaging, game-like mobile journey for employees.",
          "Developed admin dashboards comparing each employee's readiness against program requirements (AI/ML, Cybersecurity, Data Analytics, IoT, Networking), plus an interactive skills map to guide coaching.",
        ],
      },
      {
        title: "Jamjoom Stock Counting App",
        bullets: [
          "Built a multi-warehouse stock counting app for handheld scanner devices, letting staff scan, count and verify inventory directly on the warehouse floor.",
          "Implemented discrepancy workflows for misplaced items, short quantities, unit changes and more, so variances are resolved during the count instead of in a later reconciliation.",
          "Designed a fast, scanner-first interface that keeps counts accurate and makes stock audits easy to manage and verify across warehouses.",
        ],
      },
    ],
  },
  {
    company: "Dechains",
    role: "Associate Software Engineer",
    dates: "Sep 2022 – Sep 2023",
    period: "2022 — 2023",
    location: "Karachi, Pakistan",
    stack: ["React", "Redux", "Flutter", "Smart contracts", "Web3"],
    bullets: [
      "Integrated smart contracts with React/Redux front-ends, optimizing dApp user experience and data flow.",
      "Developed and deployed core smart contracts for various Web3 projects.",
      "Led front-end development for Web3 initiatives, using React/Redux to boost production efficiency.",
      "Rapidly learned Flutter to build a Web3 health/fitness dApp featuring NFT-based goal achievement.",
      "Contributed to a Discord-like Web3 chat application with wallet authentication and integrated tools.",
    ],
  },
];

export const education = [
  {
    school: "University of Karachi (UBIT)",
    degree: "BS Computer Science",
    dates: "Jan 2021 – Mar 2025",
    period: "2021 — 2025",
    detail: "CGPA 3.2",
  },
];

export const skills = [
  { level: "Advanced", items: ["React", "Redux", "Next.js", "Expo"] },
  {
    level: "Intermediate",
    items: [
      "TypeScript",
      "React Native",
      "MongoDB",
      "Material UI",
      "Firebase",
      "GCP",
      "Xata",
      "Google Blockly",
    ],
  },
  { level: "Familiar", items: ["Python", "Flutter", "Smart Contracts (Web3)", "CI/CD"] },
];

// `icon` names map to Material UI icons in the About section.
export const services = [
  {
    icon: "web",
    heading: "Web Applications",
    description:
      "Production SaaS front-ends in React, Redux and Next.js, from requisition and order flows to multi-role admin panels.",
  },
  {
    icon: "mobile",
    heading: "Mobile Apps",
    description:
      "Cross-platform Android and iOS apps with React Native and Expo, plus Flutter when a project calls for it.",
  },
  {
    icon: "chart",
    heading: "Dashboards & Analytics",
    description:
      "Analytics dashboards that turn operational data, like RFQ volume, supplier response and employee readiness, into clear charts.",
  },
  {
    icon: "web3",
    heading: "Web3 & Smart Contracts",
    description:
      "dApp front-ends wired to smart contracts, wallet authentication and NFT-based features.",
  },
];

// `icon` on each project maps to a cover icon in ProjectCover.
// Optional per project: `link` (live URL) and `imgs` (screenshot imports); when
// `imgs` is set the first one replaces the generated cover.
// Filter tabs on the Projects page. Each project lists the tabs it belongs to.
export const projectFilters = ["All", "Work", "Projects", "Web3"];

export const projects = [
  {
    title: "AI-Based Procurement SaaS",
    icon: "procurement",
    org: "Rayon Studios",
    categories: ["Work"],
    summary:
      "Requisitions, RFQs, order tracking and analytics for buyers and suppliers in an AI-based procurement platform.",
    details: experience[0].projects[0].bullets,
    tags: ["Requisitions", "RFQs & POs", "Order management", "Analytics"],
  },
  {
    title: "SenseiiWyze",
    icon: "puzzle",
    org: "Rayon Studios",
    categories: ["Work"],
    summary:
      "A gamified employee-readiness platform whose coding puzzles feed an AI readiness engine, credited with more than tripling tech-training completion.",
    details: experience[0].projects[1].bullets,
    tags: ["Google Blockly", "Gamification", "Mobile", "Admin dashboards"],
  },
  {
    title: "Jamjoom Stock Counting",
    icon: "scanner",
    org: "Rayon Studios",
    categories: ["Work"],
    summary:
      "A scanner-first, multi-warehouse stock counting app that resolves discrepancies on the warehouse floor.",
    details: experience[0].projects[2].bullets,
    tags: ["Handheld scanners", "Multi-warehouse", "Inventory"],
  },
  {
    title: "Web3 dApps",
    icon: "web3",
    org: "Dechains",
    categories: ["Work", "Web3"],
    summary:
      "React/Redux dApp front-ends and smart contracts, a Flutter fitness dApp with NFT goals, and a Discord-like Web3 chat.",
    details: experience[1].bullets,
    tags: ["React / Redux", "Smart contracts", "Flutter", "NFTs"],
  },
  {
    title: "Noor-e-Durood",
    icon: "counter",
    org: "Mawlid Mobile App",
    categories: ["Projects"],
    summary:
      "An Android and iOS durood counter where users log their Salawat and track collective progress toward a global 15-trillion goal for the 1500th Mawlid.",
    tags: ["Android", "iOS", "Mobile"],
  },
  {
    title: "Nesalink",
    icon: "health",
    org: "EHR platform",
    categories: ["Projects"],
    summary:
      "The front-end of a lightweight electronic health record system for patients and doctors, built from scratch.",
    tags: ["Healthcare", "EHR", "Front-end"],
  },
  {
    title: "IR Prime",
    icon: "finance",
    org: "Investment platform",
    categories: ["Projects"],
    summary:
      "Led front-end development of an investment and financial management platform from concept to launch, alongside a backend developer and a designer.",
    tags: ["FinTech", "Front-end lead", "Concept to launch"],
  },
  {
    title: "4 Pics 1 Word",
    icon: "game",
    org: "Web game",
    categories: ["Projects"],
    summary:
      "A web version of the popular puzzle game where players guess the word that links four images.",
    tags: ["Web game", "Puzzle"],
  },
];
