
import {
  motion,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { projects, projectsSection } from "../../data/projects.js";
import { revealContainer, revealUp, scrollReveal } from "../../animations/variants.js";
import { ArrowUpRight } from "../../components/common/Icons.jsx";
import { stackDepth, stackStep, useProjectStack } from "./useProjectStack.js";
import "./Projects.css";

export default function Projects() {
  const count = projects.length;
  const stack = useProjectStack(count);
  const step = stackStep(count);

  const listStyle = {
    "--stack-step": `${step}px`,
    "--stack-total": `${step * Math.max(0, count - 1)}px`,
  };

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="container">
        <motion.header
          className="projects__header"
          variants={revealContainer}
          {...scrollReveal}
        >
          <motion.p className="projects__eyebrow" variants={revealUp}>
            {projectsSection.eyebrow}
          </motion.p>

          <motion.h2 id="projects-title" className="projects__title" variants={revealUp}>
            {projectsSection.headingStart}{" "}
            <em>{projectsSection.headingEmphasis}</em>
          </motion.h2>
        </motion.header>

        <ul className="projects__list" role="list" ref={stack.listRef} style={listStyle}>
          {projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              count={count}
              flipped={index % 2 === 1}
              stack={stack}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectRow({ project, index, count, flipped, stack }) {
  const reduceMotion = useReducedMotion();
  const number = String(index + 1).padStart(2, "0");

  const depth = useTransform([stack.scrollY, stack.version], ([scrollY]) =>
    reduceMotion ? 0 : stackDepth(stack.geo.current, index, scrollY)
  );

  const gaps = Math.max(1, count - 1);
  const scaleStep = Math.min(0.03, 0.1 / gaps);
  const scale = useTransform(depth, (d) => 1 - d * scaleStep);
  const shade = useTransform(depth, (d) => Math.min(d * 0.07, 0.22));

  return (
    <li
      className={`project ${flipped ? "project--flipped" : ""}`}
      style={{ "--card-color": project.color, "--i": index }}
    >
      <motion.div
        className="project__panel"
        style={{ scale, originX: 0.5, originY: 0 }}
      >
        <div className="project__grid">

          <div className="project__media">
            <div className="project__card">
              {project.image ? (
                <img
                  className="project__image"
                  src={project.image}
                  alt={project.imageAlt}
                />
              ) : (
                <span className="project__initial" aria-hidden="true">
                  {project.title.charAt(0)}
                </span>
              )}

              <span className="project__number" aria-hidden="true">
                {number}
              </span>
            </div>
          </div>

          <div className="project__info">
            <p className="project__eyebrow">Project {number}</p>

            <h3 className="project__title">{project.title}</h3>

            <p className="project__description">{project.description}</p>

            <div className="project__links">
              {project.github && (
                <a
                  className="project__link"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub (opens in a new tab)`}
                >
                  GitHub <ArrowUpRight />
                </a>
              )}

              {project.demo && (
                <a
                  className="project__link"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo (opens in a new tab)`}
                >
                  Live demo <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>

        <motion.span
          className="project__shade"
          style={{ opacity: shade }}
          aria-hidden="true"
        />
      </motion.div>
    </li>
  );
}
