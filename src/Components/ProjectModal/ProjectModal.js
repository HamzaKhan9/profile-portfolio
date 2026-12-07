import React from "react";
import { Dialog } from "@material-ui/core";
import CloseRoundedIcon from "@material-ui/icons/CloseRounded";
import ProjectCover from "src/Components/ProjectCover/ProjectCover";

const ProjectModal = ({ project: current, index, onClose }) => {
  const open = Boolean(current);
  // Keep showing the last project while the dialog animates closed.
  const last = React.useRef(current);
  if (current) last.current = current;
  const project = current || last.current;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      scroll="body"
      classes={{ paper: "modal-paper" }}
      BackdropProps={{ style: { backgroundColor: "rgba(22, 21, 20, 0.55)" } }}
      aria-labelledby="project-modal-title"
    >
      {project && (
        <div className="modal">
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
            <CloseRoundedIcon fontSize="small" />
          </button>
          <ProjectCover project={project} index={index} />
          <div className="modal__body">
            <span className="card__cat">
              {project.org} · {project.categories.join(" / ")}
            </span>
            <h3 id="project-modal-title" className="modal__title">
              {project.title}
            </h3>
            <p className="modal__summary">{project.summary}</p>
            {project.details && (
              <ul className="modal__list">
                {project.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {project.imgs && project.imgs.length > 1 && (
              <div className="modal__shots">
                {project.imgs.slice(1).map((src) => (
                  <img key={src} src={src} alt={`${project.title} screenshot`} loading="lazy" />
                ))}
              </div>
            )}
            <div className="chip-list">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            {project.link && (
              <a className="btn btn--ink" href={project.link} target="_blank" rel="noreferrer">
                Visit project ↗
              </a>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
};

export default ProjectModal;
