import { PORTFOLIO_DATA } from "@/data/portfolio";

export function SkillMatrix() {
  const { skillPillars, projectEcosystem } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="border-b border-[#E2DFD7] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#D95D39] uppercase">
            02 / Hybrid Skill Matrix
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
            Dua Pilar, Satu Pola Pikir
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C5B57]">
            Disiplin rekayasa dan kepekaan visual saling melengkapi—struktur
            data menjaga narasi tetap akurat, sementara mata editorial menjaga
            produk tetap manusiawi.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {skillPillars.map((pillar) => (
            <div
              key={pillar.index}
              className="flex flex-col justify-between border border-[#E2DFD7] bg-[#F1EFEA] p-6 sm:p-8"
            >
              <div>
                <div className="border-b border-[#E2DFD7] pb-5">
                  <span className="font-mono text-[11px] tracking-widest text-[#D95D39] uppercase">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#141413]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#5C5B57]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5B57]">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="divide-y divide-[#E2DFD7]">
                  {pillar.items.map((item) => (
                    <li
                      key={item.name}
                      className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                    >
                      <div className="sm:col-span-5">
                        <span className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#141413]">
                          {item.name}
                        </span>
                        <p className="font-mono text-[11px] text-[#D95D39]">
                          {item.focus}
                        </p>
                      </div>
                      <p className="text-xs leading-relaxed text-[#5C5B57] sm:col-span-7">
                        {item.context}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 border-t border-[#E2DFD7] pt-4">
                <p className="mb-2 font-mono text-[10px] tracking-wider text-[#82807A] uppercase">
                  Ekosistem Pendukung
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {pillar.ecosystemTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#E2DFD7] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[11px] text-[#5C5B57]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio Project Architecture & Ecosystem */}
        <div className="mt-8 border border-[#E2DFD7] bg-[#F1EFEA] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DFD7] pb-5 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-widest text-[#D95D39] uppercase">
                {projectEcosystem.index}
              </span>
              <h3 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold tracking-tight text-[#141413] sm:text-2xl">
                {projectEcosystem.title}
              </h3>
            </div>
            <p className="max-w-xl text-xs leading-relaxed text-[#5C5B57] sm:text-sm">
              {projectEcosystem.summary}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {projectEcosystem.groups.map((group) => (
              <div
                key={group.category}
                className="border border-[#E2DFD7] bg-[#FAF9F6] p-5"
              >
                <p className="border-b border-[#E2DFD7] pb-2.5 font-mono text-[11px] tracking-wider text-[#141413] uppercase">
                  {group.category}
                </p>
                <dl className="mt-4 space-y-3.5">
                  {group.items.map((tech) => (
                    <div key={tech.name}>
                      <dt className="flex items-baseline justify-between gap-2">
                        <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#141413]">
                          {tech.name}
                        </span>
                        <span className="font-mono text-[10px] text-[#D95D39]">
                          {tech.versionOrScope}
                        </span>
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#5C5B57]">
                        {tech.role}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
