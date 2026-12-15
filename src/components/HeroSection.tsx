"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectCategory } from "@/data/portfolio";

interface HeroSectionProps {
  onSelectWorksFilter: (filter: "all" | ProjectCategory) => void;
}

export function HeroSection({ onSelectWorksFilter }: HeroSectionProps) {
  const { profile, socials } = PORTFOLIO_DATA;

  const jumpToWorks = (filter: ProjectCategory) => {
    onSelectWorksFilter(filter);
    const el = document.getElementById("works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="studio-grid-bg border-b border-[#E2DFD7]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24 lg:py-28">
        {/* Top Meta Bar */}
        <div className="animate-editorial-in mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DFD7] pb-5">
          <div className="inline-flex items-center gap-2.5 border border-[#E2DFD7] bg-[#F1EFEA] px-3.5 py-1.5">
            <span
              className="h-2 w-2 rounded-full bg-[#2A4D3E]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] tracking-wide text-[#141413] uppercase">
              {profile.availability.label}
            </span>
          </div>

          <div className="font-mono text-xs tracking-wider text-[#5C5B57] uppercase">
            {profile.location}
          </div>
        </div>

        {/* Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="animate-editorial-in lg:col-span-8">
            <p className="mb-4 font-mono text-xs tracking-[0.16em] text-[#D95D39] uppercase">
              00 / {profile.role}
            </p>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#141413] sm:text-5xl lg:text-[3.5rem]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C5B57] sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => jumpToWorks("fullstack-data")}
                className="group inline-flex cursor-pointer items-center gap-2.5 bg-[#141413] px-5 py-3 text-sm font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#D95D39]"
              >
                <span>Karya Full-Stack &amp; Data</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => jumpToWorks("photo-video")}
                className="group inline-flex cursor-pointer items-center gap-2.5 border border-[#141413] bg-[#FAF9F6] px-5 py-3 text-sm font-medium text-[#141413] transition-colors duration-200 hover:border-[#D95D39] hover:text-[#D95D39]"
              >
                <span>Karya Foto &amp; Videografi</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right Studio Index Card */}
          <aside className="animate-editorial-in lg:col-span-4 lg:flex lg:flex-col lg:justify-between">
            <div className="border border-[#E2DFD7] bg-[#F1EFEA] p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#E2DFD7] pb-3">
                <span className="font-mono text-[11px] tracking-widest text-[#5C5B57] uppercase">
                  Studio Dossier
                </span>
                <span className="font-mono text-[11px] text-[#82807A]">
                  ED. 2026
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#5C5B57]">
                {profile.introNote}
              </p>

              <dl className="mt-6 space-y-3 border-t border-[#E2DFD7] pt-4">
                {profile.stats.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 text-xs"
                  >
                    <dt className="font-mono text-[#82807A] uppercase">
                      {item.label}
                    </dt>
                    <dd className="text-right font-medium text-[#141413]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-[#E2DFD7] pt-4">
                <p className="mb-2.5 font-mono text-[11px] tracking-wider text-[#82807A] uppercase">
                  Tautan Profil
                </p>
                <div className="flex flex-wrap gap-2">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-[#E2DFD7] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] text-[#141413] transition-colors hover:border-[#D95D39] hover:text-[#D95D39]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
