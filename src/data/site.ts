export const site = {
  name: "Ravindranath Yellapu",
  shortName: "Ravindranath",
  brand: "Ravindranath",
  title: "Full Stack Developer",
  location: "Hyderabad, India",
  tagline:
    "Full Stack Developer building scalable web apps with React, Next.js, Node.js, and Python.",
  casualIntro:
    "Hey — I’m Ravindranath. I ship reliable full-stack products, collaborate closely with product teams, and lean on modern AI tooling to move faster without cutting corners.",
  focusNow:
    "Currently focused on full-stack delivery with Next.js, React, Node.js, and Azure — shipping production features with AI-assisted development workflows.",
  yearsExperience: "8+",
  email: "", // add your email here for mailto contact
  phone: "", // optional
  resumePdf: "/Ravindranath_Yellapu_Resume.pdf",
  portrait: "/portrait.png",
  siteUrl: "https://ravindranath.vercel.app",
  social: {
    linkedin: "https://www.linkedin.com/in/ravindranath-yellapu-r-r-b15929150",
    github: "https://github.com/ravindra35",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Notes", href: "#notes" },
    { label: "Contact", href: "#contact" },
  ],
  about: [
    "I’m a Full Stack Developer with 8+ years of experience designing and shipping scalable web applications across React.js, Next.js, Node.js (Express), and Python (Flask).",
    "I work end-to-end across the SDLC in Agile/Scrum environments — partnering with Product Owners, Scrum Masters, and cross-functional teams to turn ambiguous requirements into maintainable product.",
    "Lately I’ve been deep in AI-assisted engineering with GitHub Copilot and Cursor — using them for faster implementation, cleaner refactors, debugging, tests, and documentation while keeping production standards high.",
  ],
  skills: {
    languages: ["JavaScript", "TypeScript", "Python", "PHP", "Node.js"],
    frontend: [
      "React.js",
      "Next.js",
      "AngularJS",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "REST APIs",
    ],
    backend: ["Node.js / Express", "Python Flask", "Laravel", "Yii2", "MySQL"],
    cloudDevops: [
      "Azure (AD B2C, Key Vault, Blob, Artifacts)",
      "Docker",
      "AWS EC2",
      "Nginx",
      "Apache",
      "Git / GitHub / GitLab",
    ],
    practices: [
      "Agile / Scrum",
      "SAFe",
      "SDLC",
      "Reusable UI architecture",
      "API integration",
      "AI-assisted development",
    ],
  },
  experience: [
    {
      company: "Evoke Technologies Pvt Ltd",
      location: "Hyderabad",
      role: "Senior Technical Associate",
      start: "2022-03",
      end: null as string | null,
      current: true,
      summary:
        "Building and shipping frontend/full-stack product features for enterprise clients, with strong ownership across Next.js applications, Azure identity/security services, and Agile delivery.",
      highlights: [
        "Developing production Next.js applications with reusable, scalable UI architecture",
        "Integrating Azure AD B2C, Key Vault, Blob Storage, and Microsoft Defender for Cloud",
        "Using GitHub Copilot and AI tooling to accelerate delivery while maintaining quality",
        "Collaborating across product, backend, and QA in Agile/Scrum ceremonies",
      ],
    },
    {
      company: "Foray Software Pvt Ltd",
      location: "Hyderabad",
      role: "React Developer",
      start: "2020-12",
      end: "2022-02",
      current: false,
      summary:
        "Built responsive React applications from scratch with modern UI systems and fast iteration cycles.",
      highlights: [
        "Delivered React.js applications with reusable component libraries",
        "Worked closely with Product Owners on story breakdown and sprint planning",
        "Shipped Kaebox web application in a compressed 3-month delivery window",
      ],
    },
    {
      company: "Schemax Expert Techno Crafts Pvt Ltd",
      location: "Visakhapatnam",
      role: "Web Developer",
      start: "2017-11",
      end: "2020-11",
      current: false,
      summary:
        "Delivered full-stack and UI solutions across PHP, Laravel, React, Node.js, and AngularJS for product and client work.",
      highlights: [
        "Owned feature delivery across loan processing, tracking, spare-parts, and hospital charge systems",
        "Built responsive dashboards, reports, and integrations (Telegram, message notifications)",
        "Participated in SAFe/Agile planning and production deployments",
      ],
    },
  ],
  projects: [
    {
      name: "NTI",
      role: "Front End Developer",
      stack: ["Next.js", "Azure AD B2C", "Azure Admin", "Intercom", "Orkes"],
      summary:
        "Australia’s No.1 truck insurance provider platform — carrier onboarding, supply-chain self-assessment, compliance, and training workflows.",
      highlights: [
        "Built the application from scratch in Next.js with reusable UI components",
        "Integrated Intercom and Orkes process orchestration",
        "Managed deployments via Azure Artifacts and secured secrets with Key Vault",
      ],
    },
    {
      name: "Kaebox Web Application",
      role: "Front End Developer",
      stack: ["React.js", "Tailwind CSS"],
      summary:
        "Packaging and courier discount platform for pickup/drop-off flows with UPS, USPS, FedEx, and DHL.",
      highlights: [
        "Built from scratch with neumorphism-inspired responsive UI",
        "Delivered end-to-end frontend in ~3 months with AI-assisted development",
      ],
    },
    {
      name: "Ritas Reporting Dashboard",
      role: "Full Stack Developer",
      stack: ["React.js", "Ant Design", "Recharts", "Python Flask"],
      summary:
        "Sales, marketing, CEO, and operations dashboards with yearly-to-daily reporting and rankings for Rita’s Italian Ice.",
      highlights: [
        "Built React dashboards and charting experiences",
        "Integrated Python Flask APIs for reporting data",
      ],
    },
    {
      name: "VSG Pricebook",
      role: "Front End Developer",
      stack: ["React.js", "Mantine", "Docker", "EC2"],
      summary:
        "Vehicle parts pricebook with search, cumulative pricing, PDF/Excel invoice export, bulk upload, and history logging.",
      highlights: [
        "Built UI from scratch with Mantine",
        "Deployed UI via Docker containers on EC2",
      ],
    },
    {
      name: "xLPT 2.0",
      role: "UI Developer",
      stack: ["React.js", "Canvas UI", "AWS EC2", "Mocha", "Chai"],
      summary:
        "Unified 4G/5G service-assurance metrics UI for Verizon-aligned standards, with report generation and RF validation workflows.",
      highlights: [
        "Merged separate 4G/5G UIs into one experience",
        "Replaced third-party libraries with Canvas UI per standards",
        "Added Mocha/Chai unit tests and AWS EC2 deployments",
      ],
    },
    {
      name: "MSME & Personal Loan",
      role: "Full Stack Developer",
      stack: ["React.js", "Node.js", "MySQL"],
      summary:
        "Loan enrollment with document upload, video KYC, admin verification, and GSTIN/CIN data enrichment.",
      highlights: [
        "Built React + Node.js + MySQL flows for enrollment and admin review",
        "Integrated external CIN/PAN data sources over REST",
      ],
    },
    {
      name: "Trackx Aggregator",
      role: "Full Stack Developer",
      stack: ["React", "Laravel", "MySQL", "React Native"],
      summary:
        "Vehicle service-area tracking with notifications, online payments, CEO dashboards, and a React Native companion flow.",
      highlights: [
        "Designed database and full-stack feature delivery",
        "Added Telegram/message integrations and responsive reporting",
      ],
    },
    {
      name: "Spares V2",
      role: "PHP Developer",
      stack: ["Yii2", "AngularJS", "MySQL"],
      summary:
        "Vehicle spare-parts management covering allocation, billing, branch transfers, and wholesale workflows.",
      highlights: [
        "Built dynamic wholesale forms and validation",
        "Implemented cron-based audit management",
      ],
    },
    {
      name: "Charge Description Management",
      role: "Developer",
      stack: ["Laravel", "Angular", "MySQL"],
      summary:
        "Hospital charge-code description management with import/export, roles/permissions, and reporting charts.",
      highlights: [
        "Implemented CDK virtual scrolling for large tables",
        "Delivered role-based user management and UAT deployments",
      ],
    },
    {
      name: "Shop Floor Control System (SFCS)",
      role: "PHP Developer",
      stack: ["PHP", "MySQL", "Bootstrap", "AJAX"],
      summary:
        "End-to-end apparel industry solution spanning orders, planning, raw materials, sewing, packing, and dispatch.",
      highlights: [
        "Implemented warehouse, cutting, and inspection modules",
        "Configured SOS job scheduler alerts and Git-based production releases",
      ],
    },
  ],
  education: [
    {
      school: "Andhra University",
      degree: "B.Tech (Electronics & Communication Engineering)",
      detail: "Undergraduate engineering foundation supporting a career in full-stack software development.",
    },
  ],
  achievements: [
    "Excellence Award at Schemax Expert Techno Crafts for extraordinary quarterly performance",
    "Client appreciation from US client Flow Credit for the MSME loan project",
    "CTO appreciation at Schemax for learning new technologies quickly",
    "Certified SAFe 5 Practitioner",
    "Client appreciation from US client Kaebox for delivering the application in 3 months",
  ],
  notes: [
    {
      title: "Shipping faster with Cursor + Copilot",
      date: "Roadmap",
      excerpt:
        "Notes on pairing AI coding tools with code review discipline on production Next.js / React work.",
      status: "coming-soon" as const,
    },
    {
      title: "Azure B2C patterns for product auth",
      date: "Roadmap",
      excerpt:
        "Practical lessons from wiring identity, secrets, and secure storage into enterprise onboarding flows.",
      status: "coming-soon" as const,
    },
    {
      title: "From tickets to reusable UI systems",
      date: "Roadmap",
      excerpt:
        "How I break features into component libraries that survive sprint after sprint.",
      status: "coming-soon" as const,
    },
  ],
} as const;

/** Human-readable tenure between YYYY-MM and now (or end date). */
export function formatTenure(start: string, end: string | null): string {
  const [sy, sm] = start.split("-").map(Number);
  const endDate = end
    ? new Date(Number(end.split("-")[0]), Number(end.split("-")[1]) - 1, 1)
    : new Date();
  const startDate = new Date(sy, sm - 1, 1);
  let months =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth());
  if (months < 0) months = 0;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (years === 0) return `${rem} mo`;
  if (rem === 0) return `${years} yr${years === 1 ? "" : "s"}`;
  return `${years} yr${years === 1 ? "" : "s"} ${rem} mo`;
}

export function formatRange(start: string, end: string | null): string {
  const fmt = (ym: string) => {
    const [y, m] = ym.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleString("en-US", {
      month: "short",
      year: "numeric",
    });
  };
  return `${fmt(start)} — ${end ? fmt(end) : "Present"}`;
}
