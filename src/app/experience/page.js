import Image from "next/image";
import {
  EXPERIENCE_TIMELINE,
  KEY_HIGHLIGHTS,
  EXPERIENCE_STATS,
  AREAS_OF_EXPERIENCE,
  SKILLS_EXPERTISE,
} from "@/data/portfolio";
import { absoluteUrl, buildBreadcrumbSchema } from "@/lib/site";
import { DextorLogoMark, MasysLogoMark, FeatureIcon } from "@/components/Icons";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Experience",
  description:
    "5+ years of software development experience — Freelancer (2022–2025), Full Stack Developer at Masys (Feb–Sept 2026), and Co-Founder & Partner at Dextor MediaTech (Sept 2026–Present).",
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Experience | Chirag Rane",
    description:
      "My professional journey from freelance product development to corporate engineering at Masys and co-founding Dextor MediaTech.",
    url: absoluteUrl("/experience"),
    images: [{ url: absoluteUrl("/og-image.png"), width: 1200, height: 630 }],
  },
};

export default function ExperiencePage() {
  const experienceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Experience — Chirag Rane",
    url: absoluteUrl("/experience"),
    mainEntity: {
      "@id": `${absoluteUrl("/")}/#person`,
    },
  };

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Experience", href: "/experience" },
  ]);

  return (
    <div className="rise-in">
      <JsonLd data={experienceSchema} />
      <JsonLd data={breadcrumb} />

      {/* HERO */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs sm:text-sm font-black tracking-[0.12em] uppercase">
                {"// EXPERIENCE"}
              </span>
              <span className="h-[2px] w-28 sm:w-44 bg-[#111111]" />
            </div>

            <div className="flex flex-wrap items-start gap-4">
              <h1 className="text-[56px] sm:text-[74px] lg:text-[84px] font-black uppercase leading-[0.88] tracking-[-0.04em]">
                <span className="text-[#0d0d0d]">MY</span>
                <br />
                <span className="text-[#dc1e26]">JOURNEY.</span>
              </h1>
              <div className="pt-2 -rotate-6">
                <p className="text-xl sm:text-2xl font-black italic leading-tight">
                  From
                  <br />
                  Code to
                  <br />
                  Business
                </p>
                <span className="block h-[3px] w-24 bg-[#dc1e26] mt-1" />
              </div>
            </div>

            <p className="mt-4 text-[15px] sm:text-[17px] font-semibold text-[#1d1d1d] leading-snug max-w-[490px]">
              <span className="text-[#dc1e26] font-black mr-1.5">&gt;</span>
              5+ years in software development — from building products and
              working in a corporate setup to co-founding a technology business.
              <span className="inline-block w-2.5 h-[3px] bg-[#dc1e26] ml-1 cursor-blink" />
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/9] overflow-hidden border-2 border-[#111111] shadow-[6px_6px_0_#111111] bg-[#eceae5]">
              <Image
                src="/graphics/experience/hero.png"
                alt="Climber ascending a mountain ridge before a crimson sun representing career growth"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-center scale-[1.12]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL JOURNEY & KEY HIGHLIGHTS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Professional Journey */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center">
              <h2 className="section-bar text-base sm:text-xl">
                {"// PROFESSIONAL JOURNEY"}
              </h2>
              <div className="hidden sm:block h-[34px] flex-1 bg-[#111111] diagonal-hatch -ml-2" />
            </div>

            <div className="relative pl-7 space-y-5 pt-2">
              <span className="absolute left-[9px] top-4 bottom-4 w-[2px] bg-[#111111]" />
              {EXPERIENCE_TIMELINE.map((exp) => (
                <article
                  key={exp.period}
                  className="relative grid grid-cols-1 sm:grid-cols-[150px_1fr_56px] gap-3 sm:gap-4 items-start border-b border-[#111111]/25 pb-5 last:border-b-0"
                >
                  <span
                    className={`absolute -left-7 top-1.5 w-4 h-4 border-2 border-[#111111] ${
                      exp.active ? "bg-[#dc1e26]" : "bg-[#eceae5]"
                    }`}
                  />
                  <div>
                    <span className="inline-block bg-[#111111] text-white text-xs font-extrabold uppercase tracking-wider px-2.5 py-1">
                      {exp.period}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black leading-tight">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-extrabold text-[#dc1e26] mt-0.5">
                      {exp.company}
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#222] leading-relaxed mt-1.5">
                      {exp.description}
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center justify-center border-l border-[#111111]/30 pl-3 h-full">
                    {exp.logoType === "dextor" && (
                      <DextorLogoMark className="w-9 h-9 text-[#111111]" />
                    )}
                    {exp.logoType === "masys" && (
                      <MasysLogoMark className="w-9 h-9 text-[#111111]" />
                    )}
                    {exp.logoType === "code" && (
                      <FeatureIcon name="code" className="w-8 h-8 text-[#111111]" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="section-bar-full text-base sm:text-xl">
              {"// KEY HIGHLIGHTS"}
            </h2>
            <div className="divide-y divide-[#111111]/20">
              {KEY_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="py-4 flex items-start gap-3.5">
                  <FeatureIcon
                    name={item.icon}
                    className="w-8 h-8 text-[#dc1e26] shrink-0 mt-0.5"
                  />
                  <div>
                    <h3 className="text-base font-black leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium text-[#2b2b2b] mt-1 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I'VE BUILT STATS BAR */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="border-y-2 border-[#111111] py-5 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-5 items-center">
          <div className="torn-red-box -rotate-2 px-5 py-4">
            <h2 className="text-3xl font-black uppercase leading-[0.9] text-[#111111]">
              WHAT
              <br />
              I&apos;VE BUILT.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:divide-x sm:divide-[#dc1e26]/60">
            {EXPERIENCE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center px-2"
              >
                <FeatureIcon name={stat.icon} className="w-7 h-7 text-[#111111] mb-1.5" />
                <div className="text-3xl sm:text-4xl font-black leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-[#2b2b2b] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS OF EXPERIENCE & SKILLS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Areas */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="section-bar text-base sm:text-lg">
              {"// AREAS OF EXPERIENCE"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AREAS_OF_EXPERIENCE.map((area) => (
                <div
                  key={area.title}
                  className="zine-card p-4 flex items-start gap-3"
                >
                  <FeatureIcon
                    name={area.icon}
                    className="w-7 h-7 text-[#111111] shrink-0 mt-0.5"
                  />
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-black">
                      {area.title}
                    </h3>
                    <p className="text-xs font-medium text-[#2c2c2c] mt-0.5 leading-snug">
                      {area.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Bars */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="section-bar text-base sm:text-lg">
              {"// SKILLS & EXPERTISE"}
            </h2>
            <div className="space-y-3.5 pt-1">
              {SKILLS_EXPERTISE.map((skill) => (
                <div key={skill.label}>
                  <div className="flex items-center justify-between text-xs sm:text-[13px] font-black mb-1">
                    <span>{skill.label}</span>
                    <span>{skill.percent}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#cbc8c2] border border-[#111111]/30 overflow-hidden">
                    <div
                      className="h-full bg-[#dc1e26]"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        headlineLine1="STILL BUILDING,"
        headlineLine2="STILL LEARNING."
        description="A journey that's constantly evolving — with new products, bigger challenges, and greater goals ahead."
        ctaLabel="LET'S CONNECT"
        ctaHref="/contact"
        compactHeadline
      />
    </div>
  );
}
