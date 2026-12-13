import { useRef } from "react";
import { motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform, } from "motion/react";
import { profile } from "../../data/profile.js";
import {
  revealContainer,
  revealUp,
  revealFade,
  revealLine,
} from "../../animations/variants.js";
import "./About.css";

const canObserve = typeof window !== "undefined" && "IntersectionObserver" in window;

export default function About() {
  const { about } = profile;

  const aboutRef = useRef(null);
const reduceMotion = useReducedMotion();

const { scrollYProgress } = useScroll({
  target: aboutRef,
  offset: ["start end", "end start"],
});

const zoom = useTransform(
  scrollYProgress,
  [0, 0.5, 1],
  [1.12, 1, 1.12]
);

const smoothZoom = useSpring(zoom, {
  stiffness: 140,
  damping: 28,
  mass: 0.2,
});


  return (
    <section  id="about" ref={aboutRef} className="about" aria-labelledby="about-title">
      {}
      <motion.div
      className="about__zoom"
      style={reduceMotion ? undefined : { scale: smoothZoom }}>

    <motion.div
      className="container about__grid"
      variants={revealContainer}
      initial={canObserve ? "hidden" : false}
      whileInView={canObserve ? "visible" : undefined}
      viewport={{ once: true, amount: 0.2 }}
    >

      <motion.figure className="about__visual" variants={revealFade}>
          {about.image ? (
            <img className="about__photo" src={about.image} alt={about.imageAlt} />
          ) : (
            <div className="about__placeholder" role="img" aria-label="Image placeholder">
              <span className="about__placeholder-text" aria-hidden="true">
                {about.imagePlaceholder}
              </span>
            </div>
          )}
        </motion.figure>
        
        <div className="about__text">
          <motion.p className="about__eyebrow" variants={revealUp}>
          <span className="about__number">{about.number}</span>
          <motion.span className="about__rule" variants={revealLine} aria-hidden="true" />
          {about.eyebrow}
        </motion.p>


          <motion.h2 id="about-title" className="about__title" variants={revealUp}>
            {about.heading}
          </motion.h2>

          <div className="about__body">
            {about.paragraphs.map((paragraph) => (
              <motion.p key={paragraph} variants={revealUp}>
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

      </motion.div>
      </motion.div>
    </section>
  );
}