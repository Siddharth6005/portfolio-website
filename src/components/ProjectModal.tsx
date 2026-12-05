import { Code2, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="font-mono tabular-nums">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 aspect-[4/3]">
            {!imgFailed ? (
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-end bg-gradient-to-br from-zinc-100 to-zinc-200 p-6">
                <span className="font-display text-2xl font-semibold text-zinc-900">
                  {project.title}
                </span>
              </div>
            )}
          </div>

          <h2
            id="project-modal-title"
            className="mt-6 font-display text-3xl font-semibold tracking-tight text-zinc-950"
          >
            {project.title}
          </h2>
          <p className="mt-1 text-base font-medium text-zinc-700">{project.subtitle}</p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500">Overview</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">{project.summary}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500">System Architecture</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                {project.architectureNote}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-zinc-500">Measured Outcome</p>
              <p className="mt-1 font-mono text-sm font-medium text-zinc-950 tabular-nums">
                {project.impactMetric}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-zinc-500">Complete Tech Stack</p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-zinc-800">
                {project.techStack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-zinc-200 pt-6">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              Visit Live Deployment
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-50 whitespace-nowrap shrink-0"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              View GitHub Repository
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
