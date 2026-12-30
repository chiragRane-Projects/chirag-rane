import Image from "next/image";
import { SITE_CONFIG, absoluteUrl, buildBreadcrumbSchema } from "@/lib/site";
import { TALK_TOPICS, AVAILABILITY_ITEMS } from "@/data/portfolio";
import {
  MailIcon,
  PhoneIcon,
  LinkedInIcon,
  InstagramIcon,
  GitHubIcon,
  FeatureIcon,
} from "@/components/Icons";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Chirag Rane for full stack web development, mobile apps, e-commerce platforms, inventory & POS software, creative campaigns, and collaborations.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Chirag Rane",
    description:
      "Have a project, collaboration, or idea in mind? Let's turn it into a real, working solution.",
    url: absoluteUrl("/contact"),
    images: [{ url: absoluteUrl("/og-image.png"), width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Chirag Rane",
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@id": `${absoluteUrl("/")}/#person`,
    },
  };

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ]);

  const channels = [
    {
      label: "EMAIL",
      value: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
      Icon: MailIcon,
      external: false,
    },
    {
      label: "PHONE / WHATSAPP",
      value: SITE_CONFIG.phone,
      href: SITE_CONFIG.whatsappHref,
      Icon: PhoneIcon,
      external: true,
    },
    {
      label: "LINKEDIN",
      value: SITE_CONFIG.linkedinLabel,
      href: SITE_CONFIG.linkedin,
      Icon: LinkedInIcon,
      external: true,
    },
    {
      label: "INSTAGRAM",
      value: SITE_CONFIG.instagramLabel,
      href: SITE_CONFIG.instagram,
      Icon: InstagramIcon,
      external: true,
    },
    {
      label: "GITHUB",
      value: SITE_CONFIG.githubLabel,
      href: SITE_CONFIG.github,
      Icon: GitHubIcon,
      external: true,
    },
  ];

  return (
    <div className="rise-in">
      <JsonLd data={contactSchema} />
      <JsonLd data={breadcrumb} />

      {/* HERO */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs sm:text-sm font-black tracking-[0.12em] uppercase">
                {"// CONTACT"}
              </span>
              <span className="h-[2px] w-28 sm:w-44 bg-[#111111]" />
            </div>

            <h1 className="text-[56px] sm:text-[74px] lg:text-[84px] font-black uppercase leading-[0.88] tracking-[-0.04em]">
              <span className="text-[#0d0d0d]">LET&apos;S</span>
              <br />
              <span className="text-[#dc1e26]">CONNECT.</span>
            </h1>

            <p className="mt-4 text-[15px] sm:text-[17px] font-semibold text-[#1d1d1d] leading-snug max-w-[460px]">
              <span className="text-[#dc1e26] font-black mr-1.5">&gt;</span>
              Have a project, collaboration, or an idea in mind? Let&apos;s
              discuss and turn it into a real, working solution.
              <span className="inline-block w-2.5 h-[3px] bg-[#dc1e26] ml-1 cursor-blink" />
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/9] overflow-hidden border-2 border-[#111111] shadow-[6px_6px_0_#111111] bg-[#eceae5]">
              <Image
                src="/graphics/contact/hero.png"
                alt="Developer coffee mug and laptop with Dextor MediaTech logo on a crimson painted backdrop"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-center scale-[1.08]"
              />
              <div className="absolute top-4 left-4 sm:top-5 sm:left-6 text-white font-black italic text-base sm:text-xl leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] -rotate-6">
                Build
                <br />
                Collaborate
                <br />
                Create
                <br />
                Grow
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REACH ME DIRECTLY & QUICK INQUIRY */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center">
              <h2 className="section-bar text-base sm:text-lg">
                {"// REACH ME DIRECTLY"}
              </h2>
              <div className="hidden sm:block h-[31px] flex-1 bg-[#111111] diagonal-hatch -ml-2" />
            </div>

            <div className="divide-y divide-[#111111]/40 border-b border-[#111111]/40">
              {channels.map(({ label, value, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group py-3 flex items-center justify-between gap-3 hover:bg-white/60 px-1.5 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-11 h-11 bg-[#111111] text-white flex items-center justify-center shrink-0 group-hover:bg-[#dc1e26] transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold tracking-[0.1em] text-[#4a4a4a] uppercase">
                        {label}
                      </div>
                      <div className="text-sm sm:text-[15px] font-black truncate group-hover:text-[#dc1e26] transition-colors">
                        {value}
                      </div>
                    </div>
                  </div>
                  <span className="text-lg font-black text-[#dc1e26] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-7 space-y-3 lg:border-l-2 lg:border-[#111111] lg:pl-7">
            <div className="flex items-center">
              <h2 className="section-bar text-base sm:text-lg">
                {"// QUICK INQUIRY"}
              </h2>
              <div className="hidden sm:block h-[31px] flex-1 bg-[#111111] diagonal-hatch -ml-2" />
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* LET'S TALK ABOUT & AVAILABILITY */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Topics */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="section-bar text-base sm:text-lg">
              {"// LET'S TALK ABOUT"}
            </h2>
            <div className="divide-y divide-[#111111]/20">
              {TALK_TOPICS.map((topic) => (
                <div key={topic.title} className="py-3 flex items-start gap-3.5">
                  <FeatureIcon
                    name={topic.icon}
                    className="w-7 h-7 text-[#dc1e26] shrink-0 mt-0.5"
                  />
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-black">
                      {topic.title}
                    </h3>
                    <p className="text-xs font-medium text-[#2c2c2c] mt-0.5">
                      {topic.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Availability + Torn Paper Airplane */}
          <div className="lg:col-span-7 lg:border-l-2 lg:border-[#111111] lg:pl-7 space-y-4">
            <h2 className="section-bar text-base sm:text-lg">
              {"// AVAILABILITY"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-7 space-y-3.5">
                <div className="flex items-center gap-3">
                  <FeatureIcon
                    name="calendar"
                    className="w-8 h-8 text-[#dc1e26]"
                  />
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                    Currently Open for:
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {AVAILABILITY_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 border-b border-[#111111]/20 pb-2 last:border-b-0 text-sm font-bold"
                    >
                      <span className="w-5 h-5 border-2 border-[#dc1e26] bg-white text-[#dc1e26] flex items-center justify-center text-xs font-black shrink-0">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[200px] aspect-[1195/1316]">
                  <Image
                    src="/graphics/contact/paperairplane.png"
                    alt="Torn crimson paper airplane illustration"
                    fill
                    sizes="200px"
                    className="object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.12)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PREFOOTER SKYLINE */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-end gap-4 border-t-2 border-[#111111]/20 pt-5">
          <div className="lg:col-span-4 pb-6 z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black italic uppercase leading-[0.94] tracking-tight -rotate-2">
              <span className="text-[#111111]">IDEAS ARE</span>
              <br />
              <span className="text-[#111111]">BETTER</span>
              <br />
              <span className="text-[#dc1e26]">TOGETHER.</span>
            </h2>
            <span className="block h-1.5 w-44 bg-[#dc1e26] mt-2 -rotate-2" />
          </div>

          <div className="lg:col-span-8">
            <div className="relative w-full aspect-[3/1] overflow-hidden">
              <Image
                src="/graphics/contact/prefooter.png"
                alt="City skyline and bridge silhouette under a crimson sun"
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover object-bottom prefooter-blend-mask"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
