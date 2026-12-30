import Link from "next/link";

export default function CtaBanner({
  headlineLine1,
  headlineLine2,
  description,
  ctaLabel,
  ctaHref,
  compactHeadline = false,
}) {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
      <div className="border-t-2 border-[#1b1b1b] pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Torn Red Banner */}
        <div
          className={`torn-red-box px-6 sm:px-8 py-4 sm:py-5 shrink-0 ${
            compactHeadline ? "lg:max-w-[440px]" : "lg:max-w-[680px]"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black uppercase leading-[0.95] tracking-tight text-[#111111]">
            {headlineLine1}
            <br />
            {headlineLine2}
          </h2>
        </div>

        {/* Right Copy + CTA */}
        <div className="lg:border-l-2 lg:border-[#1b1b1b] lg:pl-7 flex-1 flex flex-col sm:flex-row lg:flex-col items-start justify-between gap-4">
          <p className="text-sm sm:text-[15px] font-semibold text-[#1a1a1a] leading-snug max-w-[340px]">
            {description}
          </p>
          <div className="flex items-center gap-2">
            <Link
              href={ctaHref}
              className="brutal-btn-red text-xs sm:text-sm whitespace-nowrap"
            >
              [ {ctaLabel} → ]
            </Link>
            {/* Red burst strokes matching designs */}
            <svg
              className="w-7 h-9 text-[#dc1e26] shrink-0 hidden sm:block"
              viewBox="0 0 28 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 10 18 3M4 18h20M3 26l16 7"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
