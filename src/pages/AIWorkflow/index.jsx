import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCheck } from "react-icons/fi";
import { PrimaryCTA } from "../../components/common";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import { ChapterArrow, CritiqueChapter, ResearchChapter, WorkflowPath } from "./Chapters";
import Connector from "./Connector";
import { approaches, decisions } from "./data";
import finalListing from "./images/store-final.png";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

function NumberLabel({ index }) {
  return <span className="aw-number" aria-hidden="true">0{index + 1}</span>;
}

function Explorations() {
  return <section className="aw-section aw-explore" aria-labelledby="aw-explore-heading" id="explorations">
    <div className="aw-wrap">
      <header className="aw-heading" data-aw-reveal>
        <p className="aw-eyebrow">Explore</p>
        <h2 id="aw-explore-heading">One problem. Three possibilities.</h2>
        <p>I explore different approaches before committing to a design direction.</p>
      </header>
      <p className="aw-exploration-label">Illustrative AI-assisted explorations</p>
      <div className="aw-explorations">
        {approaches.map(({ image, alt, title, summary }, index) => <article className="aw-exploration" id={`exploration-${index + 1}`} key={title}>
          <div className="aw-exploration-copy">
            <h3><NumberLabel index={index} />{title}</h3>
          </div>
          <img className="aw-phone" src={image} alt={alt} width="720" height="1600" loading="lazy" decoding="async" />
          <div className="aw-exploration-summary">
            <svg viewBox="0 0 8 90" preserveAspectRatio="none" aria-hidden="true"><path d="M4 0v90" pathLength="1" data-aw-path vectorEffect="non-scaling-stroke" /></svg>
            <p>{summary}</p>
          </div>
        </article>)}
      </div>
      <Connector />
    </div>
  </section>;
}

function RefinedDesign() {
  const section = useRef(null);
  const layout = useRef(null);
  const [active, setActive] = useState(-1);
  const [annotationLine, setAnnotationLine] = useState("");
  const selected = decisions[active];

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      section.current.querySelectorAll(".aw-decision").forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 66%",
          end: "bottom 66%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
          onLeaveBack: () => { if (index === 0) setActive(-1); },
        });
      });
    }, section.current);
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    if (!selected) return;
    const grid = layout.current;
    const phone = grid.querySelector(".aw-final-image");
    const reason = grid.querySelector(".aw-decision[data-active='true'] button");

    function positionLine() {
      const bounds = grid.getBoundingClientRect();
      const screen = phone.getBoundingClientRect();
      const target = reason.getBoundingClientRect();
      const startX = screen.right - bounds.left - 5;
      const startY = screen.top - bounds.top + (selected.point[1] / 800) * screen.height;
      const endX = target.left - bounds.left - 7;
      const endY = target.top - bounds.top + target.height / 2;
      const midpoint = (startX + endX) / 2;
      setAnnotationLine(`M ${startX} ${startY} C ${midpoint} ${startY}, ${midpoint} ${endY}, ${endX} ${endY}`);
    }

    const observer = new ResizeObserver(positionLine);
    [grid, phone, reason].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [selected]);

  return <section className="aw-section aw-refine" ref={section} id="workflow-decide" aria-labelledby="aw-refine-heading">
    <div className="aw-wrap aw-refined-layout" ref={layout}>
      <div className="aw-refined-visual">
        <figure className="aw-final-screen">
          <div className="aw-final-image">
            <img src={finalListing} width="360" height="800" alt="Final grocery product listing with a category sidebar, two-column product grid, inline quantity controls and floating cart" loading="lazy" decoding="async" />
            {selected && <svg key={selected.area} className="aw-annotation" viewBox="0 0 360 800" aria-hidden="true">
              <path d={`M ${selected.point[0]} ${selected.point[1]} H 352`} pathLength="1" />
              <circle cx={selected.point[0]} cy={selected.point[1]} r="4" />
            </svg>}
          </div>
          <div className="aw-annotation-controls" role="group" aria-label="Highlight a design decision">
            {decisions.map(({ title }, index) => <button key={title} type="button" aria-label={title} aria-pressed={active === index} onClick={() => setActive(active === index ? -1 : index)}><NumberLabel index={index} /></button>)}
          </div>
        </figure>
      </div>
      <div className="aw-refined-reasons">
        <header className="aw-refined-heading">
          <p className="aw-eyebrow">My refined design</p>
          <h2 id="aw-refine-heading">Why I chose this direction.</h2>
        </header>
        <ol className="aw-decisions" aria-label="Why I chose this direction">
          {decisions.map(({ title, detail }, index) => <li key={title} className="aw-decision" data-active={active === index}>
            <button type="button" aria-pressed={active === index} onClick={() => setActive(active === index ? -1 : index)}><FiCheck aria-hidden="true" /><span>{title}</span></button>
            <p>{detail}</p>
          </li>)}
        </ol>
        <p className="aw-tradeoff"><strong>Trade-off</strong> The sidebar narrows product cards, so I kept the essential information and refined the spacing to maintain clarity.</p>
      </div>
      {selected && annotationLine && <svg key={selected.area} className="aw-annotation-bridge" aria-hidden="true">
        <path d={annotationLine} pathLength="1" />
      </svg>}
    </div>
  </section>;
}

export default function AIWorkflow() {
  const page = useRef(null);

  useLayoutEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = "My AI Workflow | Nimish Tiwari";
    if (description) description.content = "Explore how Nimish Tiwari uses AI to research problems, explore design directions and refine interfaces.";
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".aw-title-line span", { yPercent: 100, duration: .8, stagger: .12, ease: "power3.out" });
      gsap.utils.toArray("[data-aw-reveal]", page.current).forEach((target) => {
        gsap.from(target, { opacity: .55, y: 16, duration: .55, scrollTrigger: { trigger: target, start: "top 93%" } });
      });
      gsap.utils.toArray("[data-aw-path]", page.current).forEach((path) => {
        gsap.fromTo(path, { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: path.ownerSVGElement, start: "top 96%", end: "bottom 68%", scrub: .25 },
        });
      });
      gsap.utils.toArray("[data-aw-insight]", page.current).forEach((insight) => {
        gsap.from(insight, { opacity: .45, y: 6, scrollTrigger: { trigger: insight.parentElement, start: "top 92%", end: "center 75%", scrub: .25 } });
      });
      gsap.from(".aw-exploration .aw-phone", { opacity: .48, y: 16, stagger: .16, duration: .55, scrollTrigger: { trigger: ".aw-explorations", start: "top 88%" } });
      gsap.from(".aw-decision", { opacity: .55, x: 8, stagger: .09, duration: .45, scrollTrigger: { trigger: ".aw-decisions", start: "top 88%" } });
    }, page.current);
    return () => media.revert();
  }, []);

  return <main className="ai-workflow" ref={page}>
    <section className="aw-section aw-hero" aria-labelledby="aw-title">
      <div className="aw-wrap aw-hero-layout">
        <header>
          <p className="aw-eyebrow">My AI Workflow</p>
          <h1 id="aw-title"><span className="aw-title-line"><span>More possibilities.</span></span><span className="aw-title-line"><span>Better decisions.</span></span></h1>
          <p className="aw-hero-description">From understanding problems to bringing ideas to life, I use AI to explore deeper, think broader and create better digital experiences.</p>
        </header>
        <WorkflowPath />
      </div>
      <ChapterArrow />
    </section>
    <ResearchChapter />
    <Explorations />
    <RefinedDesign />
    <CritiqueChapter />
    <section className="aw-section aw-close" aria-labelledby="aw-close-heading">
      <div className="aw-wrap" data-aw-reveal>
        <div className="aw-heading">
          <h2 id="aw-close-heading">Not just faster execution.<br />Better design solutions.</h2>
          <p>AI helps me explore deeper, think broader and discover better solutions for every design challenge.</p>
        </div>
        <PrimaryCTA label="Explore My Work" to={appRoutesConstants.myWork} arrow />
      </div>
    </section>
  </main>;
}
