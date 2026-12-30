import Image from "next/image";
import { PROJECTS } from "@/data/portfolio";
import { absoluteUrl, buildBreadcrumbSchema } from "@/lib/site";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Projects & Posters",
  description:
    "The best 5 software projects handpicked from all builds by Chirag Rane — Yana Sports, Mrs Naik Clothing, Dextor MediaTech, StockFlow, and GameZone Cafe POS — alongside his best campaign poster designs.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects & Posters | Chirag Rane",
    description:
      "Top 5 handpicked software projects and best campaign poster designs created by Chirag Rane.",
    url: absoluteUrl("/projects"),
    images: [{ url: absoluteUrl("/og-image.png"), width: 1200, height: 630 }],
  },
};

export default function ProjectsPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Featured Projects — Chirag Rane",
    url: absoluteUrl("/projects"),
    description: metadata.description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.subtitle,
        description: project.fullDescription,
        url: absoluteUrl(`/projects#${project.slug}`),
      })),
    },
  };

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
  ]);

  return (
    <div className="rise-in">
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumb} />

      {/* HERO SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs sm:text-sm font-black tracking-[0.12em] uppercase">
                {"// PROJECTS"}
              </span>
              <span className="h-[2px] w-28 sm:w-44 bg-[#111111]" />
            </div>

            <div className="flex flex-wrap items-start gap-3">
              <h1 className="text-[52px] sm:text-[72px] lg:text-[82px] font-black uppercase leading-[0.88] tracking-[-0.04em]">
                <span className="text-[#0d0d0d]">FEATURED</span>
                <br />
                <span className="text-[#dc1e26]">PROJECTS.</span>
              </h1>
              <div className="torn-red-badge -rotate-6 px-4 py-2.5 sm:mt-2">
                <p className="text-sm sm:text-base font-extrabold italic text-white leading-tight">
                  Real Projects.
                  <br />
                  Real Businesses.
                  <br />
                  Real Impact.
                </p>
              </div>
            </div>

            <p className="mt-4 text-[15px] sm:text-[17px] font-semibold text-[#1d1d1d] leading-snug max-w-[500px]">
              <span className="text-[#dc1e26] font-black mr-1.5">&gt;</span>
              My best 5 software projects handpicked from everything I&apos;ve
              built — plus a curated showcase of my favorite poster designs for
              brands and campaigns.
              <span className="inline-block w-2.5 h-[3px] bg-[#dc1e26] ml-1 align-baseline cursor-blink" />
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/9] overflow-hidden border-2 border-[#111111] shadow-[6px_6px_0_#111111] bg-[#eceae5]">
              <Image
                src="/graphics/projects/hero.png"
                alt="Climber standing on a mountain peak in front of a crimson sun representing real project milestones"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-center scale-[1.12]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FILTER + PROJECT CARDS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ProjectsShowcase />
      </section>

      {/* BOTTOM CTA */}
      <CtaBanner
        headlineLine1="MORE"
        headlineLine2="WORK."
        description="These are the best 5 software picks and top posters out of many more client websites, internal tools, and creative campaigns I've delivered."
        ctaLabel="START A PROJECT"
        ctaHref="/contact"
        compactHeadline
      />
    </div>
  );
}
