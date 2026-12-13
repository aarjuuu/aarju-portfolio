import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import Intro from "./sections/Intro/Intro.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Hero from "./sections/Hero/Hero.jsx";
import About from "./sections/About/About.jsx";
import Projects from "./sections/Projects/Projects.jsx";
import Skills from "./sections/Skills/Skills.jsx";
import Education from "./sections/Education/Education.jsx";
import Contact from "./sections/Contact/Contact.jsx";
import Footer from "./components/layout/Footer.jsx";


export default function App() {
  const [introDone, setIntroDone] = useState(
    () => sessionStorage.getItem("introSeen") === "true"
  );

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem("introSeen", "true");
    setIntroDone(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = introDone ? "" : "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [introDone]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!introDone && <Intro key="intro" onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <Navbar ready={introDone} />
      <main>
        
        <Hero ready={introDone} />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  );
}