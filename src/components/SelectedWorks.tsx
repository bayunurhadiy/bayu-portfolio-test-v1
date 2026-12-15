"use client";

import { useState } from "react";
import {
  PORTFOLIO_DATA,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/portfolio";
import { LightboxModal } from "./LightboxModal";
import { ProjectCard } from "./ProjectCard";

export type WorksFilter = "all" | ProjectCategory;

interface SelectedWorksProps {
  activeFilter: WorksFilter;
  onFilterChange: (filter: WorksFilter) => void;
}

const FILTERS: { id: WorksFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack-data", label: "Full-Stack & Data" },
  { id: "photo-video", label: "Foto & Videografi" },
];

export function SelectedWorks({
  activeFilter,
  onFilterChange,
}: SelectedWorksProps) {
  const [lightboxProject, setLightboxProject] =
    useState<PortfolioProject | null>(null);

  const { projects } = PORTFOLIO_DATA;

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  const getCount = (id: WorksFilter) =>
    id === "all"
      ? projects.length
      : projects.filter((p) => p.category === id).length;

  const getColSpan = (project: PortfolioProject, index: number) => {
    const isLastOddInFiltered =
      activeFilter !== "all" &&
      filteredProjects.length % 2 === 1 &&
      index === filteredProjects.length - 1;

    if (isLastOddInFiltered) {
      return "lg:col-span-12";
    }
    return project.gridSpan === "wide" ? "lg:col-span-7" : "lg:col-span-5";
  };

  return (
    <section id="works" className="border-b border-[#E2DFD7] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2DFD7] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#D95D39] uppercase">
              01 / Selected Works
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
              Karya Terpilih
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onFilterChange(filter.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-mono text-xs transition-colors duration-200 ${
                    isActive
                      ? "border-[#141413] bg-[#141413] text-[#FAF9F6]"
                      : "border-[#E2DFD7] bg-[#F1EFEA] text-[#5C5B57] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-[#D95D39]" : "text-[#82807A]"
                    }`}
                  >
                    ({getCount(filter.id)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              colSpanClass={getColSpan(project, index)}
              onOpenLightbox={setLightboxProject}
            />
          ))}
        </div>
      </div>

      {lightboxProject && (
        <LightboxModal
          key={lightboxProject.id}
          project={lightboxProject}
          onClose={() => setLightboxProject(null)}
        />
      )}
    </section>
  );
}
