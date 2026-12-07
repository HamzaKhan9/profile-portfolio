import React from "react";
import CVLink from "src/Assets/Hamza_Resume.pdf";
import { education, experience, profile } from "src/Data";
import { Reveal } from "src/Hooks/Hooks";

const pad = (n) => String(n).padStart(2, "0");

// Rayon Studios lists products (title + bullets); Dechains lists bullets.
// Both render as a grid of numbered cards under the role.
const cardsFor = (job) =>
  job.projects
    ? job.projects.map((p) => ({ title: p.title, bullets: p.bullets }))
    : job.bullets.map((b) => ({ text: b }));

const Experience = () => (
  <section id="experience" className="section dark experience xp">
    <span className="edge edge--top" aria-hidden="true" />
    <div className="container">
      <Reveal className="xp__head">
        <div>
          <span className="eyebrow">Work history</span>
          <h2 className="xp__title">Experience</h2>
        </div>
        <span className="note">where the hours went</span>
      </Reveal>

      <div className="timeline">
        {experience.map((job) => (
          <Reveal key={job.company} className={`tl ${job.current ? "is-current" : ""}`}>
            <span className="tl__dates">{job.period}</span>
            <h3 className="tl__role">{job.role}</h3>
            <div className="tl__org">
              {job.company} · {job.location}
            </div>

            <div className="tl__grid">
              {cardsFor(job).map((card, i) => (
                <article className="xp-card" key={card.title || card.text}>
                  <span className="xp-card__num">{pad(i + 1)}</span>
                  {card.title && <h4 className="xp-card__title">{card.title}</h4>}
                  {card.bullets ? (
                    <ul>
                      {card.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{card.text}</p>
                  )}
                </article>
              ))}
            </div>

            {job.stack && (
              <div className="tl__stack">
                <span>Stack:</span>
                {job.stack.map((s) => (
                  <span key={s} className="dark-chip">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </Reveal>
        ))}

        {education.map((e) => (
          <Reveal key={e.school} className="tl">
            <span className="tl__dates">{e.period}</span>
            <h3 className="tl__role">{e.degree}</h3>
            <div className="tl__org">
              {e.school} · {e.detail}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="xp__cta">
        <div>
          <h3>Want the one-page version?</h3>
          <p>Every role, product and skill above, on a single PDF.</p>
        </div>
        <a className="btn btn--pixel" href={CVLink} download={profile.resumeFileName}>
          Download resume ↓
        </a>
      </Reveal>
    </div>
    <span className="edge edge--bottom" aria-hidden="true" />
  </section>
);

export default Experience;
