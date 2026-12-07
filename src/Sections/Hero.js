import React from "react";
import Portrait from "src/Assets/Images/hamza-portrait.png";
import CVLink from "src/Assets/Hamza_Resume.pdf";
import { experience, profile, projects, skills, yearsOfExperience } from "src/Data";

const Hero = () => {
  const stats = [
    { value: `${yearsOfExperience()}+`, label: "Years shipping" },
    { value: String(experience.length).padStart(2, "0"), label: "Companies" },
    { value: String(projects.length).padStart(2, "0"), label: "Products built" },
  ];

  // Every skill from the CV, doubled so the marquee loops seamlessly.
  const band = skills.flatMap((group) => group.items);

  return (
    <>
      <section id="home" className="hero" aria-label="Introduction">
        <div className="container hero__grid">
          <div>
            <div className="status">
              <span className="status__dot" aria-hidden="true" />
              <span>Open to new opportunities</span>
              <span className="status__sep" aria-hidden="true" />
              <span className="status__muted">Karachi, PK</span>
            </div>

            <h1 className="hero__title">
              I build web &amp; mobile products that teams <span className="marker">ship</span> and
              people rely on.
            </h1>

            <p className="hero__intro">
              Hi, I'm <strong>{profile.name}</strong> — a {profile.title.toLowerCase()} at{" "}
              {profile.company}, building SaaS platforms, mobile apps and Web3 dApps with React,
              Next.js and React Native.
            </p>

            <div className="hero__actions">
              <a className="btn btn--ink" href="#contact">
                Start a conversation ↗
              </a>
              <a className="btn" href="#work">
                Selected work
              </a>
              <a className="link-under" href={CVLink} download={profile.resumeFileName}>
                Resume ↓
              </a>
            </div>

            <dl className="stats">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="stat__value">{s.value}</dd>
                  <dd className="stat__label">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="polaroid">
            <span className="tape" aria-hidden="true" />
            <div className="polaroid__photo">
              <img src={Portrait} alt={`Portrait of ${profile.name}`} />
            </div>
            <figcaption className="polaroid__caption">
              <span className="polaroid__name">{profile.name}</span>
              <span className="polaroid__role">
                {profile.title}
                <br />@ {profile.company}
              </span>
            </figcaption>
            <span className="hero__note note" aria-hidden="true">
              hey, that's me!
              <svg width="54" height="30" viewBox="0 0 54 30" fill="none">
                <path
                  d="M2 4c14 1 30 6 44 20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M38 23l9 2-2-9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </figure>
        </div>
      </section>

      <div className="band" aria-label="Skills">
        <div className="band__track">
          {[...band, ...band].map((item, i) => (
            <span className="band__item" key={`${item}-${i}`} aria-hidden={i >= band.length}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
