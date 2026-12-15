"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  X,
} from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import { withBasePath } from "@/lib/assetPath";

interface LightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function LightboxModal({ project, onClose }: LightboxModalProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [colorView, setColorView] = useState<"graded" | "log">("graded");
  const [activeChapter, setActiveChapter] = useState(0);

  const frames = project?.gallery ?? [];
  const hasGallery = frames.length > 0;
  const activeFrame = hasGallery ? frames[frameIndex] ?? frames[0] : null;

  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasGallery && e.key === "ArrowRight") {
        setFrameIndex((prev) => (prev + 1) % frames.length);
      }
      if (hasGallery && e.key === "ArrowLeft") {
        setFrameIndex((prev) => (prev - 1 + frames.length) % frames.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, hasGallery, frames.length, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/92 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#32312E] bg-[#FAF9F6] text-[#141413]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between border-b border-[#E2DFD7] px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#D95D39]">
              {project.index} / {project.year}
            </span>
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold sm:text-lg">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup lightbox"
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E2DFD7] bg-[#F1EFEA] px-2.5 py-1.5 font-mono text-xs text-[#141413] transition-colors hover:border-[#D95D39] hover:text-[#D95D39]"
          >
            <span>ESC</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Photography Lightbox Content */}
        {project.kind === "photography" && activeFrame && (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative bg-[#141413] lg:col-span-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(activeFrame.src)}
                alt={activeFrame.title}
                className="max-h-[64vh] w-full object-contain"
              />

              {frames.length > 1 && (
                <div className="flex items-center justify-between border-t border-[#2D2C29] bg-[#1A1A18] px-4 py-2.5 text-[#FAF9F6]">
                  <span className="font-mono text-xs text-[#C9C4B8]">
                    Frame {frameIndex + 1} / {frames.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setFrameIndex(
                          (prev) => (prev - 1 + frames.length) % frames.length
                        )
                      }
                      aria-label="Frame sebelumnya"
                      className="cursor-pointer border border-[#3A3935] p-1.5 transition-colors hover:border-[#D95D39]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFrameIndex((prev) => (prev + 1) % frames.length)
                      }
                      aria-label="Frame berikutnya"
                      className="cursor-pointer border border-[#3A3935] p-1.5 transition-colors hover:border-[#D95D39]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between border-t border-[#E2DFD7] bg-[#F1EFEA] p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-[#D95D39] uppercase">
                  EXIF Telemetry
                </p>
                <h4 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold">
                  {activeFrame.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5B57]">
                  {activeFrame.caption}
                </p>

                <dl className="mt-6 space-y-2.5 border-t border-[#E2DFD7] pt-4 font-mono text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#82807A]">BODY</dt>
                    <dd className="text-right text-[#141413]">
                      {activeFrame.exif.camera}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#82807A]">LENS</dt>
                    <dd className="text-right text-[#141413]">
                      {activeFrame.exif.lens}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#82807A]">FOCAL</dt>
                    <dd className="text-right text-[#141413]">
                      {activeFrame.exif.focalLength}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#82807A]">EXPOSURE</dt>
                    <dd className="text-right text-[#141413]">
                      {activeFrame.exif.aperture} · {activeFrame.exif.shutter} ·{" "}
                      {activeFrame.exif.iso}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#82807A]">LOCATION</dt>
                    <dd className="inline-flex items-center gap-1 text-right text-[#141413]">
                      <MapPin className="h-3 w-3 text-[#D95D39]" />
                      {activeFrame.exif.location}
                    </dd>
                  </div>
                </dl>
              </div>

              {frames.length > 1 && (
                <div className="mt-6 border-t border-[#E2DFD7] pt-4">
                  <p className="mb-2 font-mono text-[10px] tracking-wider text-[#82807A] uppercase">
                    Pilih Frame Seri
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {frames.map((frame, idx) => (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => setFrameIndex(idx)}
                        className={`cursor-pointer overflow-hidden border text-left transition-colors ${
                          idx === frameIndex
                            ? "border-[#D95D39]"
                            : "border-[#E2DFD7] opacity-70 hover:opacity-100"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={withBasePath(frame.src)}
                          alt={frame.title}
                          className="h-16 w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Videography & Color Grading Showreel Modal Content */}
        {project.kind === "videography" && project.video && (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="bg-[#141413] lg:col-span-8">
              <div className="relative aspect-video w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(project.video.stillSrc)}
                  alt={project.title}
                  className={`h-full w-full object-cover transition-all duration-300 ${
                    colorView === "log"
                      ? "contrast-75 saturate-50 brightness-105"
                      : "contrast-100 saturate-100"
                  }`}
                />
                <div className="absolute top-3 left-3 border border-[#FAF9F6]/25 bg-[#141413]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#FAF9F6] uppercase">
                  {colorView === "graded"
                    ? "Rec.709 Final Grade"
                    : "S-Log3 Raw Simulation"}
                </div>
                <div className="absolute right-3 bottom-3 border border-[#FAF9F6]/25 bg-[#141413]/80 px-2.5 py-1 font-mono text-[10px] text-[#FAF9F6]">
                  {project.video.chapters[activeChapter]?.timecode ?? "00:00"} /{" "}
                  {project.video.duration}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2D2C29] bg-[#1A1A18] px-5 py-3 text-[#FAF9F6]">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C9C4B8]">
                  <Film className="h-3.5 w-3.5 text-[#D95D39]" />
                  <span>{project.video.codec}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setColorView("log")}
                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] uppercase transition-colors ${
                      colorView === "log"
                        ? "border-[#D95D39] bg-[#D95D39] text-[#FAF9F6]"
                        : "border-[#3A3935] text-[#C9C4B8] hover:text-[#FAF9F6]"
                    }`}
                  >
                    Log Input
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorView("graded")}
                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] uppercase transition-colors ${
                      colorView === "graded"
                        ? "border-[#D95D39] bg-[#D95D39] text-[#FAF9F6]"
                        : "border-[#3A3935] text-[#C9C4B8] hover:text-[#FAF9F6]"
                    }`}
                  >
                    Final Grade
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#E2DFD7] bg-[#F1EFEA] p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-[#D95D39] uppercase">
                  Production Breakdown
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#5C5B57]">
                  {project.video.colorPipeline}
                </p>

                <div className="mt-5 border-t border-[#E2DFD7] pt-4">
                  <p className="mb-2 font-mono text-[10px] tracking-wider text-[#82807A] uppercase">
                    Peran Produksi
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#141413]">
                    {project.video.roles.map((role) => (
                      <li key={role} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 bg-[#D95D39]" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#E2DFD7] pt-4">
                  <p className="mb-2 font-mono text-[10px] tracking-wider text-[#82807A] uppercase">
                    Catatan Adegan (Timecode)
                  </p>
                  <div className="space-y-2">
                    {project.video.chapters.map((chapter, idx) => (
                      <button
                        key={chapter.timecode}
                        type="button"
                        onClick={() => setActiveChapter(idx)}
                        className={`w-full cursor-pointer border p-2.5 text-left transition-colors ${
                          idx === activeChapter
                            ? "border-[#141413] bg-[#FAF9F6]"
                            : "border-[#E2DFD7] bg-transparent hover:border-[#C9C4B8]"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="font-medium text-[#141413]">
                            {chapter.label}
                          </span>
                          <span className="text-[#D95D39]">
                            {chapter.timecode}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#5C5B57]">
                          {chapter.note}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={project.video.reelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#141413] px-4 py-2.5 font-mono text-xs tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#D95D39]"
              >
                <span>Buka Showreel Penuh</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
