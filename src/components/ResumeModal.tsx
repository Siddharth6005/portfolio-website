import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadMarkdown = () => {
    const lines = [
      `# ${PROFILE.name}`,
      `${PROFILE.role} · ${PROFILE.location}`,
      `Email: ${PROFILE.email} | GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
      '',
      '## Summary',
      PROFILE.heroIntro,
      '',
      '## Experience',
      ...EXPERIENCE.flatMap((exp) => [
        `### ${exp.role} — ${exp.company} (${exp.period})`,
        ...exp.bullets.map((b) => `- ${b}`),
        '',
      ]),
      '## Education',
      ...EDUCATION.flatMap((edu) => [
        `### ${edu.degree} — ${edu.institution} (${edu.period})`,
        `${edu.grade}`,
        ...edu.highlights.map((h) => `- ${h}`),
        '',
      ]),
      '## Technical Skills',
      ...SKILL_GROUPS.map(
        (g) => `- **${g.category}**: ${g.items.map((i) => i.name).join(', ')}`
      ),
      '',
      '## Selected Projects',
      ...PROJECTS.map(
        (p) =>
          `- **${p.title}** (${p.techStack.join(', ')}): ${p.summary} | Live: ${p.liveUrl} | Repo: ${p.repoUrl}`
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Siddharth_Singh_Resume.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <h2 id="resume-modal-title" className="font-display text-lg font-semibold text-zinc-950">
            Curriculum Vitae
          </h2>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export .MD
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div id="resume-print-sheet" className="p-6 sm:p-10">
          <header className="border-b border-zinc-900 pb-5">
            <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-base font-medium text-zinc-700">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-zinc-600">
              <span>{PROFILE.email}</span>
              <span aria-hidden="true">/</span>
              <span>{PROFILE.githubUrl.replace('https://', '')}</span>
              <span aria-hidden="true">/</span>
              <span>{PROFILE.linkedinUrl.replace('https://', '')}</span>
            </div>
          </header>

          <section className="mt-6">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-500">SUMMARY</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-800">
              {PROFILE.heroIntro} {PROFILE.aboutDetail}
            </p>
          </section>

          <section className="mt-6">
            <h3 className="border-b border-zinc-200 pb-1.5 text-xs font-semibold tracking-wider text-zinc-500">
              EXPERIENCE
            </h3>
            <div className="mt-3 space-y-5">
              {EXPERIENCE.map((exp) => (
                <div key={exp.role}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="text-sm font-semibold text-zinc-950">
                      {exp.role} · <span className="font-medium text-zinc-700">{exp.company}</span>
                    </p>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">{exp.period}</span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-zinc-700">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h3 className="border-b border-zinc-200 pb-1.5 text-xs font-semibold tracking-wider text-zinc-500">
              EDUCATION &amp; CERTIFICATIONS
            </h3>
            <div className="mt-3 space-y-4">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="text-sm font-semibold text-zinc-950">
                      {edu.degree} · <span className="font-medium text-zinc-700">{edu.institution}</span>
                    </p>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">{edu.period}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[#2563EB]">{edu.grade}</p>
                </div>
              ))}
              <div className="pt-1 text-xs text-zinc-700">
                <span className="font-semibold text-zinc-900">Certifications: </span>
                {CERTIFICATIONS.map((c) => `${c.title} (${c.year})`).join(' · ')}
              </div>
            </div>
          </section>

          <section className="mt-6">
            <h3 className="border-b border-zinc-200 pb-1.5 text-xs font-semibold tracking-wider text-zinc-500">
              TECHNICAL SKILLS
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="text-xs leading-relaxed text-zinc-700">
                  <span className="font-semibold text-zinc-900">{group.category}: </span>
                  {group.items.map((item) => item.name).join(', ')}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h3 className="border-b border-zinc-200 pb-1.5 text-xs font-semibold tracking-wider text-zinc-500">
              SELECTED PROJECTS
            </h3>
            <div className="mt-3 space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.id} className="text-xs leading-relaxed text-zinc-700">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-zinc-950">
                      {project.title} — {project.subtitle}
                    </span>
                    <span className="font-mono text-[11px] text-[#2563EB]">{project.liveUrl}</span>
                  </div>
                  <p className="mt-0.5 text-zinc-600">
                    {project.summary} <span className="font-mono text-zinc-800">[{project.techStack.join(', ')}]</span>
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
