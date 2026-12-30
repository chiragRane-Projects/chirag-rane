import Image from "next/image";

export default function ProjectMockup({ src, alt, priority = false }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[6px] bg-[#141416] border-[2.5px] border-[#111111] shadow-[4px_4px_0_rgba(0,0,0,0.18)]">
      {/* Sleek dark browser chrome top bar */}
      <div className="flex items-center gap-1 px-2 py-1 bg-[#1e1e22] border-b border-white/10">
        <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
      </div>
      {/* Real Screenshot */}
      <div className="relative w-full aspect-[1901/903] bg-[#0e0e10] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 340px"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
