import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiMapPin } from "react-icons/fi";
import { PrimaryCTA } from "../../components/common";
import portrait from "../../assets/nimish-portrait.png";
import resume from "../../assets/Nimish_Tiwari_Resume.pdf";
import Journey from "./Journey";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

function ResumeButton({ className }) {
  return <PrimaryCTA label="Download Resume" href={resume} download arrow className={className} />;
}

function AboutHero() {
  return <section className="about-section about-hero" aria-labelledby="about-title">
    <div className="about-wrap about-hero-layout">
      <div className="about-hero-copy">
        <p className="typography-eyebrow">A little about me</p>
        <h1 id="about-title"><span className="about-title-line"><span>Curious by nature.</span></span><span className="about-title-line"><span>Designer by choice.</span></span></h1>
        <div className="about-intro">
          <p className="typography-hero-description">Hey, I’m Nimish — a UI/UX designer with 2.5+ years of experience creating intuitive and meaningful digital experiences.</p>
          <p>With a background in frontend development, I approach design with an understanding of both how products look and how they work. I enjoy simplifying complex problems, exploring new possibilities and creating experiences that serve both users and businesses.</p>
        </div>
        <ul className="about-facts typography-caption">
          <li><FiMapPin aria-hidden="true" />Based in India</li>
          <li>Open to global opportunities</li>
          <li>UI/UX &amp; Product Designer</li>
        </ul>
        <div className="about-actions"><ResumeButton /><PrimaryCTA label="Let’s Connect" to="#contact" arrow className="about-secondary-cta" /></div>
      </div>
      <figure className="about-hero-portrait">
        <div className="about-portrait-frame"><img src={portrait} alt="Nimish Tiwari" width="1293" height="1216" fetchPriority="high" /></div>
        <figcaption className="typography-caption">Nimish Tiwari · Indore, India</figcaption>
      </figure>
    </div>
  </section>;
}

export default function AboutContact() {
  const page = useRef(null);

  useLayoutEffect(() => {
    const title = document.title;
    const description = document.querySelector('meta[name="description"]');
    const content = description?.content;
    document.title = "About Nimish Tiwari | UI/UX & Product Designer";
    if (description) description.content = "Meet Nimish Tiwari, a UI/UX and product designer based in India. Explore his journey from frontend development to product design and how he approaches his work.";
    return () => {
      document.title = title;
      if (description) description.content = content;
    };
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const root = page.current;
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".about-title-line span", { yPercent: 105, duration: .65, stagger: .12, ease: "power3.out" });
      gsap.from(".about-intro p", { opacity: 0, y: 9, duration: .55, stagger: .12, delay: .28 });
      gsap.from(".about-portrait-frame", { clipPath: "inset(10% 0 100% 0 round 22px)", duration: .8, ease: "power3.out" });
      gsap.utils.toArray("[data-about-reveal]", root).forEach((target) => {
        gsap.from(target, { opacity: .55, y: 12, duration: .5, scrollTrigger: { trigger: target, start: "top 92%" } });
      });
      gsap.from(".about-stat dt span", { opacity: .4, y: 12, stagger: .11, duration: .45, scrollTrigger: { trigger: ".about-stats", start: "top 89%" } });
      gsap.fromTo(".about-timeline-track span", { scaleY: 0 }, {
        scaleY: 1, transformOrigin: "top", ease: "none",
        scrollTrigger: { trigger: ".about-timeline", start: "top 80%", end: "bottom 68%", scrub: .25 },
      });
      gsap.utils.toArray(".about-timeline-entry", root).forEach((entry) => {
        gsap.from(entry, {
          opacity: .5, y: 10, ease: "none",
          scrollTrigger: { trigger: entry, start: "top 85%", end: "top 70%", scrub: .2, toggleClass: { targets: entry, className: "is-current" } },
        });
      });
    }, root);
    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(".about-portrait-frame img", { y: 15, ease: "none", scrollTrigger: { trigger: ".about-hero", start: "top top", end: "bottom top", scrub: .25 } });
    }, root);
    return () => media.revert();
  }, []);

  return <main className="about-page" ref={page}>
    <AboutHero />
    <Journey />
  </main>;
}
