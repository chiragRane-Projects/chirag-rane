"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, POSTERS, PROJECT_FILTERS } from "@/data/portfolio";
import ProjectMockup from "@/components/ProjectMockup";
import { FeatureIcon, SmallTechChipIcon } from "@/components/Icons";

export default function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPoster, setSelectedPoster] = useState(null);

  const isModalOpen = Boolean(selectedProject || selectedPoster);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setSelectedPoster(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  const showSoftware = activeFilter === "all" || activeFilter === "software";
  const showPosters = activeFilter === "all" || activeFilter === "posters";

  return (
    <>
      {/* 3 Filters: All Projects, Software, Posters */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-7"
      >
        {PROJECT_FILTERS.map((filter) => {
          const active = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(filter.id)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.05em] border-2 transition-all cursor-pointer ${
                active
                  ? "bg-[#dc1e26] text-white border-[#111111] shadow-[3px_3px_0_#111111]"
                  : "bg-[#f4f2ee]/90 text-[#111111] border-[#111111] hover:bg-[#111111] hover:text-white"
              }`}
            >
              <FeatureIcon name={filter.icon} className="w-4 h-4" />
              <span>
                {filter.label} ({filter.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* SOFTWARE PROJECTS (Best 5 Selected) */}
      {showSoftware && (
        <div className="space-y-4">
          {activeFilter === "all" && (
            <div className="flex items-center gap-3 pb-1">
              <h2 className="section-bar text-sm sm:text-base">
                {"// BEST 5 SOFTWARE PROJECTS"}
              </h2>
              <span className="h-[2px] flex-1 bg-[#111111]/25" />
            </div>
          )}

          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              id={project.slug}
              className="zine-card group bg-[#f3f1ed]/90 border-2 border-[#1b1b1b] grid grid-cols-1 md:grid-cols-[290px_1fr_140px] lg:grid-cols-[340px_1fr_155px] overflow-hidden"
            >
              {/* Real Screenshot Mockup */}
              <div className="p-3 sm:p-4 bg-[#e7e4de] border-b-2 md:border-b-0 md:border-r-2 border-[#1b1b1b] flex items-center justify-center">
                <ProjectMockup
                  src={project.image}
                  alt={project.imageAlt}
                  priority={idx < 2}
                />
              </div>

              {/* Details */}
              <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight uppercase leading-none">
                      <span className="text-[#dc1e26]">{project.number} /</span>{" "}
                      <span>{project.title}</span>
                    </h3>
                    <span className="border border-[#1b1b1b] bg-white/75 px-2.5 py-0.5 text-[11px] font-extrabold tracking-[0.06em] uppercase">
                      {project.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#222222] leading-relaxed font-medium">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 bg-[#e6e3dd] border border-[#1b1b1b]/40 px-2.5 py-1 text-xs font-bold"
                    >
                      <SmallTechChipIcon name={t} />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Column */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group/btn border-t-2 md:border-t-0 md:border-l-2 border-[#1b1b1b] p-4 flex md:flex-col items-center justify-center gap-2 bg-[#f5f3ef] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <FeatureIcon
                  name="external"
                  className="w-6 h-6 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                />
                <span className="text-xs font-black tracking-[0.08em] uppercase border-b-[3px] border-[#dc1e26] pb-0.5">
                  VIEW PROJECT
                </span>
              </button>
            </article>
          ))}
        </div>
      )}

      {/* POSTER DESIGN SHOWCASE */}
      {showPosters && (
        <div className={showSoftware ? "mt-12" : ""}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center">
              <h2 className="section-bar text-base sm:text-xl">
                {"// BEST POSTER DESIGNS"}
              </h2>
              <div className="hidden sm:block h-[34px] w-28 bg-[#111111] diagonal-hatch -ml-2" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#2b2b2b]">
              Selected campaign creatives &amp; brand posters — click any poster to view full size.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {POSTERS.map((poster) => (
              <article
                key={poster.id}
                className="zine-card group bg-[#f4f2ee] border-2 border-[#111111] flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPoster(poster)}
                  className="relative w-full aspect-[3/4] overflow-hidden bg-[#111111] border-b-2 border-[#111111] cursor-zoom-in text-left"
                >
                  <Image
                    src={poster.image}
                    alt={poster.alt}
                    fill
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 360px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-[#dc1e26] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 border border-[#111111]">
                    {poster.number} • {poster.categoryLabel}
                  </span>
                </button>
                <div className="p-4 flex flex-col justify-between flex-1 gap-2">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#dc1e26]">
                      {poster.client}
                    </div>
                    <h3 className="text-lg font-black leading-tight mt-0.5">
                      {poster.title}
                    </h3>
                    <p className="text-xs font-medium text-[#2c2c2c] mt-1.5 leading-snug">
                      {poster.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPoster(poster)}
                    className="mt-2 self-start text-xs font-black uppercase tracking-wider border-b-2 border-[#dc1e26] pb-0.5 hover:text-[#dc1e26] cursor-pointer"
                  >
                    VIEW FULL POSTER ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SOFTWARE CASE STUDY MODAL (Portaled to document.body) */}
      {selectedProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-[2px]"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="w-full max-w-5xl bg-[#eceae5] border-[3px] border-[#111111] shadow-[8px_8px_0_#dc1e26] max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="zine-dark-bar sticky top-0 z-10 text-white px-4 sm:px-5 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 font-black uppercase tracking-wide text-sm sm:text-base min-w-0">
                  <span className="text-[#dc1e26] shrink-0">
                    [{selectedProject.number}]
                  </span>
                  <h3 id="project-modal-title" className="truncate">
                    {selectedProject.subtitle}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="w-8 h-8 border border-white/30 hover:bg-[#dc1e26] hover:border-[#dc1e26] flex items-center justify-center font-bold shrink-0 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left: Screenshot + Badges + Tech */}
                <div className="lg:col-span-6 space-y-3">
                  <ProjectMockup
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                  />

                  <div className="flex flex-wrap gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                    <span className="bg-[#dc1e26] text-white px-2.5 py-1">
                      {selectedProject.categoryLabel}
                    </span>
                    <span className="bg-[#111111] text-white px-2.5 py-1">
                      {selectedProject.status}
                    </span>
                    <span className="border border-[#111111] bg-white px-2.5 py-1">
                      {selectedProject.year}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1.5 bg-white border border-[#111111] px-2.5 py-1 text-xs font-extrabold"
                      >
                        <SmallTechChipIcon name={t} />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Story + Highlights + Role + CTA */}
                <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                  <p className="text-sm sm:text-[15px] leading-relaxed font-medium text-[#1b1b1b]">
                    {selectedProject.fullDescription}
                  </p>

                  <div className="border-y-2 border-[#111111] py-3.5">
                    <div className="text-xs font-black uppercase tracking-[0.08em] text-[#dc1e26] mb-2">
                      {"// KEY HIGHLIGHTS"}
                    </div>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-sm font-semibold text-[#111111]"
                        >
                          <span className="text-[#dc1e26] font-black mt-0.5">
                            ▸
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#444]">
                        Role
                      </div>
                      <div className="text-sm font-black">
                        {selectedProject.role}
                      </div>
                    </div>
                    <Link
                      href="/contact"
                      onClick={() => setSelectedProject(null)}
                      className="brutal-btn-red text-xs sm:text-sm"
                    >
                      [ BUILD SOMETHING SIMILAR → ]
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* POSTER LIGHTBOX MODAL (Portaled to document.body) */}
      {selectedPoster &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="poster-modal-title"
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-[2px]"
            onClick={() => setSelectedPoster(null)}
          >
            <div
              className="w-full max-w-lg bg-[#eceae5] border-[3px] border-[#111111] shadow-[8px_8px_0_#dc1e26] max-h-[92vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="zine-dark-bar text-white px-4 py-2.5 flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <span className="text-[#dc1e26] font-black text-xs mr-2">
                    [{selectedPoster.number}]
                  </span>
                  <h3
                    id="poster-modal-title"
                    className="inline font-black uppercase text-sm sm:text-base"
                  >
                    {selectedPoster.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close poster preview"
                  onClick={() => setSelectedPoster(null)}
                  className="w-8 h-8 border border-white/30 hover:bg-[#dc1e26] hover:border-[#dc1e26] flex items-center justify-center font-bold shrink-0 cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="p-3.5 space-y-2.5 overflow-y-auto">
                <div className="relative w-full h-[64vh] max-h-[560px] bg-[#111111] border-2 border-[#111111]">
                  <Image
                    src={selectedPoster.image}
                    alt={selectedPoster.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, 480px"
                    className="object-contain"
                  />
                </div>
                <p className="text-xs font-bold text-[#222] leading-snug">
                  <span className="text-[#dc1e26] uppercase mr-1.5">
                    {selectedPoster.client}
                  </span>
                  — {selectedPoster.description}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
