import { motion, useReducedMotion } from "motion/react";
import { educationContent } from "../../data/education";
import "./Education.css";

const EASE = [0.22, 1, 0.36, 1];

export default function Education() {
  const reduceMotion = useReducedMotion();
  const { eyebrow, headingStart, headingAccent, entries } = educationContent;

  const reveal = (delay = 0, y = 22) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: false, amount: 0.35 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  return (
    <section className="education" id="education" aria-labelledby="education-title">
      <div className="education__inner">
        <motion.p className="education__eyebrow" {...reveal(0, 12)}>
          {eyebrow}
        </motion.p>

        <motion.h2 id="education-title" className="education__title" {...reveal(0.08)}>
          {headingStart} <em>{headingAccent}</em>
        </motion.h2>

        <motion.hr
          className="education__rule"
          aria-hidden="true"
          {...(reduceMotion
            ? {}
            : {
                initial: { scaleX: 0 },
                whileInView: { scaleX: 1 },
                viewport: { once: false, amount: 0.9 },
                transition: { duration: 1, delay: 0.2, ease: EASE },
              })}
        />

        <ul className="education__list">
          {entries.map((entry, i) => (
            <motion.li
              className="education__entry"
              key={`${entry.institution}-${i}`}
              {...reveal(0.25 + i * 0.1)}
            >
              <div className="education__main">
                <h3 className="education__institution">{entry.institution}</h3>
                <p className="education__degree">{entry.degree}</p>
                {entry.note ? <p className="education__note">{entry.note}</p> : null}
              </div>
              <p className="education__years">{entry.years}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}