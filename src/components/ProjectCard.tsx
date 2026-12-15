import {
  ArrowUpRight,
  Camera,
  Code2,
  Expand,
  Film,
  MapPin,
} from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import { withBasePath } from "@/lib/assetPath";
import { MiniDataChart } from "./MiniDataChart";

interface ProjectCardProps {
  project: PortfolioProject;
  colSpanClass: string;
  onOpenLightbox: (project: PortfolioProject) => void;
}

export function ProjectCard({
  project,
  colSpanClass,
  onOpenLightbox,
}: ProjectCardProps) {
  const leadFrame = project.gallery?.[0];

  return (
    <article
      className={`${colSpanClass} group flex flex-col justify-between border border-[#E2DFD7] bg-[#F1EFEA] p-6 transition-colors duration-300 hover:border-[#141413] sm:p-7`}
    >
      <div>
        {/* Card Header Meta */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DFD7] pb-3.5">
          <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-wider uppercase">
            <span className="font-medium text-[#D95D39]">{project.index}</span>
            <span className="text-[#82807A]">/</span>
            <span className="text-[#5C5B57]">{project.role}</span>
          </div>
          <span className="font-mono text-[11px] text-[#82807A]">
            {project.year}
          </span>
        </div>

        {/* Title & Summary */}
        <div className="mt-5">
          <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#141413]">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-[#5C5B57]">
            {project.subtitle}
          </p>
          <p className="mt-3.5 text-sm leading-relaxed text-[#5C5B57]">
            {project.description}
          </p>
        </div>

        {/* Data Science Interactive Chart */}
        {project.kind === "datascience" && project.chart && (
          <MiniDataChart chart={project.chart} />
        )}

        {/* Photography Preview + EXIF Strip */}
        {project.kind === "photography" && leadFrame && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenLightbox(project)}
              className="relative block w-full cursor-pointer overflow-hidden border border-[#E2DFD7] bg-[#141413] text-left"
              aria-label={`Buka galeri ${project.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(leadFrame.src)}
                alt={leadFrame.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#FAF9F6]/25 bg-[#141413]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#FAF9F6] uppercase">
                <Expand className="h-3 w-3 text-[#D95D39]" />
                <span>
                  Galeri ({project.gallery?.length ?? 1} Frame)
                </span>
              </span>
            </button>

            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border border-[#E2DFD7] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-[11px] sm:grid-cols-3">
              <div>
                <span className="text-[#82807A]">CAM </span>
                <span className="text-[#141413]">{leadFrame.exif.camera}</span>
              </div>
              <div>
                <span className="text-[#82807A]">OPTIC </span>
                <span className="text-[#141413]">
                  {leadFrame.exif.focalLength} · {leadFrame.exif.aperture}
                </span>
              </div>
              <div className="col-span-2 flex items-center gap-1 sm:col-span-1 sm:justify-end">
                <MapPin className="h-3 w-3 text-[#D95D39]" />
                <span className="text-[#141413]">{leadFrame.exif.location}</span>
              </div>
            </div>
          </div>
        )}

        {/* Videography 16:9 Cinema Frame + Production Roles */}
        {project.kind === "videography" && project.video && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenLightbox(project)}
              className="relative block w-full cursor-pointer overflow-hidden border border-[#E2DFD7] bg-[#141413] text-left"
              aria-label={`Buka breakdown showreel ${project.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(project.video.stillSrc)}
                alt={project.title}
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute top-3 left-3 border border-[#FAF9F6]/25 bg-[#141413]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#FAF9F6] uppercase">
                16:9 · {project.video.duration}
              </div>
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#FAF9F6]/25 bg-[#141413]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#FAF9F6] uppercase">
                <Film className="h-3 w-3 text-[#D95D39]" />
                <span>Inspect Grade &amp; Reel</span>
              </span>
            </button>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-[#E2DFD7] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-[11px]">
              <span className="text-[#5C5B57]">
                {project.video.roles.join(" · ")}
              </span>
              <span className="text-[#82807A]">{project.video.codec}</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer: Tags & Actions */}
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[#E2DFD7] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[#E2DFD7] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[11px] text-[#5C5B57]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#141413] underline decoration-[#C9C4B8] underline-offset-4 transition-colors hover:text-[#D95D39] hover:decoration-[#D95D39]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.links?.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#5C5B57] transition-colors hover:text-[#141413]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Repo</span>
            </a>
          )}
          {(project.kind === "photography" ||
            project.kind === "videography") && (
            <button
              type="button"
              onClick={() => onOpenLightbox(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[#141413] underline decoration-[#C9C4B8] underline-offset-4 transition-colors hover:text-[#D95D39] hover:decoration-[#D95D39]"
            >
              {project.kind === "photography" ? (
                <Camera className="h-3.5 w-3.5" />
              ) : (
                <Film className="h-3.5 w-3.5" />
              )}
              <span>
                {project.kind === "photography"
                  ? "Lihat EXIF & Galeri"
                  : "Lihat Breakdown"}
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
