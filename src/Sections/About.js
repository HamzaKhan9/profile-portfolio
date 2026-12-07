import React from "react";
import WebRoundedIcon from "@material-ui/icons/WebRounded";
import PhoneIphoneRoundedIcon from "@material-ui/icons/PhoneIphoneRounded";
import InsertChartOutlinedRoundedIcon from "@material-ui/icons/InsertChartOutlinedRounded";
import AccountBalanceWalletOutlinedIcon from "@material-ui/icons/AccountBalanceWalletOutlined";
import { profile, services, skills, yearsOfExperience } from "src/Data";
import { Reveal } from "src/Hooks/Hooks";

const serviceIcons = {
  web: WebRoundedIcon,
  mobile: PhoneIphoneRoundedIcon,
  chart: InsertChartOutlinedRoundedIcon,
  web3: AccountBalanceWalletOutlinedIcon,
};

const levelBars = { Advanced: 3, Intermediate: 2, Familiar: 1 };
const levelChip = { Advanced: "chip chip--accent", Intermediate: "chip", Familiar: "chip chip--flat" };

const focus = ["React / Next.js", "React Native & Expo", "SaaS dashboards", "Gamified UX", "Web3 dApps"];

const About = () => (
  <section id="about" className="section ruled about">
    <div className="container">
      <Reveal className="about__inner">
        <span className="label-box">who I am</span>

        <p className="about__lead">
          I'm a software engineer who likes turning complicated workflows into products that feel
          simple — requisitions, warehouse counts, readiness scores — and shipping them to the
          people who use them every day.
        </p>

        <p className="about__body">
          Based in {profile.location}. For the past {yearsOfExperience()}+ years I've built
          production SaaS platforms, cross-platform mobile apps and Web3 front-ends. Today I'm a{" "}
          {profile.title} at {profile.company}; before that I led Web3 front-end work at Dechains.
          Mostly React, Redux and Next.js, with React Native and Expo on mobile.
        </p>

        <div className="focus">
          {focus.map((item, i) => (
            <span key={item} className={i === 0 ? "chip chip--accent" : "chip"}>
              {item}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="services">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon] || WebRoundedIcon;
          return (
            <Reveal key={s.heading} className="service" delay={i * 80}>
              <span className="service__num">0{i + 1}</span>
              <span className="service__icon">
                <Icon />
              </span>
              <h3>{s.heading}</h3>
              <p>{s.description}</p>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="toolbox">
        <h3 className="toolbox__title">Tools I reach for</h3>
        {skills.map((group) => (
          <div className="toolbox__row" key={group.level}>
            <div className="toolbox__level">
              {group.level}
              <span className="meter" aria-label={`${levelBars[group.level]} of 3`}>
                {[1, 2, 3].map((n) => (
                  <span key={n} className={n <= levelBars[group.level] ? "on" : ""} />
                ))}
              </span>
            </div>
            <div className="chip-list">
              {group.items.map((item) => (
                <span key={item} className={levelChip[group.level]}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>

    </div>
  </section>
);

export default About;
