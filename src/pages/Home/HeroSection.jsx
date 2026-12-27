import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PrimaryCTA } from "../../components/common";
import portrait from "../../assets/nimish-portrait.png";
import resume from "../../assets/Nimish_Tiwari_Resume.pdf";
import "./hero.css";

gsap.registerPlugin(ScrollTrigger);

const lines = ["I turn complex ideas", "into simple, useful", "digital experiences."];

export default function HeroSection() {
  const section = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 992px)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, ({ conditions }) => {
      if (!conditions.motion) return;
      const desktop = conditions.desktop;
      gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top+=80",
          end: "bottom top",
          scrub: 0.35,
        },
        defaults: { ease: "none" },
      })
        .to(".hero-portrait", { yPercent: desktop ? 8 : 0 }, 0)
        .to(".hero-copy", { yPercent: desktop ? -6 : 0 }, 0)
        .to(".portrait-fade", { yPercent: desktop ? -17 : -12 }, 0);
    }, section.current);
    return () => media.revert();
  }, []);

  return (
    <section className="intro-hero" ref={section} aria-labelledby="hero-heading">
      <div className="hero-portrait">
        <div className="portrait-reveal">
          <img src={portrait} alt="Nimish Tiwari" fetchPriority="high" />
          <img src={portrait} alt="" className="portrait-soft" />
          <div className="portrait-fade" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-copy hero-title">
        <div className="hero-status">Available for full-time roles</div>
        <h1 id="hero-heading">
          {lines.map((line, index) => (
            <span className="hero-line" key={line}>
              <span style={{ animationDelay: (0.32 + index * 0.08) + "s" }}>{line} </span>
            </span>
          ))}
        </h1>
        <div className="hero-role">UI/UX DESIGNER · PRODUCT DESIGNER</div>
      </div>
      <div className="hero-copy hero-bio">
        <p>I'm a UI/UX designer with 2.5+ years of experience designing digital products across SaaS, healthcare, food delivery and consumer applications.</p>
        <p>With a background in frontend development, I think beyond how a product looks — focusing on how it works, feels and solves real problems.</p>
        <div className="work-reveal"><PrimaryCTA label="Download Resume" href={resume} download arrow /></div>
      </div>
    </section>
  );
}
