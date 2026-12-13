import { motion } from "motion/react";
import { skillGroups, skillsSection } from "../../data/skills.js";
import { revealContainer, revealUp, revealLine, scrollReveal } from "../../animations/variants.js";
import "./Skills.css";

const itemsContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } },
};

export default function Skills() {
  const total = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="container skills__layout">
        <motion.header className="skills__intro" variants={revealContainer} {...scrollReveal}>
          <motion.p className="skills__eyebrow" variants={revealUp}>
            {skillsSection.eyebrow}
          </motion.p>
          <motion.h2 id="skills-title" className="skills__title" variants={revealUp}>
            {skillsSection.headingStart} <em>{skillsSection.headingEmphasis}</em>
          </motion.h2>
          <motion.p className="skills__lead" variants={revealUp}>
            {skillsSection.intro}
          </motion.p>
          <motion.p className="skills__meta" variants={revealUp}>
            {total} skills · {skillGroups.length} areas
          </motion.p>
        </motion.header>

        
        <ol className="skills__index" role="list">
          {skillGroups.map((group, index) => (
            <motion.li
              key={group.id}
              className="skills__group"
              variants={revealContainer}
              {...scrollReveal}
            >
              <motion.span className="skills__rule" variants={revealLine} aria-hidden="true" />

              <div className="skills__group-head">
                <motion.span className="skills__num" variants={revealUp} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </motion.span>
                <motion.h3 className="skills__group-title" variants={revealUp}>
                  {group.title}
                </motion.h3>
                <motion.span className="skills__count" variants={revealUp} aria-hidden="true">
                  {String(group.skills.length).padStart(2, "0")}
                </motion.span>
              </div>

              <motion.ul className="skills__items" role="list" variants={itemsContainer}>
                {group.skills.map((skill) => (
                  <motion.li key={skill} className="skills__item" variants={revealUp}>
                    <span className="skills__name">{skill}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}