import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#FAF9F6]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a
          href="#"
          className="group flex items-baseline gap-3 text-[#141413] transition-colors"
        >
          <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight">
            {profile.monogram}
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">
            {profile.name}
          </span>
          <span className="hidden font-mono text-[11px] tracking-wider text-[#82807A] uppercase md:inline">
            / {profile.role}
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="flex items-center gap-6 sm:gap-8">
          <a
            href="#works"
            className="font-mono text-xs tracking-wider text-[#5C5B57] uppercase transition-colors hover:text-[#D95D39]"
          >
            Works
          </a>
          <a
            href="#skills"
            className="font-mono text-xs tracking-wider text-[#5C5B57] uppercase transition-colors hover:text-[#D95D39]"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="border border-[#141413] px-3 py-1.5 font-mono text-xs tracking-wider text-[#141413] uppercase transition-colors hover:border-[#D95D39] hover:bg-[#D95D39] hover:text-[#FAF9F6]"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
