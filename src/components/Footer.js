import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
  MailIcon,
} from "@/components/Icons";

export default function Footer() {
  const socials = [
    {
      label: "GitHub",
      href: SITE_CONFIG.github,
      Icon: GitHubIcon,
      external: true,
    },
    {
      label: "LinkedIn",
      href: SITE_CONFIG.linkedin,
      Icon: LinkedInIcon,
      external: true,
    },
    {
      label: "Instagram",
      href: SITE_CONFIG.instagram,
      Icon: InstagramIcon,
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${SITE_CONFIG.email}`,
      Icon: MailIcon,
      external: false,
    },
  ];

  return (
    <footer className="zine-dark-bar text-white w-full border-t-[3px] border-[#111111]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Identity */}
        <div className="text-center md:text-left">
          <Link
            href="/"
            className="text-base sm:text-lg font-black tracking-wide hover:text-[#dc1e26] transition-colors"
          >
            {SITE_CONFIG.brand}
          </Link>
          <p className="text-[11px] sm:text-xs text-white/75 font-medium tracking-wide mt-0.5">
            Full Stack Developer • Entrepreneur • Co-Founder @ Dextor MediaTech
          </p>
        </div>

        {/* Center Socials */}
        <div className="flex items-center gap-4 sm:gap-5 md:border-x md:border-white/25 md:px-7 py-1">
          {socials.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={`Chirag Rane on ${label}`}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="text-white/90 hover:text-[#dc1e26] transition-transform hover:-translate-y-0.5"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        {/* Right Motto */}
        <div className="text-xs sm:text-[13px] font-bold tracking-[0.06em] text-[#e3323a] whitespace-nowrap">
          {"// code • design • build • grow"}
        </div>
      </div>
    </footer>
  );
}
