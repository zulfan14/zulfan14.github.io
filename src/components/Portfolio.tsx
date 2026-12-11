import { useState, useEffect } from "react";
import {
  MdExpandMore,
  MdArrowForward,
  MdZoomIn,
  MdClose,
} from "react-icons/md";
import { projects, type Project } from "../data/portfolio";

interface PortfolioProps {
  activeStack: string;
  onResetStack: () => void;
}

export default function Portfolio({
  activeStack,
  onResetStack,
}: PortfolioProps) {
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const filteredProjects = projects.filter(
    (project) => activeStack === "all" || project.stack.includes(activeStack)
  );

  useEffect(() => {
    if (!lightboxProject) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxProject(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject]);

  function toggleNote(id: string) {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="work" className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-label-md text-kicker uppercase">
          Selected Portfolio
        </h2>
        {activeStack !== "all" && (
          <span className="font-mono text-mono-sm text-emerald-brand">
            Showing {filteredProjects.length} matching
          </span>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="py-8 flex flex-col items-start gap-3 border-t border-divider">
          <p className="font-body text-body-md text-ink-muted">
            No public portfolio showcase is tagged with{" "}
            <span className="font-mono text-ink">{activeStack}</span> yet — case
            studies available upon request.
          </p>
          <button
            type="button"
            onClick={onResetStack}
            className="px-4 py-2 rounded-full bg-pill hover:bg-pill-hover text-ink font-body text-body-sm font-semibold transition-colors cursor-pointer"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {filteredProjects.map((project, index) => {
            const withTopBorder = index > 0 ? "pt-6 border-t border-divider" : "";

            if (project.featured) {
              const isExpanded = Boolean(openNotes[project.id]);
              return (
                <article
                  key={project.id}
                  className={`flex flex-col gap-4 ${withTopBorder}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxProject(project)}
                    aria-label={`Preview ${project.title} screenshot`}
                    className="group relative rounded-2xl overflow-hidden bg-surface block w-full text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full h-44 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-canvas/85 backdrop-blur-sm text-ink font-mono text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">
                      <MdZoomIn className="text-[16px] text-emerald-brand" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>

                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                      <h3 className="font-display text-headline-mobile md:text-headline-lg text-ink">
                        {project.title}
                      </h3>
                      <span className="font-mono text-mono-sm text-emerald-brand">
                        {project.shortCategory}
                      </span>
                    </div>

                    <p className="font-body text-body-sm md:text-body-md text-ink-muted text-pretty">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-pill text-ink-muted font-mono text-mono-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {project.architectureNotes && (
                        <button
                          type="button"
                          onClick={() => toggleNote(project.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 font-body text-body-sm font-bold text-ink hover:text-emerald-brand transition-colors cursor-pointer"
                        >
                          <span>Architecture notes</span>
                          <MdExpandMore
                            className={`text-[18px] transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>

                    {project.architectureNotes && isExpanded && (
                      <div className="pt-2 font-mono text-mono-sm text-ink-muted">
                        {project.architectureNotes}
                      </div>
                    )}
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                className={`flex flex-col gap-2 ${withTopBorder}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <h3 className="font-display text-title-md md:text-title-lg text-ink">
                    {project.title}
                  </h3>
                  <span className="font-mono text-mono-sm text-ink-muted">
                    {project.category}
                  </span>
                </div>

                <p className="font-body text-body-sm md:text-body-md text-ink-muted text-pretty">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="smooth-link inline-flex items-center gap-1 font-body text-body-sm font-bold text-ink hover:text-emerald-brand"
                    >
                      <span>Visit live site</span>
                      <MdArrowForward className="text-[16px]" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxProject(project)}
                    className="inline-flex items-center gap-1 font-body text-body-sm font-semibold text-ink-muted hover:text-emerald-brand transition-colors cursor-pointer"
                  >
                    <MdZoomIn className="text-[16px]" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxProject && (
        <div
          className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 cursor-pointer"
          onClick={() => setLightboxProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxProject.title} preview`}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col gap-3 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <div>
                <h3 className="font-display text-title-md sm:text-title-lg">
                  {lightboxProject.title}
                </h3>
                <span className="font-mono text-mono-sm text-emerald-brand">
                  {lightboxProject.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close preview"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <MdClose className="text-[22px]" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-surface ring-1 ring-white/10 shadow-2xl">
              <img
                src={lightboxProject.image}
                alt={`${lightboxProject.title} full preview`}
                className="w-full max-h-[80vh] object-contain bg-canvas"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
