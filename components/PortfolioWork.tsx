"use client";

import { useState } from "react";
import { PROJECTS, normalizeProjectScreenshots } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import GalleryLightbox from "@/components/GalleryLightbox";

export default function PortfolioWork() {
  const [lightboxState, setLightboxState] = useState<{
    projectId: string;
    initialIndex: number;
  } | null>(null);

  const activeLightboxProject = lightboxState
    ? (PROJECTS.find((p) => p.id === lightboxState.projectId) ?? null)
    : null;

  const activeLightboxScreenshots = activeLightboxProject
    ? normalizeProjectScreenshots(activeLightboxProject)
    : [];

  return (
    <section id="work" className="w-full py-12 lg:py-16">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 p-5 mb-10 bg-surface-lowest border border-white/10 rounded-sm">
        <div>
          <span className="font-mono text-[10px] font-bold text-primary-container uppercase tracking-[0.12em]">
            01. Selected Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface uppercase tracking-tight mt-1">
            Selected Projects
          </h2>
        </div>
        <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
          Websites &amp; Web Applications
        </span>
      </div>

      {/* Project Cards */}
      <div className="flex flex-col gap-10">
        {PROJECTS.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            screenshots={normalizeProjectScreenshots(project)}
            reverseLayout={idx % 2 === 1}
            onOpenLightbox={(projectId, startIndex) =>
              setLightboxState({ projectId, initialIndex: startIndex })
            }
          />
        ))}
      </div>

      {/* Lightbox Overlay */}
      <GalleryLightbox
        isOpen={Boolean(
          activeLightboxProject && activeLightboxScreenshots.length > 0,
        )}
        projectTitle={activeLightboxProject?.title ?? ""}
        projectIndex={activeLightboxProject?.index ?? ""}
        screenshots={activeLightboxScreenshots}
        initialIndex={lightboxState?.initialIndex ?? 0}
        onClose={() => setLightboxState(null)}
      />
    </section>
  );
}
