import React from "react";
import HomeOutlinedIcon from "@material-ui/icons/HomeOutlined";
import FolderOpenOutlinedIcon from "@material-ui/icons/FolderOpenOutlined";
import PersonOutlineOutlinedIcon from "@material-ui/icons/PersonOutlineOutlined";
import WorkOutlineOutlinedIcon from "@material-ui/icons/WorkOutlineOutlined";
import ChatBubbleOutlineOutlinedIcon from "@material-ui/icons/ChatBubbleOutlineOutlined";
import CVLink from "src/Assets/Hamza_Resume.pdf";
import { profile } from "src/Data";
import { useActiveSection, useScrolled } from "src/Hooks/Hooks";

export const sectionIds = ["home", "about", "work", "experience", "contact"];

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
];

const dockLinks = [
  { id: "home", label: "Home", Icon: HomeOutlinedIcon },
  { id: "work", label: "Work", Icon: FolderOpenOutlinedIcon },
  { id: "about", label: "About", Icon: PersonOutlineOutlinedIcon },
  { id: "experience", label: "Career", Icon: WorkOutlineOutlinedIcon },
  { id: "contact", label: "Hire me", Icon: ChatBubbleOutlineOutlinedIcon, cta: true },
];

export const Brand = () => (
  <a href="#home" className="brand" aria-label={`${profile.name}, back to top`}>
    <span className="brand__mark" aria-hidden="true">
      H<i />
    </span>
    <span className="brand__name">{profile.shortName}</span>
  </a>
);

const Header = () => {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);

  return (
    <>
      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header__bar">
          <Brand />
          <nav className="nav" aria-label="Primary">
            {navLinks.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav__link ${active === id ? "is-active" : ""}`}
                aria-current={active === id ? "true" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header__actions">
            <a className="link-under" href={CVLink} download={profile.resumeFileName}>
              Resume ↓
            </a>
            <a className="btn btn--ink btn--sm" href="#contact">
              Contact ↗
            </a>
            <a
              className="header__cv"
              href={CVLink}
              download={profile.resumeFileName}
              aria-label="Download resume"
            >
              CV ↓
            </a>
          </div>
        </div>
      </header>

      <nav className="dock" aria-label="Mobile">
        <ul className="dock__list">
          {dockLinks.map(({ id, label, Icon, cta }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`dock__link ${cta ? "dock__link--cta" : ""} ${
                  active === id ? "is-active" : ""
                }`}
                aria-current={active === id ? "true" : undefined}
              >
                <Icon />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Header;
