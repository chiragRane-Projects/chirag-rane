import Image from "next/image";
import Link from "next/link";
import {
  PROJECTS,
  TECH_STACK,
  DEXTOR_SERVICES,
  DNA_PILLARS,
  BEYOND_CODE,
  EXPERIENCE_TIMELINE,
  KEY_IMPACT_HOME,
} from "@/data/portfolio";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { DextorLogoMark, FeatureIcon, TechIcon } from "@/components/Icons";
import ProjectMockup from "@/components/ProjectMockup";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL,
    name: "Chirag Rane — Full Stack Developer & Entrepreneur",
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
    },
    primaryImageOfPage: absoluteUrl("/chirag.png"),
  };

  return (
    <div className="rise-in">
      <JsonLd data={homeSchema} />

      {/* HERO SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 pb-2 lg:pb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs sm:text-sm font-black tracking-[0.12em] uppercase">
                {"// PORTFOLIO"}
              </span>
              <span className="h-[2px] w-28 sm:w-44 bg-[#111111]" />
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h1 className="text-[64px] sm:text-[84px] lg:text-[96px] font-black uppercase leading-[0.86] tracking-[-0.04em] text-[#0d0d0d]">
                CHIRAG
                <br />
                RANE
              </h1>
              <div className="torn-red-badge -rotate-6 px-4 sm:px-5 py-2.5 sm:py-3 shadow-md self-end mb-2">
                <p className="text-base sm:text-xl lg:text-[22px] font-black uppercase leading-[0.98] text-[#0d0d0d] tracking-tight">
                  FULL STACK
                  <br />
                  DEVELOPER &amp;
                  <br />
                  ENTREPRENEUR
                </p>
              </div>
            </div>

            <p className="mt-5 text-[15px] sm:text-[17px] font-semibold text-[#1b1b1b] leading-snug max-w-[490px]">
              <span className="text-[#dc1e26] font-black mr-1.5">&gt;</span>
              I build scalable web and mobile applications, create digital
              products, and help businesses grow through technology &amp;
              creative design.
              <span className="inline-block w-2.5 h-[3px] bg-[#dc1e26] ml-1 align-baseline cursor-blink" />
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link href="/projects" className="brutal-btn-red text-xs sm:text-sm">
                [ VIEW PROJECTS → ]
              </Link>
              <Link href="/contact" className="brutal-btn-outline text-xs sm:text-sm">
                [ GET IN TOUCH ↗ ]
              </Link>
            </div>
          </div>

          {/* Right Portrait Collage */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px] lg:max-w-[530px] aspect-[1190/1322] -mb-4 lg:-mb-6">
              <Image
                src="/chirag.png"
                alt="Chirag Rane — Full Stack Developer and Co-Founder of Dextor MediaTech"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 530px"
                className="object-contain object-bottom drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CO-FOUNDER OF DEXTOR MEDIATECH STRIP */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="bg-[#f3f1ed]/90 border-2 border-[#111111] p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#111111]/25">
            <div className="flex flex-wrap items-center gap-4">
              <span className="bg-[#111111] text-white px-3.5 py-2 text-base sm:text-lg font-black tracking-tight -rotate-1 shadow-[3px_3px_0_#dc1e26]">
                Co-Founder of
              </span>
              <div className="flex items-center gap-2.5">
                <DextorLogoMark className="w-10 h-10 text-[#111111]" />
                <div className="leading-none">
                  <div className="text-2xl sm:text-[26px] font-black tracking-tight">
                    DEXTOR
                  </div>
                  <div className="text-xs font-extrabold tracking-[0.22em] text-[#222]">
                    MEDIATECH
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block w-[3px] h-10 bg-[#dc1e26] rotate-12" />

            <p className="text-sm sm:text-[15px] font-semibold text-[#1e1e1e] max-w-[460px] leading-snug">
              A creative tech agency helping brands and businesses grow through
              websites, mobile apps, software solutions, and digital media.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3.5">
            {DEXTOR_SERVICES.map((svc) => (
              <div
                key={svc.label}
                className="flex items-center gap-2.5 border border-[#1a1a1a] bg-white/60 px-3 py-2 text-xs sm:text-[13px] font-bold"
              >
                <FeatureIcon name={svc.icon} className="w-4 h-4 text-[#111111] shrink-0" />
                <span>{svc.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center">
            <h2 className="section-bar text-base sm:text-xl">
              {"// FEATURED PROJECTS"}
            </h2>
            <div className="hidden sm:block h-[34px] w-36 bg-[#111111] diagonal-hatch -ml-2" />
          </div>
          <Link
            href="/projects"
            className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#dc1e26] border-b-2 border-[#dc1e26] pb-0.5 hover:text-[#111111] hover:border-[#111111] transition-colors"
          >
            VIEW ALL PROJECTS ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/projects#${project.slug}`}
              className="zine-card flex flex-col justify-between p-2.5 group"
            >
              <div>
                <ProjectMockup src={project.image} alt={project.imageAlt} />
                <div className="mt-2.5 flex items-start justify-between gap-1">
                  <h3 className="text-[15px] font-black leading-tight group-hover:text-[#dc1e26] transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-sm font-black text-[#111111] group-hover:text-[#dc1e26] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    ↗
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#2a2a2a] leading-snug line-clamp-3">
                  {project.shortDescription}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="bg-[#e3e0da] border border-[#111111]/20 px-2 py-0.5 text-[10px] font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* DEVELOPER DNA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr_275px] gap-5 items-stretch border-y-2 border-[#111111] py-6">
          {/* Red Title */}
          <div className="flex items-center">
            <div className="dna-red-box -rotate-1 px-6 py-7 w-full text-center lg:text-left">
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-white/90 mb-1.5">
                {"// CORE ENGINE"}
              </span>
              <h2 className="text-[32px] sm:text-[36px] font-black uppercase leading-[0.94] tracking-tight text-[#111111]">
                DEVELOPER
                <br />
                DNA.
              </h2>
            </div>
          </div>

          {/* Code Snippet Card */}
          <div className="bg-[#151517] text-white border-2 border-[#111111] p-4 sm:p-5 flex flex-col justify-center overflow-x-auto shadow-[4px_4px_0_rgba(0,0,0,0.18)]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
            </div>
            <pre className="text-[12px] sm:text-[13px] leading-[1.65] font-medium whitespace-pre">
              <code>
                <span className="text-white/35 mr-3">01</span>
                <span className="text-[#a5f3fc]">const</span>{" "}
                <span className="text-white font-bold">chirag</span> = {"{"}
                {"\n"}
                <span className="text-white/35 mr-3">02</span>  role:{" "}
                <span className="text-[#fde047]">&quot;Full Stack Developer&quot;</span>,
                {"\n"}
                <span className="text-white/35 mr-3">03</span>  experience:{" "}
                <span className="text-[#fde047]">&quot;5+ Years&quot;</span>,
                {"\n"}
                <span className="text-white/35 mr-3">04</span>  focus: [
                <span className="text-[#86efac]">&quot;Web Apps&quot;</span>,{" "}
                <span className="text-[#86efac]">&quot;Mobile Apps&quot;</span>,{" "}
                <span className="text-[#86efac]">&quot;SaaS&quot;</span>,{" "}
                <span className="text-[#86efac]">&quot;Automation&quot;</span>],
                {"\n"}
                <span className="text-white/35 mr-3">05</span>  founder:{" "}
                <span className="text-[#fde047]">&quot;Co-Founder @ Dextor MediaTech&quot;</span>,
                {"\n"}
                <span className="text-white/35 mr-3">06</span>  os:{" "}
                <span className="text-[#fde047]">&quot;Arch Linux&quot;</span>,
                {"\n"}
                <span className="text-white/35 mr-3">07</span>  mindset:{" "}
                <span className="text-[#fca5a5]">&quot;Build. Learn. Ship. Repeat.&quot;</span>,
                {"\n"}
                <span className="text-white/35 mr-3">08</span>
                {"}"};
              </code>
            </pre>
          </div>

          {/* 4 Pillars */}
          <div className="flex flex-col justify-between gap-2.5 lg:border-l-2 lg:border-[#111111] lg:pl-4">
            {DNA_PILLARS.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 border-b border-[#111111]/15 last:border-b-0 pb-2 last:pb-0"
              >
                <div className="w-9 h-9 border-[1.5px] border-[#111111] bg-white/70 flex items-center justify-center shrink-0">
                  <FeatureIcon name={item.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wide leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#2c2c2c] leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="section-bar text-base sm:text-lg w-fit">
              {"// TECH STACK"}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#262626]">
              Tools, frameworks and technologies I use to build, ship and scale products.
            </p>
          </div>
          <span className="text-[11px] font-black uppercase tracking-widest text-[#dc1e26] whitespace-nowrap">
            16+ TECHNOLOGIES
          </span>
        </div>

        {/* Grouped vibrant bento showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { title: "FRONTEND", accent: "bg-[#dc1e26]" },
            { title: "BACKEND", accent: "bg-[#111111]" },
            { title: "MOBILE", accent: "bg-[#dc1e26]" },
            { title: "DATA & OS", accent: "bg-[#111111]" },
          ].map(({ title, accent }) => {
            const groupMap = {
              FRONTEND: "Frontend",
              BACKEND: "Backend",
              MOBILE: "Mobile",
              "DATA & OS": "Data & OS",
            };
            const items = TECH_STACK.filter((t) => t.group === groupMap[title]);
            return (
              <div
                key={title}
                className="bg-[#f5f3ef] border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-3.5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between border-b-2 border-[#111111]/15 pb-2">
                  <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.12em]">
                    <span className={`w-2.5 h-2.5 ${accent}`} />
                    {title}
                  </span>
                  <span className="text-[10px] font-extrabold text-[#555]">
                    {String(items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <div
                      key={tech.id}
                      className="group inline-flex items-center gap-2 bg-white border-[1.5px] border-[#111111] px-2.5 py-1.5 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-white hover:shadow-[3px_3px_0_#dc1e26] cursor-default"
                    >
                      <TechIcon id={tech.id} className="w-5 h-5 shrink-0" />
                      <span className="text-xs font-extrabold whitespace-nowrap">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Kinetic Ticker Ribbon */}
        <div className="tech-ticker mt-4 overflow-hidden border-y-2 border-[#111111] bg-[#111111] text-white py-2.5">
          <div className="tech-ticker-track">
            {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
              <span
                key={`${tech.id}-${idx}`}
                className="inline-flex items-center gap-2.5 mx-5 text-xs font-black uppercase tracking-[0.1em] whitespace-nowrap"
              >
                <span className="text-[#dc1e26]">✦</span>
                <span>{tech.name}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BEYOND CODE | EXPERIENCE TIMELINE | KEY IMPACT */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Beyond Code */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="section-bar text-base sm:text-lg">BEYOND CODE</h2>
            <div className="divide-y divide-[#111111]/20 border-t border-[#111111]/20">
              {BEYOND_CODE.map((item) => (
                <div key={item.title} className="py-3 flex items-start gap-3">
                  <div className="w-10 h-10 border-[1.5px] border-[#111111] bg-white/75 flex items-center justify-center shrink-0">
                    <FeatureIcon name={item.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black">{item.title}</h3>
                    <p className="text-xs font-medium text-[#2c2c2c] leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="lg:col-span-5 space-y-3 lg:border-x lg:border-[#111111]/30 lg:px-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="section-bar text-base sm:text-lg">
                {"// EXPERIENCE TIMELINE"}
              </h2>
              <Link
                href="/experience"
                className="text-[11px] font-black uppercase text-[#dc1e26] hover:underline whitespace-nowrap"
              >
                FULL ↗
              </Link>
            </div>
            <div className="relative pl-6 space-y-4 pt-1">
              <span className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-[#111111]" />
              {EXPERIENCE_TIMELINE.map((exp) => (
                <div key={exp.period} className="relative">
                  <span
                    className={`absolute -left-6 top-1 w-4 h-4 border-2 border-[#111111] ${
                      exp.active ? "bg-[#dc1e26]" : "bg-[#eceae5]"
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#111111] text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5">
                      {exp.shortPeriod}
                    </span>
                  </div>
                  <h3 className="text-sm font-black mt-1 leading-tight">
                    {exp.role}{" "}
                    <span className="text-[#dc1e26]">• {exp.company}</span>
                  </h3>
                  <p className="text-xs font-medium text-[#2c2c2c] leading-snug mt-0.5">
                    {exp.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Impact */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="section-bar text-base sm:text-lg">{"// KEY IMPACT"}</h2>
            <div className="space-y-3 pt-1">
              {KEY_IMPACT_HOME.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 border-b border-[#111111]/15 pb-2.5 last:border-b-0"
                >
                  <FeatureIcon
                    name={stat.icon}
                    className="w-6 h-6 text-[#dc1e26] shrink-0"
                  />
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-[#dc1e26] leading-none">
                      {stat.value}
                    </span>
                    <span className="text-xs font-bold text-[#1a1a1a] leading-tight">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headlineLine1="LET'S BUILD"
        headlineLine2="SOMETHING THAT MATTERS."
        description="Have a project, idea or collaboration in mind? Let's turn it into a real, working product."
        ctaLabel="GET IN TOUCH"
        ctaHref="/contact"
      />
    </div>
  );
}
