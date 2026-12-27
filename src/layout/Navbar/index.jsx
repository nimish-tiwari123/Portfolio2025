import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { PrimaryCTA } from "../../components/common";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import "./style.css";

const workPaths = [
  appRoutesConstants.pachoo,
  appRoutesConstants.brevio,
  appRoutesConstants.linxed,
  appRoutesConstants.ftact,
  appRoutesConstants.slate,
  appRoutesConstants.ludo,
];

export default function PortfolioNavbar() {
  const nav = useRef(null);
  const toggle = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const worksCurrent = currentPath === appRoutesConstants.myWork ? "page" : workPaths.includes(currentPath) ? "location" : undefined;

  useEffect(() => {
    const element = nav.current;
    const updateGlass = () => element.toggleAttribute("data-scrolled", window.scrollY > 12);

    updateGlass();
    window.addEventListener("scroll", updateGlass, { passive: true });
    return () => window.removeEventListener("scroll", updateGlass);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const mobile = window.matchMedia("(max-width: 720px)");
    const closeOnResize = () => { if (!mobile.matches) setMenuOpen(false); };
    mobile.addEventListener("change", closeOnResize);
    return () => mobile.removeEventListener("change", closeOnResize);
  }, [menuOpen]);

  return (
    <nav ref={nav} className="portfolio-nav" aria-label="Main" data-menu-open={menuOpen}
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          setMenuOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <Link to="/" className="portfolio-nav__brand" onClick={() => setMenuOpen(false)}>Nimish Tiwari</Link>
      <button ref={toggle} className="portfolio-nav__toggle" type="button" aria-expanded={menuOpen}
        aria-controls="portfolio-menu" aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          {menuOpen
            ? <path d="m6 6 12 12M18 6 6 18" />
            : <path d="M12 6h8M4 12h16M9 18h11" />}
        </svg>
      </button>
      <button className="portfolio-nav__backdrop" type="button" tabIndex={-1} aria-label="Dismiss menu"
        onPointerDown={(event) => event.preventDefault()}
        onClick={() => { setMenuOpen(false); toggle.current.focus(); }}
      />
      <div className="portfolio-nav__menu" id="portfolio-menu">
        <div className="portfolio-nav__links">
          <NavLink to={appRoutesConstants.home} end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to={appRoutesConstants.aboutContact} onClick={() => setMenuOpen(false)}>About</NavLink>
          <Link to={appRoutesConstants.myWork} aria-current={worksCurrent} onClick={() => setMenuOpen(false)}>Works</Link>
          <NavLink to={appRoutesConstants.aiWorkflow} onClick={() => setMenuOpen(false)}>My AI Workflow</NavLink>
        </div>
        <PrimaryCTA label="Contact Me" to={appRoutesConstants.contact} aria-current={currentPath === appRoutesConstants.contact ? "page" : undefined}
          onClick={() => setMenuOpen(false)} arrow />
      </div>
    </nav>
  );
}
