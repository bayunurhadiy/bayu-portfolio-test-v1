"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const { profile, socials } = PORTFOLIO_DATA;
  const linkedin = socials.find((s) => s.label === "LinkedIn");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback jika clipboard API tidak diizinkan
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 border border-[#E2DFD7] bg-[#F1EFEA] p-8 sm:p-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.16em] text-[#D95D39] uppercase">
              03 / Collaboration
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
              Mari bangun produk digital atau cerita visual bersama.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C5B57] sm:text-base">
              Terbuka untuk proyek pengembangan aplikasi web full-stack,
              eksplorasi analitik data, maupun penugasan fotografi editorial dan
              produksi video.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#141413] px-5 py-3 text-sm font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#D95D39]"
                >
                  <span>Terhubung di LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#141413] bg-[#FAF9F6] px-5 py-3 font-mono text-xs text-[#141413] transition-colors duration-200 hover:border-[#D95D39] hover:text-[#D95D39]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2A4D3E]" />
                    <span className="text-[#2A4D3E]">Email Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </div>

            <p className="font-mono text-xs text-[#82807A]">{profile.email}</p>
          </div>
        </div>

        {/* Minimalist Colophon */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#E2DFD7] pt-6 font-mono text-xs text-[#82807A] sm:flex-row sm:items-center">
          <div>
            <p>
              © {profile.copyrightYear} {profile.name} — {profile.role}
            </p>
            <p className="mt-1 text-[11px] text-[#82807A]">
              Built with Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Lucide
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5C5B57] transition-colors hover:text-[#D95D39]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
