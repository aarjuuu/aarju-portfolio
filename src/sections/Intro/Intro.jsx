import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { greetings, GREETING_INTERVAL_MS, FONT_WAIT_MS } from "../../data/greetings.js";
import { introExit } from "../../animations/variants.js";
import "./Intro.css";


export default function Intro({ onComplete }) {
  const [started, setStarted] = useState(false); 
  const [index, setIndex] = useState(0); 
  const isLast = index === greetings.length - 1;

  useEffect(() => {
    let active = true;
    const begin = () => {
      if (active) setStarted(true);
    };

    const fallbackTimer = setTimeout(begin, FONT_WAIT_MS);
    document.fonts.ready.then(begin);

    return () => {
      active = false;
      clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (!started) return;

    const timer = setTimeout(() => {
      if (isLast) {
        onComplete();
      } else {
        setIndex((current) => current + 1);
      }
    }, GREETING_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [started, index, isLast, onComplete]);

  return (
    <motion.div className="intro" aria-hidden="true" exit={introExit}>
      {greetings.map((greeting, i) => (
        <p
          key={greeting.id}
          lang={greeting.lang}
          className={`intro__greeting ${started && i === index ? "is-active" : ""}`}
        >
          {greeting.text}
        </p>
      ))}
    </motion.div>
  );
}