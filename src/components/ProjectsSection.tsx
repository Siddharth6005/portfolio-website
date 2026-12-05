import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI & Data', 'Systems & Cloud'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#2563EB]">03. Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-zinc-600">
              Production systems and engineering builds with live deployments, source repositories, and explicit stack architecture.
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAFAFA] transition-colors duration-150 hover:border-zinc-300"
              >
                {/* Media Container */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  aria-label={`Inspect architecture details for ${project.title}`}
                >
                  {!hasFailed ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-100 to-zinc-200 p-6">
                      <span className="font-mono text-xs text-zinc-500">
                        {project.index} · {project.category}
                      </span>
                      <span className="font-display text-2xl font-semibold text-zinc-900">
                        {project.title}
                      </span>
                    </div>
                  )}
                </button>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    {/* Quiet unboxed metadata line (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span className="font-mono tabular-nums">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-700">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {project.summary}
                    </p>

                    {/* Explicit Tech Stack Details as clean unboxed typographic line */}
                    <div className="mt-5 border-t border-zinc-200 pt-4">
                      <p className="text-xs font-medium text-zinc-500">Tech Stack</p>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-zinc-800">
                        {project.techStack.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Action Links (Live Link + Source + Case Study) */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors duration-150 hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:text-zinc-950 whitespace-nowrap shrink-0"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub Repo
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:text-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Architecture
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
