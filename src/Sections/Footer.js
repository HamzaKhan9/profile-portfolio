import React from "react";
import LinkedInIcon from "@material-ui/icons/LinkedIn";
import GitHubIcon from "@material-ui/icons/GitHub";
import MailOutlineRoundedIcon from "@material-ui/icons/MailOutlineRounded";
import ArrowUpwardRoundedIcon from "@material-ui/icons/ArrowUpwardRounded";
import { profile } from "src/Data";
import { useScrolled } from "src/Hooks/Hooks";

const Footer = () => {
  const showToTop = useScrolled(700);

  return (
    <>
      <footer className="footer dark">
        <span className="edge edge--top" aria-hidden="true" />
        <div className="container">
          <div className="footer__coords">
            Karachi, PK
            <i aria-hidden="true" />
            {profile.coordinates}
          </div>
          <a href="#home" className="footer__top">
            Back to top <ArrowUpwardRoundedIcon />
          </a>
          <div className="footer__icons">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <MailOutlineRoundedIcon />
            </a>
          </div>
          <p className="footer__sign">designed &amp; built in Karachi, one commit at a time</p>
          <p className="footer__copy">
            © {new Date().getFullYear()} {profile.name} — built with React
          </p>
        </div>
      </footer>

      <a
        href="#home"
        className={`to-top ${showToTop ? "is-visible" : ""}`}
        aria-label="Back to top"
        tabIndex={showToTop ? 0 : -1}
      >
        <ArrowUpwardRoundedIcon />
      </a>
    </>
  );
};

export default Footer;
