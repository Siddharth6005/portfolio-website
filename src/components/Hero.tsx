import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="border-b border-zinc-200 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:px-8 lg:py-24">
        {/* 2-Column Split-Screen Hero with equal vertical stretch */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-zinc-600">
                {PROFILE.role} <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span> {PROFILE.location}
              </p>

              <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg">
                {PROFILE.heroIntro}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
                {PROFILE.aboutDetail}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Resume &amp; CV
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:text-[#2563EB] whitespace-nowrap shrink-0"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
              {!imgFailed ? (
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col justify-between bg-gradient-to-br from-zinc-100 to-zinc-200 p-8">
                  <span className="font-mono text-xs text-zinc-500">PORTRAIT</span>
                  <div>
                    <p className="font-display text-2xl font-semibold text-zinc-900">{PROFILE.name}</p>
                    <p className="mt-1 text-sm text-zinc-600">{PROFILE.role}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip below hero split */}
        <div className="mt-14 grid grid-cols-2 border-t border-zinc-200 pt-8 sm:grid-cols-4 sm:divide-x sm:divide-zinc-200">
          {PROFILE.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-2 ${idx > 0 ? 'sm:pl-8' : ''} ${idx % 2 === 1 ? 'pl-4 sm:pl-8' : ''}`}
            >
              <p className="font-mono text-2xl font-medium tracking-tight text-zinc-950 tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-zinc-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle architectural marquee ribbon */}
      <div className="overflow-hidden border-t border-zinc-200 bg-white py-3" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium tracking-wide text-zinc-500">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 whitespace-nowrap">
              <span>Full-Stack Web Architecture</span>
              <span>·</span>
              <span>Applied AI &amp; Retrieval Systems</span>
              <span>·</span>
              <span>TypeScript &amp; React 19</span>
              <span>·</span>
              <span>Distributed PostgreSQL &amp; Edge Cloud</span>
              <span>·</span>
              <span>Production UI Engineering</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
