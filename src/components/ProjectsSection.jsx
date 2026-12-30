import { useEffect, useState } from 'react';
import { projects } from '../data/portfolioData';

function ProjectGallery({ project, onOpenLightbox }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = project.screenshots[activeIdx];

  return (
    <div className="project-gallery">
      <div className="gallery-toolbar">
        <div className="gallery-tabs" role="tablist" aria-label={`${project.title} screens`}>
          {project.screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`gallery-tab ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {shot.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="gallery-expand-btn"
          onClick={() => onOpenLightbox({ ...current, projectTitle: project.title })}
          aria-label={`Expand ${project.title} screenshot`}
        >
          Expand ↗
        </button>
      </div>

      <div
        className="gallery-stage"
        onClick={() => onOpenLightbox({ ...current, projectTitle: project.title })}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenLightbox({ ...current, projectTitle: project.title });
          }
        }}
        aria-label={`View ${current.label} for ${project.title} in full size`}
      >
        <img src={current.src} alt={current.alt} loading="lazy" />
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id="works" className="section-frame">
      <div className="container">
        <div className="section-kicker">
          <span>
            <span className="roman">II.</span> Selected Works
          </span>
          <span>Live Web Systems &amp; Personal Archives</span>
        </div>

        <div className="works-header reveal">
          <div>
            <h2 className="section-heading">
              Built where <em>clarity</em> was missing
            </h2>
          </div>
          <p className="section-lead">
            Each project began as a concrete friction: student results stranded in messages,
            twenty centuries of church history scattered across books, or daily habits logged
            without knowing what drives what.
          </p>
        </div>

        <div className="works-list">
          {projects.map((project) => (
            <article className="work-card reveal" key={project.id}>
              <div>
                <div className="work-meta-row">
                  <span className="work-index">No. {project.index}</span>
                  <span>·</span>
                  <span>{project.kind}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="work-title">{project.title}</h3>
                <p className="work-summary">{project.summary}</p>

                <div className="work-anatomy">
                  <div>
                    <span className="anatomy-label">The Friction</span>
                    <p className="anatomy-text">{project.friction}</p>
                  </div>
                  <div>
                    <span className="anatomy-label">The Mechanism</span>
                    <p className="anatomy-text">{project.mechanism}</p>
                  </div>
                </div>

                <div className="work-footer">
                  <div className="work-meta-row" style={{ marginBottom: 0 }}>
                    {project.stack.map((tech) => (
                      <span className="work-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="work-url"
                  >
                    {project.urlLabel} ↗
                  </a>
                </div>
              </div>

              <ProjectGallery project={project} onOpenLightbox={setLightbox} />
            </article>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.projectTitle} screenshot`}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span>
                {lightbox.projectTitle} · {lightbox.label}
              </span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightbox(null)}
              >
                Close
              </button>
            </div>
            <img src={lightbox.src} alt={lightbox.alt} />
          </div>
        </div>
      )}
    </section>
  );
}
