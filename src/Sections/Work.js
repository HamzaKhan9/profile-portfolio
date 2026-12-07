import React from "react";
import { projectFilters, projects } from "src/Data";
import { Reveal } from "src/Hooks/Hooks";
import ProjectCover from "src/Components/ProjectCover/ProjectCover";
import ProjectModal from "src/Components/ProjectModal/ProjectModal";
import useAnalyticsEventTracker from "src/Hooks/useAnalyticsEventTracker";

const pad = (n) => String(n).padStart(2, "0");

const Work = () => {
  const [filter, setFilter] = React.useState("All");
  const [selected, setSelected] = React.useState(0);
  const [isOpen, setIsOpen] = React.useState(false);
  const trackEvent = useAnalyticsEventTracker("Projects");

  // Keep each project's original index so its cover tone stays stable across filters.
  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "All" || project.categories.includes(filter));
  const [featured, ...rest] = visible;

  const count = (f) =>
    f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length;

  const open = (index) => {
    setSelected(index);
    setIsOpen(true);
    trackEvent("Open project", projects[index].title);
  };

  return (
    <section id="work" className="section ruled">
      <div className="container">
        <Reveal className="work__head">
          <div>
            <span className="eyebrow">Portfolio</span>
            <h2 className="section-title">Selected Work</h2>
            <p className="section-lead">
              Products I've designed, built and shipped — procurement SaaS, gamified readiness
              tools, warehouse apps, mobile apps and Web3 dApps. Open any project for the details.
            </p>
          </div>
        </Reveal>

        <div className="filters" role="tablist" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={`filter ${filter === f ? "is-active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f} <span className="filter__count">{count(f)}</span>
            </button>
          ))}
        </div>

        {featured && (
          <Reveal className="featured" key={`featured-${filter}`}>
            <div>
              <span className="featured__note note">start with the big one ↓</span>
              <span className="featured__label">
                <i aria-hidden="true" /> Featured · {pad(1)} / {pad(visible.length)}
              </span>
              <h3 className="featured__title">{featured.project.title}</h3>
              <div className="featured__org">
                {featured.project.org} · {featured.project.categories.join(" / ")}
              </div>
              <p className="featured__summary">{featured.project.summary}</p>
              <div className="chip-list">
                {featured.project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="featured__actions">
                <button
                  type="button"
                  className="btn btn--accent btn--pixel"
                  onClick={() => open(featured.index)}
                >
                  View details ↗
                </button>
                {featured.project.link && (
                  <a
                    className="btn btn--pixel"
                    href={featured.project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live site ↗
                  </a>
                )}
              </div>
            </div>
            <ProjectCover project={featured.project} index={featured.index} />
          </Reveal>
        )}

        {rest.length > 0 && (
          <div className="more">
            <div className="more__head">
              <span>More builds</span>
              <span>{pad(rest.length)} more</span>
            </div>
            <div className="grid-2">
              {rest.map(({ project, index }, i) => (
                <Reveal key={`${filter}-${project.title}`} delay={(i % 2) * 90}>
                  <button
                    type="button"
                    className="card"
                    onClick={() => open(index)}
                    aria-label={`${project.title}: view details`}
                  >
                    <ProjectCover project={project} index={index} />
                    <div className="card__body">
                      <div className="card__top">
                        <div>
                          <div className="card__cat">{project.org}</div>
                          <div className="card__title">{project.title}</div>
                        </div>
                        <span className="card__arrow" aria-hidden="true">
                          ↗
                        </span>
                      </div>
                      <p className="card__summary">{project.summary}</p>
                      <div className="card__foot">
                        <div className="chip-list">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="chip chip--flat">
                              {tag}
                            </span>
                          ))}
                          {project.tags.length > 3 && (
                            <span className="chip chip--flat">+{project.tags.length - 3}</span>
                          )}
                        </div>
                        <span className="card__cta">Details</span>
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <p className="work__note">
          Most of this is client work, so live links and code aren't public. Happy to walk through
          any of it on a call.
        </p>
      </div>

      <ProjectModal
        project={isOpen ? projects[selected] : null}
        index={selected}
        onClose={() => setIsOpen(false)}
      />
    </section>
  );
};

export default Work;
