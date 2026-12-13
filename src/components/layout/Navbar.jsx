import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { profile } from "../../data/profile.js";
import { fadeIn } from "../../animations/variants.js";
import { ArrowUpRight } from "../common/Icons.jsx";
import "./Navbar.css";

const DESKTOP_QUERY = "(min-width: 900px)";

export default function Navbar({ ready }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(null); 
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const { brand, name, navLinks } = profile;

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const ids = ["home", ...navLinks.map((link) => link.href.slice(1))];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === "home" ? null : entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navLinks]);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeMenu();
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        toggleRef.current?.focus(); 
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return (
    <motion.header
      ref={headerRef}
      className="navbar"
      variants={fadeIn}
      initial="hidden"
      animate={ready ? "visible" : "hidden"}
    >
      <div className="container">
        <div className="navbar__bar">
          <a
          className="navbar__logo"
          href="#home"
          onClick={closeMenu}
          aria-label={`${name} – back to top`}>
         <img src={brand} alt="" className="navbar__logo-image" />
        </a>

          <button
            ref={toggleRef}
            className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="navbar__toggle-line" />
            <span className="navbar__toggle-line" />
          </button>

          <nav
            id="primary-navigation"
            className={`navbar__nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Primary"
          >
            <ul className="navbar__list">
              {navLinks.map((link) => {
                const isActive = activeId === link.href.slice(1);
                return (
                  <li key={link.label} className="navbar__item">
                    <a
                      className={`navbar__link ${isActive ? "is-active" : ""}`}
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={closeMenu}
                    >
                      <span className="navbar__label">{link.label}</span>
                      {link.arrow && <ArrowUpRight />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}