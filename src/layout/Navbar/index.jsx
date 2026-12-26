import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { PrimaryCTA } from "../../components/common";
import resume from "../../assets/Nimish_Tiwari_Resume.pdf";
import "./style.css";

export default function PortfolioNavbar() {
  const nav = useRef(null);

  useEffect(() => {
    const element = nav.current;
    const updateGlass = () => element.toggleAttribute("data-scrolled", window.scrollY > 12);

    updateGlass();
    window.addEventListener("scroll", updateGlass, { passive: true });
    return () => window.removeEventListener("scroll", updateGlass);
  }, []);

  return (
    <nav ref={nav} className="portfolio-nav" aria-label="Main">
      <Link to="/" className="portfolio-nav__brand">Nimish Tiwari</Link>
      <div className="portfolio-nav__links">
        <NavLink to="/about-contact">About</NavLink>
        <NavLink to="/my-work">Works</NavLink>
        <Link to="/#ai-workflow">My AI Workflow</Link>
        <Link to="/#contact">Contact</Link>
      </div>
      <PrimaryCTA
        label="Download Resume"
        href={resume}
        target="_blank"
        rel="noopener noreferrer"
        compact
        arrow
      />
    </nav>
  );
}
