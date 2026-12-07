import React from "react";
import LinkedInIcon from "@material-ui/icons/LinkedIn";
import GitHubIcon from "@material-ui/icons/GitHub";
import MailOutlineRoundedIcon from "@material-ui/icons/MailOutlineRounded";
import GetAppRoundedIcon from "@material-ui/icons/GetAppRounded";
import FileCopyOutlinedIcon from "@material-ui/icons/FileCopyOutlined";
import CheckRoundedIcon from "@material-ui/icons/CheckRounded";
import Portrait from "src/Assets/Images/hamza-portrait.png";
import CVLink from "src/Assets/Hamza_Resume.pdf";
import ContactForm from "src/Components/ContactForm/ContactForm";
import { profile } from "src/Data";
import { Reveal } from "src/Hooks/Hooks";

const Contact = () => {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section ruled">
      <div className="container">
        <Reveal className="contact__head">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="contact__title">
              Let's <span className="marker">talk</span>
            </h2>
            <p className="section-lead">
              Hiring for a role, building a product, or stuck on a tricky front-end problem? Send
              it over — I read every message.
            </p>
          </div>
          <span className="note">say hi, I don't bite</span>
        </Reveal>

        <div className="contact__grid">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal className="aside" delay={120}>
            <figure className="polaroid">
              <span className="tape" aria-hidden="true" />
              <div className="polaroid__photo">
                <img src={Portrait} alt="" />
              </div>
              <figcaption className="polaroid__caption note">Karachi, PK</figcaption>
            </figure>

            <div>
              <div className="copy">
                <span>{profile.email}</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  title={copied ? "Copied!" : "Copy"}
                >
                  {copied ? <CheckRoundedIcon /> : <FileCopyOutlinedIcon />}
                </button>
              </div>
              <div className="socials" style={{ marginTop: 14 }}>
                <a
                  className="btn btn--pixel"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkedInIcon /> LinkedIn
                </a>
                <a className="btn btn--pixel" href={profile.github} target="_blank" rel="noreferrer">
                  <GitHubIcon /> GitHub
                </a>
                <a className="btn btn--pixel" href={`mailto:${profile.email}`}>
                  <MailOutlineRoundedIcon /> Email
                </a>
                <a className="btn btn--pixel" href={CVLink} download={profile.resumeFileName}>
                  <GetAppRoundedIcon /> Resume
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
