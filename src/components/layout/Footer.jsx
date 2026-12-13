import { profile } from "../../data/profile.js";
import "./Footer.css";

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          Copyright © 2026 {profile.hero.name}. 
        </p>

        <button
          className="footer__top"
          type="button"
          onClick={handleBackToTop}
        >
          <span aria-hidden="true">↑</span> Back to top
        </button>
      </div>
    </footer>
  );
}
