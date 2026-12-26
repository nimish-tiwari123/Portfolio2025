import { createElement, useState } from "react";
import { FiCode, FiLayers, FiPause, FiPenTool, FiPlay, FiZap } from "react-icons/fi";
import { SiFigma, SiReact } from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";
import { PrimaryCTA } from "../../components/common";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import "./toolbox.css";

const tools = [
  { name: "Figma", Icon: SiFigma },
  { name: "ChatGPT", Icon: TbBrandOpenai },
  { name: "Photoshop", abbreviation: "Ps" },
  { name: "Illustrator", abbreviation: "Ai" },
  { name: "After Effects", abbreviation: "Ae" },
  { name: "Premiere Pro", abbreviation: "Pr" },
  { name: "React", Icon: SiReact },
  { name: "JavaScript", abbreviation: "JS" },
];

const services = [
  {
    title: "UI/UX & Product Design",
    Icon: FiLayers,
    description: "Designing intuitive digital products through user flows, wireframes, interactive prototypes, design systems and user-focused interfaces.",
    skills: "User Research · Wireframing · Prototyping · Design Systems",
  },
  {
    title: "Frontend Development",
    Icon: FiCode,
    description: "Bringing designs closer to reality by building responsive interfaces and understanding how digital products work behind the screens.",
    skills: "HTML · CSS · JavaScript · React · Next.js",
  },
  {
    title: "Visual & Motion Design",
    Icon: FiPenTool,
    description: "Creating visual identities, marketing creatives, social media graphics, product visuals and motion-based experiences.",
    skills: "Branding · Graphics · Social Media · Motion Design",
  },
  {
    title: "AI-Assisted Design",
    Icon: FiZap,
    description: "Using AI to explore concepts, generate ideas, speed up design iterations and experiment with better ways to solve problems.",
    skills: "AI Exploration · Idea Generation · Design Acceleration",
  },
];

function ToolList({ duplicate = false }) {
  return (
    <ul className="toolbox-tools" role="list" aria-hidden={duplicate || undefined}>
      {tools.map(({ name, Icon, abbreviation }) => (
        <li key={name}>
          <span className="toolbox-tool-mark" aria-hidden="true">
            {Icon ? <Icon /> : abbreviation}
          </span>
          {name}
        </li>
      ))}
    </ul>
  );
}

export default function TechStack() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="ai-workflow" className="toolbox-section" aria-labelledby="toolbox-heading">
      <div className="toolbox-layout">
        <div className="toolbox-intro">
          <p className="toolbox-eyebrow">What I Do</p>
          <h2 id="toolbox-heading">Designing digital experiences from ideas to reality.</h2>
          <p className="toolbox-description">
            I combine product thinking, thoughtful UI/UX design and frontend knowledge to
            create digital experiences that are useful, intuitive and visually engaging.
          </p>
          <PrimaryCTA label="Explore My Work" to={appRoutesConstants.myWork} arrow />

          <div className="toolbox-tools-header">
            <h3 className="toolbox-tools-heading">Tools &amp; Technologies</h3>
            <button
              className="toolbox-marquee-toggle"
              type="button"
              aria-label={paused ? "Play tools marquee" : "Pause tools marquee"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
            </button>
          </div>
          <div className="toolbox-marquee" data-paused={paused}>
            <div className="toolbox-marquee-track">
              <ToolList />
              <ToolList duplicate />
            </div>
          </div>
        </div>

        <ol className="toolbox-services" role="list" aria-label="Services">
          {services.map(({ title, Icon, description, skills }, index) => (
            <li className="toolbox-service" key={title}>
              <div className="toolbox-service-header" aria-hidden="true">
                <span className="toolbox-service-icon">{createElement(Icon)}</span>
                <span className="toolbox-service-number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <p className="toolbox-service-skills">{skills}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
