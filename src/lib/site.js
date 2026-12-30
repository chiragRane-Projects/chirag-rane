const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://chiragrane.vercel.app");

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "Chirag Rane",
  brand: "CHIRAG RANE",
  domainLabel: "chiragrane.vercel.app",
  title: "Chirag Rane — Full Stack Developer & Co-Founder @ Dextor MediaTech",
  titleTemplate: "%s | Chirag Rane",
  description:
    "Portfolio of Chirag Rane — Full Stack Developer with 5+ years of experience building scalable web applications, mobile apps, e-commerce platforms, inventory systems, and POS software. Co-Founder @ Dextor MediaTech.",
  locale: "en_IN",
  email: "beingchirag6@gmail.com",
  phone: "+91 85913 07204",
  phoneHref: "tel:+918591307204",
  whatsappHref: "https://wa.me/918591307204",
  github: "https://github.com/chiragRane-Projects",
  githubLabel: "github.com/chiragRane-Projects",
  linkedin: "https://www.linkedin.com/in/chirag-v-rane/",
  linkedinLabel: "linkedin.com/in/chirag-v-rane",
  instagram: "https://www.instagram.com/chiragrane04/",
  instagramLabel: "@chiragrane04",
  keywords: [
    "Chirag Rane",
    "Chirag V Rane",
    "Chirag Rane Portfolio",
    "Chirag Rane Developer",
    "Full Stack Developer India",
    "Next.js Developer",
    "React Developer",
    "Dextor MediaTech",
    "Co-Founder Dextor MediaTech",
    "Freelance Software Developer",
    "Web Application Developer",
    "E-Commerce Developer",
    "Mrs Naik Clothing",
    "Yana Sports Website",
    "StockFlow Inventory Management",
    "GameZone Cafe POS",
    "PocketBase Developer",
    "Tailwind CSS Developer",
    "React Native Expo Developer",
    "Masys Full Stack Developer",
  ],
};

export const NAV_ITEMS = [
  { num: "01", label: "HOME", href: "/" },
  { num: "02", label: "PROJECTS", href: "/projects" },
  { num: "03", label: "ABOUT", href: "/about" },
  { num: "04", label: "EXPERIENCE", href: "/experience" },
  { num: "05", label: "CONTACT", href: "/contact" },
];

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_CONFIG.name,
    alternateName: "Chirag V Rane",
    url: SITE_URL,
    image: absoluteUrl("/chirag.png"),
    email: `mailto:${SITE_CONFIG.email}`,
    telephone: SITE_CONFIG.phone,
    jobTitle: "Full Stack Developer & Co-Founder",
    description: SITE_CONFIG.description,
    worksFor: {
      "@type": "Organization",
      name: "Dextor MediaTech",
      url: SITE_URL,
    },
    knowsAbout: [
      "Full Stack Development",
      "Next.js",
      "React",
      "Astro",
      "Tailwind CSS",
      "Node.js",
      "Python",
      "Flask",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "PocketBase",
      "React Native",
      "Expo",
      "Arch Linux",
      "E-Commerce Systems",
      "Inventory Management Systems",
      "POS Software",
      "Creative Direction",
    ],
    sameAs: [
      SITE_CONFIG.linkedin,
      SITE_CONFIG.instagram,
      SITE_CONFIG.github,
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Chirag Rane — Portfolio",
    description: SITE_CONFIG.description,
    inLanguage: "en-IN",
    author: {
      "@id": `${SITE_URL}/#person`,
    },
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}
