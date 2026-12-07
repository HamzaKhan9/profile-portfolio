import React from "react";
import AssignmentOutlinedIcon from "@material-ui/icons/AssignmentOutlined";
import ExtensionOutlinedIcon from "@material-ui/icons/ExtensionOutlined";
import CropFreeRoundedIcon from "@material-ui/icons/CropFreeRounded";
import AccountBalanceWalletOutlinedIcon from "@material-ui/icons/AccountBalanceWalletOutlined";
import TouchAppOutlinedIcon from "@material-ui/icons/TouchAppOutlined";
import LocalHospitalOutlinedIcon from "@material-ui/icons/LocalHospitalOutlined";
import TrendingUpRoundedIcon from "@material-ui/icons/TrendingUpRounded";
import ViewModuleOutlinedIcon from "@material-ui/icons/ViewModuleOutlined";
import WebRoundedIcon from "@material-ui/icons/WebRounded";

const coverIcons = {
  procurement: AssignmentOutlinedIcon,
  puzzle: ExtensionOutlinedIcon,
  scanner: CropFreeRoundedIcon,
  web3: AccountBalanceWalletOutlinedIcon,
  counter: TouchAppOutlinedIcon,
  health: LocalHospitalOutlinedIcon,
  finance: TrendingUpRoundedIcon,
  game: ViewModuleOutlinedIcon,
};

// Cover tones, cycled by project index, for projects without screenshots.
const tones = ["ink", "accent", "paper", "soft"];

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// A browser-window frame. Shows the first screenshot when the project has one,
// otherwise a generated cover with the project's icon and title.
const ProjectCover = ({ project, index = 0, className = "" }) => {
  const Icon = coverIcons[project.icon] || WebRoundedIcon;
  const tone = tones[index % tones.length];
  const shot = project.imgs && project.imgs[0];
  const url = project.link
    ? project.link.replace(/^https?:\/\//, "")
    : `${slug(project.org)}/${slug(project.title)}`;

  return (
    <div className={`window ${className}`.trim()} aria-hidden="true">
      <div className="window__bar">
        <i />
        <i />
        <i />
        <span className="window__url">{url}</span>
      </div>
      <div className="window__screen">
        {shot ? (
          <img src={shot} alt="" loading="lazy" />
        ) : (
          <div className={`cover cover--dots cover--${tone}`}>
            <span className="cover__icon">
              <Icon />
            </span>
            <span className="cover__title">{project.title}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCover;
