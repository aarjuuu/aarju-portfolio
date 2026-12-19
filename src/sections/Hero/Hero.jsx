import { motion } from "motion/react";
import { profile } from "../../data/profile.js";

import {
  easeOut,
  staggerContainer,
  fadeUp,
  lineGrow,
  polaroidDrop,
  starPop,
} from "../../animations/variants.js";
import Button from "../../components/common/Button.jsx";
import { ArrowUpRight, ArrowDown } from "../../components/common/Icons.jsx";
import "./Hero.css";


export default function Hero({ ready }) {
  const { hero, portrait } = profile;
  const state = ready ? "visible" : "hidden";

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <motion.div
        className="hero__body"
        variants={staggerContainer}
        initial="hidden"
        animate={state}
      >
        <div className="container hero__grid">
          <div className="hero__content">
            <h1 id="hero-title" className="hero__title">
              <motion.span className="hero__greeting" variants={fadeUp}>
                {hero.greeting}
              </motion.span>{" "}
              <motion.span className="hero__name" variants={fadeUp}>
                {hero.name}
              </motion.span>
            </h1>

            <motion.p className="hero__intro" variants={fadeUp}>
              {hero.intro}
            </motion.p>

            <motion.div className="hero__actions" variants={fadeUp}>
              <Button href={hero.primaryCta.href} download={hero.primaryCta.download} variant="solid">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="outline" icon="up-right">
                {hero.secondaryCta.label}
              </Button>
            </motion.div>

            <motion.p className="hero__status" variants={fadeUp}>
              <span className="hero__status-dot" aria-hidden="true" />
              {hero.availability}
            </motion.p>
          </div>

          <div className="hero__aside">
            <motion.a className="hero__location" href={hero.location.href} variants={fadeUp}>
              {hero.location.label}
              <ArrowUpRight />
            </motion.a>

            <PortraitCard portrait={portrait} />
          </div>
        </div>

        <div className="container hero__footer">
          <motion.div className="hero__rule" variants={lineGrow} />
          <motion.a className="hero__scroll" href={hero.scrollHint.href} variants={fadeUp}>
            {hero.scrollHint.label}
            <ArrowDown />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

function PortraitCard({ portrait }) {
  return (
    <motion.figure
      className="portrait"
      variants={polaroidDrop}
      whileHover={{ rotate: 3, y: -6, transition: { duration: 0.5, ease: easeOut } }}
    >
      <span className="portrait__tape" aria-hidden="true" />

      <div className="portrait__frame">
        {portrait.image ? (
          <img className="portrait__photo" src={portrait.image} alt={portrait.imageAlt} />
        ) : (
          <div className="portrait__empty" role="img" aria-label="Portrait placeholder">
            <span className="portrait__oval" aria-hidden="true" />
            <span className="portrait__you" aria-hidden="true">
              {portrait.placeholderText}
            </span>
            <span className="portrait__label" aria-hidden="true">
              {portrait.placeholderLabel}
            </span>
          </div>
        )}
      </div>

      <figcaption className="portrait__caption">{portrait.caption}</figcaption>

      <motion.svg
        className="portrait__star"
        viewBox="0 0 24 24"
        variants={starPop}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 0C12.6 6.6 17.4 11.4 24 12C17.4 12.6 12.6 17.4 12 24C11.4 17.4 6.6 12.6 0 12C6.6 11.4 11.4 6.6 12 0Z"
        />
      </motion.svg>
    </motion.figure>
  );
}