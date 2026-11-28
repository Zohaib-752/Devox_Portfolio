'use client';

import {
  ArrowRight,
  Code2,
  ExternalLink,
  Images,
  Laptop,
  Monitor,
  Receipt,
  School,
  ShoppingBag,
} from 'lucide-react';
import type { Project, ProjectIconKey, ProjectScreenshot } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  screenshots: ProjectScreenshot[];
  reverseLayout?: boolean;
  onOpenLightbox: (projectId: string, startIndex: number) => void;
}

function ProjectIcon({ iconKey }: { iconKey: ProjectIconKey }) {
  switch (iconKey) {
    case 'school':
      return <School className="w-6 h-6 text-primary-container" />;
    case 'shopping-bag':
      return <ShoppingBag className="w-6 h-6 text-primary-container" />;
    case 'receipt':
      return <Receipt className="w-6 h-6 text-primary-container" />;
    case 'monitor':
      return <Monitor className="w-6 h-6 text-primary-container" />;
    case 'laptop':
      return <Laptop className="w-6 h-6 text-primary-container" />;
  }
}

export default function ProjectCard({
  project,
  screenshots,
  reverseLayout = false,
  onOpenLightbox,
}: ProjectCardProps) {
  const coverScreenshot = screenshots[0];
  const hasScreenshots = screenshots.length > 0;

  return (
    <article className="bg-surface-low overflow-hidden group border border-white/10 hover:border-primary-container/40 transition-colors rounded-sm">
      {/* Card Top Metadata Header */}
      <div className="px-5 py-4 bg-surface-card flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
        <div className="flex items-center gap-3.5">
          <span className="font-mono text-sm font-bold text-primary-container tabular-nums">
            {project.index}
          </span>
          <h3 className="font-display text-xl font-semibold text-on-surface uppercase tracking-tight">
            {project.title}
          </h3>
        </div>

        <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
          {project.category}
        </span>
      </div>

      {/* 12-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Screenshot Gallery Showcase Column */}
        <div
          className={`lg:col-span-7 relative bg-surface-lowest flex items-center justify-center p-4 sm:p-5 border-b lg:border-b-0 border-white/10 ${
            reverseLayout
              ? 'lg:order-2 lg:border-l'
              : 'lg:order-1 lg:border-r'
          }`}
        >
          {hasScreenshots && coverScreenshot ? (
            <button
              type="button"
              onClick={() => onOpenLightbox(project.id, 0)}
              aria-label={`Open ${project.title} screenshot gallery (${screenshots.length} images)`}
              className="group/gallery relative w-full aspect-[16/10] bg-[#141513] rounded-sm border border-white/10 hover:border-primary-container/60 overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
            >
              {/* Cover Screenshot with subtle zoom on hover */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverScreenshot.src}
                alt={coverScreenshot.alt}
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/gallery:scale-[1.035]"
              />

              {/* Measured Gradient Scrim for Contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25 pointer-events-none transition-opacity duration-300 group-hover/gallery:opacity-90"
              />

              {/* Subtle Top Caption */}
              {coverScreenshot.caption && (
                <div className="absolute top-3 left-3 max-w-[70%] px-2.5 py-1 bg-[#131412]/85 backdrop-blur-sm border border-white/15 rounded-sm">
                  <span className="font-mono text-[10px] text-on-surface uppercase tracking-wider truncate block">
                    {coverScreenshot.caption}
                  </span>
                </div>
              )}

              {/* Small "View Gallery" Indicator */}
              <div className="absolute bottom-3 right-3 inline-flex items-center gap-2 px-3 py-1.5 bg-[#131412]/90 group-hover/gallery:bg-primary-container text-on-surface group-hover/gallery:text-on-primary border border-white/15 group-hover/gallery:border-primary-container rounded-sm transition-colors">
                <Images className="w-3.5 h-3.5 text-primary-container group-hover/gallery:text-on-primary transition-colors" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider whitespace-nowrap">
                  View Gallery
                </span>
                <span className="font-mono text-[11px] opacity-80 tabular-nums">
                  ({screenshots.length})
                </span>
              </div>
            </button>
          ) : (
            /* Static Architectural Frame when no screenshots are configured in data/projects.ts yet */
            <div className="relative w-full aspect-[16/10] bg-[#161715] rounded-sm border border-white/10 overflow-hidden flex flex-col items-center justify-center p-6 text-center blueprint-pattern">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none"
              />

              <div className="relative z-10 flex flex-col items-center max-w-sm">
                <div className="w-12 h-12 rounded-sm bg-surface-card flex items-center justify-center mb-3 border border-white/15">
                  <ProjectIcon iconKey={project.icon} />
                </div>
                <span className="font-display text-lg font-medium text-on-surface uppercase tracking-tight">
                  {project.title} Gallery
                </span>
                <p className="font-sans text-xs text-on-surface-variant mt-2 leading-relaxed">
                  Add screenshot files in{' '}
                  <code className="font-mono text-[11px] text-primary-container">
                    public/images/{project.slug}/
                  </code>{' '}
                  and list their paths in{' '}
                  <code className="font-mono text-[11px] text-primary-container">
                    data/projects.ts
                  </code>
                  .
                </p>
              </div>

              <div className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#131412]/90 text-on-surface-variant border border-white/15 rounded-sm">
                <Images className="w-3.5 h-3.5" />
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider whitespace-nowrap">
                  View Gallery (0)
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Project Details & Tech Stack Column */}
        <div
          className={`lg:col-span-5 p-6 lg:p-7 flex flex-col justify-between bg-surface-low ${
            reverseLayout ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] font-bold text-outline uppercase tracking-[0.12em]">
              {project.architectureTitle}
            </span>

            <p className="font-sans text-[15px] leading-relaxed text-secondary">
              {project.description}
            </p>

            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
                Key Capabilities
              </span>
              <ul className="font-mono text-[11px] leading-relaxed text-on-surface space-y-1">
                {project.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2">
                    <span className="text-primary-container shrink-0" aria-hidden="true">
                      ·
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 mt-6 flex flex-col gap-4 border-t border-white/5">
            {/* Technology Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-surface-card text-on-surface-variant font-mono text-[10px] font-bold uppercase tracking-[0.08em] border border-white/10 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-4">
                {hasScreenshots && (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(project.id, 0)}
                    className="font-mono text-[11px] text-primary-container hover:text-primary uppercase flex items-center gap-1.5 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    <Images className="w-3.5 h-3.5" />
                    <span>View Gallery ({screenshots.length})</span>
                  </button>
                )}

                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-on-surface-variant hover:text-primary uppercase flex items-center gap-1 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    <span>{project.liveLabel ?? 'Live Site'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {project.repoUrl && project.repoUrl !== '#' && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-on-surface-variant hover:text-on-surface uppercase flex items-center gap-1 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    <span>{project.repoLabel ?? 'GitHub'}</span>
                    {project.repoLabel === 'Case Details' ? (
                      <ArrowRight className="w-3 h-3" />
                    ) : (
                      <Code2 className="w-3 h-3" />
                    )}
                  </a>
                )}
              </div>

              <span className="font-mono text-xs text-on-surface-variant">
                {project.roleLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
