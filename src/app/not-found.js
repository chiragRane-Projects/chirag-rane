import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="inline-block torn-red-box px-8 py-4 -rotate-2 mb-6">
        <span className="text-6xl sm:text-8xl font-black text-[#111111] tracking-tight">
          404
        </span>
      </div>
      <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
        Route Not Found.
      </h1>
      <p className="mt-3 text-sm sm:text-base font-medium text-[#2c2c2c] max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or moved. Let&apos;s
        head back to the main portfolio.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="brutal-btn-red text-sm">
          [ BACK HOME → ]
        </Link>
        <Link href="/projects" className="brutal-btn-outline text-sm">
          [ VIEW PROJECTS ↗ ]
        </Link>
      </div>
    </section>
  );
}
