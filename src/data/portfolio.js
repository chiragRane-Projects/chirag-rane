export const PROJECTS = [
  {
    id: "yana-sports",
    number: "01",
    slug: "yana-sports",
    title: "Yana Sports",
    subtitle: "Yana Sports Landing Page",
    categoryLabel: "WEB • SPORTS",
    categories: ["software"],
    shortDescription:
      "Official mobile responsive landing page for Yana Sports, India's women's table tennis championship league with upcoming Season 3 (March 2027).",
    fullDescription:
      "Designed and engineered a high-impact, mobile responsive landing page for Yana Sports — a women's table tennis championship league. Built to spotlight the upcoming Season 3 in March 2027, streamline player registrations, present team ownership opportunities, and attract brand sponsorships.",
    highlights: [
      "Mobile responsive championship landing page built for fast loading",
      "Season 3 (March 2027) showcase with clear registration CTAs",
      "Dedicated sponsorship and team ownership conversion flow",
    ],
    tech: ["Astro", "Tailwind CSS"],
    role: "Design & Frontend Development",
    year: "2026",
    status: "Live / Season 3 March 2027",
    image: "/projects/yanasports.png",
    imageAlt: "Yana Sports India women's table tennis league landing page screenshot",
  },
  {
    id: "mrs-naik-clothing",
    number: "02",
    slug: "mrs-naik-clothing",
    title: "Mrs Naik Clothing",
    subtitle: "Mrs Naik Clothing (E-Commerce)",
    categoryLabel: "WEB • E-COMMERCE",
    categories: ["software"],
    shortDescription:
      "Customer-side e-commerce web application for custom-made clothing paired with a full admin panel for orders, inventory, and customer management.",
    fullDescription:
      "A complete dual-application e-commerce platform for Mrs Naik Clothing. The customer-side storefront handles browsing and ordering custom-made clothing seamlessly, while the admin-side web application powers order workflows, product variants, inventory tracking, coupons, authentication, and customer records.",
    highlights: [
      "Customer-side storefront for ordering custom-made clothing",
      "Admin-side web application for orders, inventory, and customers",
      "Supports variants, coupons, authentication, and Nginx deployment",
    ],
    tech: ["Next.js", "PocketBase", "Nginx"],
    role: "Full Stack Architecture & Development",
    year: "2026",
    status: "Production",
    image: "/projects/naikclothing.png",
    imageAlt: "Mrs Naik Clothing e-commerce storefront screenshot",
  },
  {
    id: "dextor-mediatech",
    number: "03",
    slug: "dextor-mediatech",
    title: "Dextor MediaTech",
    subtitle: "Dextor MediaTech Website",
    categoryLabel: "WEB • AGENCY",
    categories: ["software"],
    shortDescription:
      "Mobile responsive digital presence for Dextor MediaTech, describing our vision, mission, services, products, and creative capabilities.",
    fullDescription:
      "The official website for Dextor MediaTech — the creative tech agency I co-founded. Built mobile-first to communicate our vision, mission, services, digital products, and brand storytelling with crisp motion and high conversion clarity.",
    highlights: [
      "Clear articulation of Dextor MediaTech's vision, mission, and services",
      "Mobile responsive agency showcase with smooth motion choreography",
      "Highlights web/app development, SMM, WhatsApp API, and production",
    ],
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    role: "Co-Founder, Design & Engineering",
    year: "2026",
    status: "Live",
    image: "/projects/dextorwebsite.png",
    imageAlt: "Dextor MediaTech agency website screenshot",
  },
  {
    id: "stockflow",
    number: "04",
    slug: "stockflow",
    title: "StockFlow",
    subtitle: "StockFlow Inventory Management",
    categoryLabel: "SOFTWARE • INVENTORY",
    categories: ["software"],
    shortDescription:
      "Inventory management system for medium-sized grocery stores to track sales, purchases, real-time stock, bills, and insightful reports.",
    fullDescription:
      "A practical inventory management system engineered specifically for medium-sized grocery stores and retail businesses. Enables shop operators to monitor real-time stock levels, manage purchases and daily sales, catch low-stock alerts early, and generate actionable business reports.",
    highlights: [
      "Real-time stock tracking built for medium-sized grocery stores",
      "Sales and purchase logging with automated low-stock alerts",
      "Structured reporting dashboards powered by PostgreSQL",
    ],
    tech: ["Next.js", "Node.js", "PostgreSQL"],
    role: "Product Design & Full Stack Development",
    year: "2025",
    status: "Deployed",
    image: "/projects/stockflow.png",
    imageAlt: "StockFlow inventory management sales reports dashboard screenshot",
  },
  {
    id: "gamezone-pos",
    number: "05",
    slug: "gamezone-pos",
    title: "GameZone Cafe POS",
    subtitle: "GameZone Cafe POS",
    categoryLabel: "SOFTWARE • BILLING",
    categories: ["software"],
    shortDescription:
      "Billing and POS system for GameZone gaming café calculating total sales, gaming sessions, snacks, dynamic pricing, and detailed reports.",
    fullDescription:
      "A specialized point-of-sale and billing platform tailored for GameZone gaming café. Tracks active gaming sessions across stations, combines snack and beverage add-ons into unified bills, calculates total daily sales automatically, and outputs comprehensive revenue reports — built cleanly with Next.js and PocketBase.",
    highlights: [
      "Unified billing across gaming sessions, snacks, and add-ons",
      "Live active station tracking and automated session pricing",
      "End-of-day sales summaries and CSV-exportable revenue reports",
    ],
    tech: ["Next.js", "PocketBase"],
    role: "Full Stack Development & Database Design",
    year: "2025",
    status: "Production",
    image: "/projects/gamezone.png",
    imageAlt: "GameZone Cafe POS reports and analytics dashboard screenshot",
  },
];

export const POSTERS = [
  {
    id: "yana-unfinished-masterpiece",
    number: "P1",
    title: "YANA League: The Unfinished Masterpiece",
    client: "YANA Sports • Season 3",
    categoryLabel: "SPORTS CAMPAIGN",
    description:
      "Painterly sports campaign poster capturing the energy of India's only women's table tennis league heading into Season 3.",
    image: "/projects/posters/YANA League_ The Unfinished Masterpiece.png",
    alt: "YANA League Season 3 poster titled Our Greatest Chapter Is Still Unfinished",
  },
  {
    id: "phoenix-new-year-2027",
    number: "P2",
    title: "New Year. New Heights.",
    client: "Phoenix Academy",
    categoryLabel: "EDUCATION • NEW YEAR",
    description:
      "Bold editorial New Year 2027 poster featuring a rising phoenix symbolizing ambition, determination, and academic growth.",
    image: "/projects/posters/NEWYEAR.png",
    alt: "Phoenix Academy New Year 2027 poster titled New Year New Heights",
  },
  {
    id: "brivo-freshness",
    number: "P3",
    title: "Freshness You Can Feel.",
    client: "Brivo Laundry",
    categoryLabel: "BRAND • COMMERCIAL",
    description:
      "Clean, airy commercial poster highlighting premium garment care with crisp product hierarchy and soft motion energy.",
    image: "/projects/posters/brivo2.png",
    alt: "Brivo Laundry commercial poster titled Freshness You Can Feel",
  },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "ALL PROJECTS", count: 8, icon: "grid" },
  { id: "software", label: "SOFTWARE", count: 5, icon: "monitor" },
  { id: "posters", label: "POSTERS", count: 3, icon: "image" },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: "Sept 2026 - Present",
    shortPeriod: "SEPT 2026 – PRESENT",
    role: "Co-Founder & Partner",
    company: "Dextor MediaTech",
    logoType: "dextor",
    active: true,
    description:
      "Leading product development, client delivery, and digital solutions. Building software products, web and mobile applications, and creative campaigns for growing brands.",
    shortDescription:
      "Building digital products, managing client delivery and leading tech & creative solutions.",
  },
  {
    period: "Feb 2026 - Sept 2026",
    shortPeriod: "FEB – SEPT 2026",
    role: "Full Stack Developer",
    company: "Masys",
    logoType: "masys",
    active: false,
    description:
      "Worked on production web applications using React and Next.js, engineered new features, resolved complex issues, and collaborated with the team on reliable client deliveries.",
    shortDescription:
      "Worked on production web applications with React / Next.js and shipped features with the team.",
  },
  {
    period: "2022 - 2025",
    shortPeriod: "2022 – 2025",
    role: "Freelancer & Product Developer",
    company: "Independent",
    logoType: "code",
    active: false,
    description:
      "Built client websites, custom internal tools, and business software applications across industries. Gained hands-on ownership of end-to-end development, Linux deployment, and client collaboration.",
    shortDescription:
      "Built client projects, internal tools, and business applications across industries.",
  },
];

export const TECH_STACK = [
  { id: "nextjs", name: "Next.js", group: "Frontend" },
  { id: "react", name: "React", group: "Frontend" },
  { id: "astro", name: "Astro", group: "Frontend" },
  { id: "tailwind", name: "Tailwind CSS", group: "Frontend" },
  { id: "vite", name: "Vite", group: "Frontend" },
  { id: "reactnative", name: "React Native", group: "Mobile" },
  { id: "expo", name: "Expo", group: "Mobile" },
  { id: "nodejs", name: "Node.js", group: "Backend" },
  { id: "pocketbase", name: "PocketBase", group: "Backend" },
  { id: "python", name: "Python", group: "Backend" },
  { id: "flask", name: "Flask", group: "Backend" },
  { id: "fastapi", name: "FastAPI", group: "Backend" },
  { id: "postgresql", name: "PostgreSQL", group: "Data & OS" },
  { id: "mongodb", name: "MongoDB", group: "Data & OS" },
  { id: "sql", name: "SQL", group: "Data & OS" },
  { id: "arch", name: "Arch Linux", group: "Data & OS" },
];

export const DEXTOR_SERVICES = [
  { icon: "code", label: "Web & App Development" },
  { icon: "film", label: "SMM & Creative Media" },
  { icon: "whatsapp", label: "WhatsApp API Solutions" },
  { icon: "camera", label: "Brand & Content Production" },
];

export const DNA_PILLARS = [
  {
    icon: "monitor",
    title: "DEVELOP",
    desc: "Build real-world, scalable products",
  },
  {
    icon: "lightbulb",
    title: "DESIGN",
    desc: "Create impactful & creative visuals",
  },
  {
    icon: "trending",
    title: "GROW",
    desc: "Turn ideas into business value",
  },
  {
    icon: "target",
    title: "LEAD",
    desc: "Build, manage & deliver with a product mindset",
  },
];

export const BEYOND_CODE = [
  {
    icon: "puzzle",
    title: "Dextor MediaTech Plugin",
    desc: "Custom plugins & integrations for client businesses.",
  },
  {
    icon: "image",
    title: "Poster Editor",
    desc: "Concepts, creatives & campaign-ready posters for brands and events.",
  },
  {
    icon: "target",
    title: "Product & Business Thinking",
    desc: "Not just development — I focus on solutions that solve real business problems.",
  },
];

export const KEY_IMPACT_HOME = [
  { icon: "code", value: "15+", label: "Projects Delivered" },
  { icon: "users", value: "10+", label: "Active Clients" },
  { icon: "layers", value: "5+", label: "Products & Systems" },
  { icon: "rocket", value: "5+", label: "Years of Experience" },
];

export const EXPERIENCE_STATS = [
  { icon: "code", value: "15+", label: "Projects & Deliverables" },
  { icon: "users", value: "10+", label: "Active Clients & Brands" },
  { icon: "box", value: "5+", label: "Products & Systems" },
  { icon: "calendar", value: "5+", label: "Years of Development" },
];

export const KEY_HIGHLIGHTS = [
  {
    icon: "rocket",
    title: "Co-Founded a Technology Business",
    desc: "Dextor MediaTech — Software, apps & digital media solutions.",
  },
  {
    icon: "layers",
    title: "Built & Delivered Multiple Products",
    desc: "Web, mobile, e-commerce, and business management systems.",
  },
  {
    icon: "users",
    title: "Worked with Diverse Clients",
    desc: "Across sports, retail, clothing, F&B, and service industries.",
  },
  {
    icon: "zap",
    title: "End-to-End Ownership",
    desc: "From idea, development, and deployment to client handover and support.",
  },
];

export const AREAS_OF_EXPERIENCE = [
  {
    icon: "monitor",
    title: "Web Development",
    desc: "High-performance websites & full stack web applications.",
  },
  {
    icon: "smartphone",
    title: "Mobile Development",
    desc: "Cross-platform apps with React Native (Expo).",
  },
  {
    icon: "box",
    title: "Product Development",
    desc: "Planning, building, and scaling business products.",
  },
  {
    icon: "palette",
    title: "Creative & Media",
    desc: "Campaign concepts, posters, and brand communication.",
  },
  {
    icon: "database",
    title: "Business Solutions",
    desc: "Inventory, billing, POS, and automation systems.",
  },
  {
    icon: "users",
    title: "Client & Team Work",
    desc: "Requirement analysis, delivery, and long-term support.",
  },
];

export const SKILLS_EXPERTISE = [
  { label: "Frontend Development", percent: 95 },
  { label: "Backend Development", percent: 90 },
  { label: "Product & System Design", percent: 90 },
  { label: "Deployment & DevOps (Linux)", percent: 85 },
  { label: "UI / Design & Creative Direction", percent: 85 },
  { label: "Business & Project Management", percent: 80 },
];

export const ABOUT_GLANCE = [
  { icon: "code", text: "Full Stack Developer" },
  { icon: "layers", text: "Product Builder" },
  { icon: "briefcase", text: "Co-Founder @ Dextor MediaTech" },
  { icon: "image", text: "Poster Editor & Creative Planner" },
  { icon: "target", text: "Business & Solution Focused" },
];

export const WHAT_I_DO = [
  {
    icon: "monitor",
    title: "Build Web & Mobile Apps",
    desc: "Scalable, performant, and business-focused applications.",
  },
  {
    icon: "rocket",
    title: "Create Digital Products",
    desc: "From idea to deployment, I build solutions that last.",
  },
  {
    icon: "palette",
    title: "Design Creative Media",
    desc: "Posters, campaigns, and visual stories that connect.",
  },
  {
    icon: "trending",
    title: "Help Businesses Grow",
    desc: "Technology + creativity for real business impact.",
  },
];

export const MY_VALUES = [
  {
    icon: "box",
    title: "Build for Real Impact",
    desc: "Solve actual problems, not just write code.",
  },
  {
    icon: "zap",
    title: "Keep Learning",
    desc: "Explore new tools, ideas, and better ways of building.",
  },
  {
    icon: "users",
    title: "Grow Together",
    desc: "Create value for clients, team, and the larger community.",
  },
];

export const CURRENTLY_EXPLORING = [
  { label: "React Native (Expo)", checked: true },
  { label: "Product Development", checked: true },
  { label: "AI in Content & Design", checked: true },
  { label: "System Design & Architecture", checked: false },
  { label: "Scaling Dextor & ClassTrack", checked: false },
];

export const TALK_TOPICS = [
  {
    icon: "monitor",
    title: "Web & App Development",
    desc: "Custom websites, web apps, and mobile apps.",
  },
  {
    icon: "layers",
    title: "Business Software & Products",
    desc: "Inventory, billing, institute management, POS, and more.",
  },
  {
    icon: "megaphone",
    title: "Digital & Creative Solutions",
    desc: "Posters, campaigns, brand communication, and content strategy.",
  },
  {
    icon: "handshake",
    title: "Collaboration & Partnerships",
    desc: "Product ideas, tech collaborations, team opportunities, or business discussions.",
  },
];

export const AVAILABILITY_ITEMS = [
  "New Project Inquiries",
  "Product Development",
  "Creative Campaigns",
  "Strategic Collaborations",
];
