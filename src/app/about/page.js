import Image from "next/image";
import {
  ABOUT_GLANCE,
  EXPERIENCE_TIMELINE,
  WHAT_I_DO,
  MY_VALUES,
  CURRENTLY_EXPLORING,
} from "@/data/portfolio";
import { absoluteUrl, buildBreadcrumbSchema } from "@/lib/site";
import { DextorLogoMark, FeatureIcon } from "@/components/Icons";
import ChiragSignature from "@/components/ChiragSignature";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "About",
  description:
    "Learn more about Chirag Rane — Full Stack Developer, entrepreneur, creative thinker, Arch Linux enthusiast, and Co-Founder of Dextor MediaTech with 5+ years of experience.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Chirag Rane",
    description:
      "Developer, entrepreneur, and creative thinker building products, brands, and digital experiences that create real impact.",
    url: absoluteUrl("/about"),
    images: [{ url: absoluteUrl("/og-image.png"), width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Chirag Rane",
    url: absoluteUrl("/about"),
    mainEntity: {
      "@id": `${absoluteUrl("/")}/#person`,
    },
  };

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ]);

  return (
    <div className="rise-in">
      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumb} />

      {/* HERO */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          {/* Left Copy & At a Glance */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-start gap-6">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs sm:text-sm font-black tracking-[0.12em] uppercase">
                    {"// ABOUT"}
                  </span>
                  <span className="h-[2px] w-28 bg-[#111111]" />
                </div>
                <h1 className="text-[64px] sm:text-[82px] font-black uppercase leading-[0.86] tracking-[-0.04em]">
                  <span className="text-[#0d0d0d]">ABOUT</span>
                  <br />
                  <span className="text-[#dc1e26]">ME.</span>
                </h1>
              </div>

              <div className="max-w-[300px] pt-1">
                <div className="mb-1 -ml-2">
                  <ChiragSignature className="w-full max-w-[265px]" />
                </div>
                <p className="text-sm sm:text-[15px] font-semibold text-[#1b1b1b] leading-snug">
                  Developer, entrepreneur and a creative thinker — building
                  products, brands and digital experiences that create real
                  impact.
                  <span className="inline-block w-2 h-[3px] bg-[#dc1e26] ml-1 cursor-blink" />
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              {/* Bio */}
              <div className="sm:col-span-7 border-l-[3px] border-[#dc1e26] pl-4 space-y-3 text-sm sm:text-[15px] font-medium leading-relaxed text-[#1f1f1f]">
                <p className="font-bold">Hi, I&apos;m Chirag Rane</p>
                <p>
                  A Full Stack Developer with <strong>5+ years of experience</strong>{" "}
                  and Co-Founder of Dextor MediaTech. I love solving real-world
                  problems with technology, designing thoughtful digital
                  experiences and turning ideas into working products.
                </p>
                <p>
                  I work at the intersection of development, product thinking
                  and creative media — from writing code and shipping
                  applications to conceptualising campaigns and building brand
                  presence for businesses.
                </p>
              </div>

              {/* At a Glance */}
              <div className="sm:col-span-5 space-y-3">
                <div className="torn-red-badge inline-block px-3.5 py-1.5 -rotate-1">
                  <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#111111]">
                    AT A GLANCE.
                  </h2>
                </div>
                <ul className="space-y-2.5 pt-1">
                  {ABOUT_GLANCE.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold"
                    >
                      <FeatureIcon
                        name={item.icon}
                        className="w-4 h-4 text-[#111111] shrink-0"
                      />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] aspect-[1190/1322]">
              <Image
                src="/chirag.png"
                alt="Portrait of Chirag Rane"
                fill
                priority
                sizes="(max-width: 1024px) 85vw, 380px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DARK DEXTOR BAND */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="torn-dark-box text-white px-6 sm:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-4">
            <span className="bg-white text-[#111111] px-3 py-1.5 text-base sm:text-lg font-black uppercase -rotate-2">
              CO-FOUNDER OF
            </span>
            <div className="flex items-center gap-2.5">
              <DextorLogoMark className="w-11 h-11 text-[#dc1e26]" />
              <div className="leading-none">
                <div className="text-2xl sm:text-3xl font-black tracking-tight">
                  DEXTOR
                </div>
                <div className="text-xs font-bold tracking-[0.22em] text-white/80">
                  MEDIATECH
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block w-[3px] h-12 bg-[#dc1e26] rotate-12" />

          <div className="max-w-[450px]">
            <p className="text-sm sm:text-[15px] text-white/85 font-medium leading-snug">
              A technology and creative media agency helping businesses grow
              through websites, apps, software solutions and impactful digital
              media.
            </p>
            <p className="text-sm font-extrabold italic text-white mt-1.5">
              Grow Together. Shine Together.
            </p>
          </div>
        </div>
      </section>

      {/* MY JOURNEY & WHAT I DO */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* My Journey */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="section-bar text-base sm:text-lg">{"// MY JOURNEY"}</h2>
            <div className="relative pl-6 space-y-5 pt-1">
              <span className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-[#111111]" />
              {EXPERIENCE_TIMELINE.map((exp) => (
                <div key={exp.period} className="relative">
                  <span
                    className={`absolute -left-6 top-1 w-4 h-4 border-2 border-[#111111] ${
                      exp.active ? "bg-[#dc1e26]" : "bg-[#eceae5]"
                    }`}
                  />
                  <span className="bg-[#111111] text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5">
                    {exp.period}
                  </span>
                  <h3 className="text-base font-black mt-1 leading-tight">
                    {exp.role}
                  </h3>
                  <div className="text-xs font-extrabold text-[#dc1e26]">
                    {exp.company}
                  </div>
                  <p className="text-xs font-medium text-[#2c2c2c] leading-snug mt-0.5">
                    {exp.shortDescription}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs font-bold italic text-[#2a2a2a] pl-6 pt-1 border-l-2 border-[#dc1e26] ml-1.5">
              A journey of building, learning, and constantly evolving.
            </p>
          </div>

          {/* What I Do */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="section-bar text-base sm:text-lg">{"// WHAT I DO"}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WHAT_I_DO.map((item) => (
                <div
                  key={item.title}
                  className="zine-card p-5 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 flex items-center justify-center shrink-0 text-[#111111]">
                    <FeatureIcon name={item.icon} className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-black leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium text-[#2c2c2c] mt-1 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES | BEYOND WORK | CURRENTLY EXPLORING */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Values */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="section-bar text-base sm:text-lg">{"// MY VALUES"}</h2>
            <div className="divide-y divide-[#dc1e26]/50">
              {MY_VALUES.map((val) => (
                <div key={val.title} className="py-3.5 flex items-start gap-3">
                  <FeatureIcon
                    name={val.icon}
                    className="w-7 h-7 text-[#111111] shrink-0 mt-0.5"
                  />
                  <div>
                    <h3 className="text-sm font-black">{val.title}</h3>
                    <p className="text-xs font-medium text-[#2c2c2c] mt-0.5">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Beyond Work */}
          <div className="lg:col-span-5 space-y-3 lg:border-x lg:border-[#111111]/25 lg:px-6">
            <h2 className="section-bar text-base sm:text-lg">{"// BEYOND WORK"}</h2>
            <div className="space-y-4 pt-1">
              <div className="dna-red-box -rotate-1 px-5 py-4">
                <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-white/90 mb-1">
                  {"// 2027 VISION"}
                </span>
                <p className="text-xl sm:text-2xl font-black uppercase leading-tight text-[#111111]">
                  Get all manifestations come true.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="flex items-start gap-2.5 border border-[#111111]/25 bg-white/60 p-3">
                  <FeatureIcon name="zap" className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-black">Arch Linux</h3>
                    <p className="text-xs font-medium text-[#2c2c2c]">
                      My daily driver for development.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 border border-[#111111]/25 bg-white/60 p-3">
                  <FeatureIcon name="moon" className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-black">Night Owl</h3>
                    <p className="text-xs font-medium text-[#2c2c2c]">
                      I code, design and create best at night.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Currently Exploring */}
          <div className="lg:col-span-3 space-y-3">
            <div className="torn-red-badge inline-block px-3.5 py-1.5 -rotate-1">
              <h2 className="text-lg font-black uppercase leading-none text-[#111111]">
                CURRENTLY
                <br />
                EXPLORING.
              </h2>
            </div>
            <ul className="space-y-2.5 pt-1">
              {CURRENTLY_EXPLORING.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 border-b border-[#111111]/15 pb-2 last:border-b-0 text-xs sm:text-[13px] font-bold"
                >
                  <span
                    className={`w-4 h-4 border-2 border-[#111111] flex items-center justify-center shrink-0 text-[11px] font-black ${
                      item.checked ? "text-[#dc1e26] bg-white" : "bg-transparent"
                    }`}
                  >
                    {item.checked ? "✓" : ""}
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner
        headlineLine1="LET'S BUILD"
        headlineLine2="SOMETHING TOGETHER."
        description="Whether it's a product, a brand, or a bold new idea — I'm always open to meaningful collaborations."
        ctaLabel="GET IN TOUCH"
        ctaHref="/contact"
      />
    </div>
  );
}
