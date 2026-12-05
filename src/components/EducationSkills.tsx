import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from '../data/portfolioData';

export function EducationSkills() {
  return (
    <>
      {/* Education & Credentials Section */}
      <section id="education" className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#2563EB]">01. Academic Background</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Education &amp; Credentials
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Formal training in computer science fundamentals, algorithms, and distributed software architecture.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {EDUCATION.map((item) => (
                  <article key={item.degree} className="py-7 first:pt-6 last:pb-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3 className="font-display text-xl font-semibold text-zinc-950">
                        {item.degree}
                      </h3>
                      <span className="font-mono text-sm text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-700">
                      <span className="font-medium text-zinc-900">{item.institution}</span>
                      <span aria-hidden="true" className="text-zinc-400">·</span>
                      <span>{item.location}</span>
                      <span aria-hidden="true" className="text-zinc-400">·</span>
                      <span className="font-mono font-medium text-[#2563EB] tabular-nums">{item.grade}</span>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Certifications Sub-grid */}
              <div className="mt-10">
                <h3 className="text-sm font-semibold text-zinc-900">Certifications &amp; Distinctions</h3>
                <div className="mt-4 divide-y divide-zinc-200 border-t border-zinc-200">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-medium text-zinc-900">{cert.title}</p>
                        <p className="text-xs text-zinc-500">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                        {cert.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section id="skills" className="border-b border-zinc-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#2563EB]">02. Capabilities</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Technical Skills
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600">
              Core languages, frameworks, and infrastructure tools used across production deployments.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.index}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-zinc-100 pb-4">
                    <h3 className="font-display text-lg font-semibold text-zinc-950">
                      {group.index}. {group.category}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-6 divide-y divide-zinc-100 border-t border-zinc-100">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="font-medium text-zinc-900">{skill.name}</span>
                      <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                        {skill.depth}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
