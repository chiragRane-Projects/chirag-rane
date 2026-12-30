export function GitHubIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM2.75 9.75h4.46V21H2.75V9.75Zm7.2 0h4.27v1.54h.06c.59-1.12 2.04-2.31 4.2-2.31 4.49 0 5.32 2.95 5.32 6.79V21h-4.46v-4.64c0-1.11-.02-2.53-1.54-2.53-1.55 0-1.78 1.21-1.78 2.45V21H9.95V9.75Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MailIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  );
}

export function PhoneIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

export function DextorLogoMark({ className = "w-10 h-10" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M8 6h17c10.5 0 18 7.6 18 18s-7.5 18-18 18H8l6-9.5h10.5c5.2 0 9-3.6 9-8.5s-3.8-8.5-9-8.5H14L8 6Z"
        fill="currentColor"
      />
      <path d="M8 6h6v36H8V6Z" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

export function MasysLogoMark({ className = "w-10 h-10" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M6 38V10h7.5L24 27.5 34.5 10H42v28h-6.5V21.5L26 36.5h-4L12.5 21.5V38H6Z" fill="currentColor" />
    </svg>
  );
}

export function FeatureIcon({ name, className = "w-6 h-6" }) {
  const props = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "code":
      return (
        <svg {...props}>
          <path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16" />
        </svg>
      );
    case "film":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 4v16M17 4v16M3 10h18M3 14h18" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...props}>
          <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
          <path d="M9.5 9.2c.2-.5.7-.5 1-.2l.8 1.2c.2.3.1.7-.2.9l-.4.4c.6 1.1 1.5 2 2.6 2.6l.4-.4c.2-.3.6-.4.9-.2l1.2.8c.3.3.3.8-.2 1-.9.5-2.1.4-3.3-.4a8.2 8.2 0 0 1-3.2-3.2c-.8-1.2-.9-2.4-.4-3.3Z" />
        </svg>
      );
    case "camera":
      return (
        <svg {...props}>
          <path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" />
          <circle cx="12" cy="14" r="3.5" />
        </svg>
      );
    case "monitor":
      return (
        <svg {...props}>
          <rect x="2.5" y="4" width="19" height="13" rx="1.5" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      );
    case "smartphone":
      return (
        <svg {...props}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
          <path d="M11 18.5h2" />
        </svg>
      );
    case "lightbulb":
      return (
        <svg {...props}>
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.2 1.3 1.4 2.1h4.2c.2-.8.7-1.6 1.4-2.1A6 6 0 0 0 12 3Z" />
        </svg>
      );
    case "trending":
      return (
        <svg {...props}>
          <path d="m3 17 6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
    case "target":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "puzzle":
      return (
        <svg {...props}>
          <path d="M19 10h-2a2 2 0 1 1 0-4h2V4a1 1 0 0 0-1-1h-3v2a2 2 0 1 1-4 0V3H8a1 1 0 0 0-1 1v3H5a2 2 0 1 0 0 4h2v3H5a2 2 0 1 0 0 4h2v2a1 1 0 0 0 1 1h3v-2a2 2 0 1 1 4 0v2h3a1 1 0 0 0 1-1v-4h-2a2 2 0 1 1 0-4h2v-2Z" />
        </svg>
      );
    case "image":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="1.5" />
          <circle cx="8.5" cy="9" r="1.5" />
          <path d="m21 15-5-5-8 8" />
        </svg>
      );
    case "users":
      return (
        <svg {...props}>
          <path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="3.5" />
          <path d="M22 20v-2a4 4 0 0 0-3-3.87M16 3.13a3.5 3.5 0 0 1 0 6.75" />
        </svg>
      );
    case "layers":
      return (
        <svg {...props}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...props}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...props}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      );
    case "palette":
      return (
        <svg {...props}>
          <path d="M12 3a9 9 0 1 0 0 18 2 2 0 0 0 2-2 2 2 0 0 1 2-2h2a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z" />
          <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
          <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="16" cy="10" r="1" fill="currentColor" stroke="none" />
          <circle cx="8.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "box":
      return (
        <svg {...props}>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="m12 12 8-4.5M12 12v9M12 12 4 7.5" />
        </svg>
      );
    case "zap":
      return (
        <svg {...props}>
          <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />
        </svg>
      );
    case "database":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5.5" rx="8" ry="2.8" />
          <path d="M4 5.5v13c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-13" />
          <path d="M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...props}>
          <rect x="3" y="4.5" width="18" height="16.5" rx="1.5" />
          <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
        </svg>
      );
    case "tag":
      return (
        <svg {...props}>
          <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
          <circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "megaphone":
      return (
        <svg {...props}>
          <path d="m3 11 18-5v12L3 13v-2Z" />
          <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </svg>
      );
    case "handshake":
      return (
        <svg {...props}>
          <path d="m11 17 2 2a1.5 1.5 0 0 0 2-2l-1-1" />
          <path d="m8 14 2 2a1.5 1.5 0 0 0 2-2" />
          <path d="M2 11 7 6l4 2 5-3 6 6-4 5-3-1-5 5-8-9Z" />
        </svg>
      );
    case "external":
      return (
        <svg {...props}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <path d="M15 3h6v6M10 14 21 3" />
        </svg>
      );
    case "moon":
      return (
        <svg {...props}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
        </svg>
      );
    case "grid":
    default:
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
      );
  }
}

export function TechIcon({ id, className = "w-7 h-7" }) {
  switch (id) {
    case "nextjs":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#111111" />
          <path d="M8.5 16.5V7.5l8 10.5" stroke="#fff" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5v5.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "astro":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#111111" />
          <path d="M12 5.2 6.8 18h3l1.1-3h2.2l1.1 3h3L12 5.2Zm-0.4 7.4L12 10.8l.4 1.8h-.8Z" fill="#fff" />
        </svg>
      );
    case "pocketbase":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#fff" stroke="#111" strokeWidth="1.8" />
          <text x="12" y="15.5" textAnchor="middle" fill="#111" fontSize="9.5" fontWeight="900">PB</text>
        </svg>
      );
    case "react":
    case "reactnative":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0ea5e9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0ea5e9" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0ea5e9" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0ea5e9" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "vite":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 5 12.2 20.5a.8.8 0 0 1-1.4 0L3 5a.8.8 0 0 1 .8-1.2l7.7 1.3a.8.8 0 0 0 .3 0l8.4-1.3A.8.8 0 0 1 21 5Z" fill="#7c3aed" />
          <path d="M15.8 3.2 10.6 4.2l-.4 6.2 2.4-.5-.7 3.6 1.8-.5-1.1 5.4L17 9.6l-2.6.6 1.4-7Z" fill="#facc15" />
        </svg>
      );
    case "expo":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3.5 18.5 10.8 6.4c.5-.8 1.9-.8 2.4 0l7.3 12.1" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "arch":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5C10.8 5.4 9.9 7.5 8.5 10c1.2-.5 2.5-1 3.5-1-.9.4-2.1 1-4.1 2.2C6.1 14.5 4.4 17.4 2.5 21.5c3-1.8 5.7-3 8.1-3.3-.2-.8-.3-1.7-.3-2.6a1.7 1.7 0 0 1 3.4 0c0 .9-.1 1.8-.3 2.6 2.4.3 5.1 1.5 8.1 3.3-1.9-4.1-3.7-7-5.5-10.3-.9-1.6-2.5-4.7-4-8.7Z" fill="#1793d1" />
        </svg>
      );
    case "tailwind":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 6.5c-2.6 0-4.3 1.3-5 3.9 1-1.3 2.2-1.8 3.6-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.1 4.5 2.1 2.6 0 4.3-1.3 5-3.9-1 1.3-2.2 1.8-3.6 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.1-4.5-2.1ZM7 12.5c-2.6 0-4.3 1.3-5 3.9 1-1.3 2.2-1.8 3.6-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.1 4.5 2.1 2.6 0 4.3-1.3 5-3.9-1 1.3-2.2 1.8-3.6 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.1-4.5-2.1Z" fill="#06b6d4" />
        </svg>
      );
    case "mongodb":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5C9.5 6.2 7 9.6 7 13.7c0 3.7 2.4 5.9 4.5 6.8l.5 1.5.5-1.5c2.1-.9 4.5-3.1 4.5-6.8 0-4.1-2.5-7.5-5-11.2Z" fill="#16a34a" />
          <path d="M12 6v14" stroke="#dcfce7" strokeWidth="1.2" />
        </svg>
      );
    case "nodejs":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3L12 2.5Z" fill="#65a30d" />
          <text x="12" y="15.2" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="900">JS</text>
        </svg>
      );
    case "python":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3c-3.5 0-3.3 1.5-3.3 1.5V7h3.4v.8H7.2S4.5 7.5 4.5 11.2c0 3.6 2.3 3.5 2.3 3.5h1.4v-1.7s-.1-2.3 2.3-2.3h3.5s2.2 0 2.2-2.2V5.3S16.5 3 12 3Z" fill="#2563eb" />
          <path d="M12 21c3.5 0 3.3-1.5 3.3-1.5V17h-3.4v-.8h4.9s2.7.3 2.7-3.4c0-3.6-2.3-3.5-2.3-3.5h-1.4V11s.1 2.3-2.3 2.3H10s-2.2 0-2.2 2.2v3.2S7.5 21 12 21Z" fill="#eab308" />
          <circle cx="10" cy="5.5" r=".8" fill="#fff" />
          <circle cx="14" cy="18.5" r=".8" fill="#fff" />
        </svg>
      );
    case "flask":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 3h6M10 3v6l-5.2 9.2A1.8 1.8 0 0 0 6.4 21h11.2a1.8 1.8 0 0 0 1.6-2.8L14 9V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case "fastapi":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0d9488" />
          <path d="M13 5.5 7.5 13h4l-.8 5.5L16.5 11h-4l.5-5.5Z" fill="#fff" />
        </svg>
      );
    case "sql":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.9" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.6" />
          <path d="M4.5 5.5v13c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6v-13" />
          <path d="M4.5 10c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6M4.5 14.3c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6" />
        </svg>
      );
    case "postgresql":
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#336791" />
          <text x="12" y="15.3" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="900">PG</text>
        </svg>
      );
    default:
      return <FeatureIcon name="code" className={className} />;
  }
}

export function SmallTechChipIcon({ name }) {
  const map = {
    Astro: "astro",
    "Astro JS": "astro",
    "Tailwind CSS": "tailwind",
    "Next.js": "nextjs",
    PocketBase: "pocketbase",
    Nginx: "flask",
    "Framer Motion": "vite",
    "Node.js": "nodejs",
    PostgreSQL: "postgresql",
    Python: "python",
    Flask: "flask",
    SQL: "sql",
  };
  if (name === "Nginx") {
    return (
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3L12 2.5Z" fill="#009639" />
        <text x="12" y="15.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="900">N</text>
      </svg>
    );
  }
  return <TechIcon id={map[name] || "nextjs"} className="w-4 h-4 shrink-0" />;
}

