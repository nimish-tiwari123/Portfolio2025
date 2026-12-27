import { useState } from "react";
import { FiArrowRight, FiCheck, FiX } from "react-icons/fi";
import { decisions } from "./data";
import finalListing from "./images/store-final.png";
import "./chapters.css";

const stages = [
  ["Research", "#workflow-research"],
  ["Explore", "#explorations"],
  ["Decide", "#workflow-decide"],
  ["Refine", "#workflow-refine"],
];

export function WorkflowPath() {
  return <nav className="aw-workflow-path" aria-label="AI workflow chapters">
    <ol>{stages.map(([label, href]) => <li key={label}><a href={href}><span aria-hidden="true" />{label}</a></li>)}</ol>
    <svg viewBox="0 0 500 32" preserveAspectRatio="none" aria-hidden="true">
      <path className="aw-path-track" d="M62.5 16H474" vectorEffect="non-scaling-stroke" />
      <path d="M62.5 16H474" pathLength="1" data-aw-path vectorEffect="non-scaling-stroke" />
      <path d="m468 10 6 6-6 6" vectorEffect="non-scaling-stroke" />
    </svg>
  </nav>;
}

export function ChapterArrow() {
  return <svg className="aw-chapter-arrow" viewBox="0 0 24 72" aria-hidden="true">
    <path className="aw-path-track" d="M12 0v64" />
    <path d="M12 0v64l5-6m-5 6-5-6" pathLength="1" data-aw-path />
  </svg>;
}

function ChapterHeading({ id, stage, title, description }) {
  return <header className="aw-heading" data-aw-reveal>
    <p className="aw-eyebrow">{stage}</p>
    <h2 id={id}>{title}</h2>
    <p>{description}</p>
  </header>;
}

const research = [
  { capability: "Competitor analysis", question: "How can customers navigate a large grocery catalogue efficiently?", consideration: "Accessible categories" },
  { capability: "Product requirements", question: "What information matters when comparing grocery products?", consideration: "Clear product comparison" },
  { capability: "User journeys", question: "How can we reduce unnecessary navigation?", consideration: "Minimal navigation" },
  { capability: "UX patterns & potential pain points", question: "Which category navigation pattern fits frequent switching and quick purchases?", consideration: "Quick add-to-cart actions" },
];

export function ResearchChapter() {
  const [active, setActive] = useState(0);

  return <section className="aw-section aw-research-chapter" id="workflow-research" aria-labelledby="aw-research-heading">
    <div className="aw-wrap">
      <ChapterHeading id="aw-research-heading" stage="Understand" title="Better questions. Deeper understanding." description="Before designing, I use AI to understand the problem, challenge assumptions and explore the right direction." />
      <div className="aw-research-board">
        <header className="aw-research-brief" data-aw-reveal>
          <p className="aw-eyebrow">Grocery shopping · Illustrative example</p>
          <h3>How can customers browse categories, compare products and build a cart with fewer detours?</h3>
        </header>
        <div className="aw-research-labels" aria-hidden="true"><span>Questions I ask</span><span>Design considerations</span></div>
        {research.map(({ capability, question, consideration }, index) => <div className="aw-research-row" data-active={active === index} key={capability}>
          <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}><small>{capability}</small><span>{question}</span></button>
          <svg viewBox="0 0 120 26" preserveAspectRatio="none" aria-hidden="true">
            <path className="aw-path-track" d="M0 13h112" vectorEffect="non-scaling-stroke" />
            <path d="M0 13h112l-5-5m5 5-5 5" pathLength="1" data-aw-path vectorEffect="non-scaling-stroke" />
          </svg>
          <p data-aw-insight>{consideration}</p>
        </div>)}
      </div>
      <ChapterArrow />
    </div>
  </section>;
}

const feedback = [
  { title: "Improve visual hierarchy", area: "price", accepted: true, reason: "Price needs to be found in a quick scan.", outcome: "Give the selling price more weight than the original price." },
  { title: "Check touch target sizes", area: "quantity", accepted: true, reason: "Shoppers may adjust several items in one visit.", outcome: "Give the stepper buttons more room to tap." },
  { title: "Maintain consistent spacing", area: "grid", accepted: true, reason: "Aligned rows make pack sizes and prices easier to compare.", outcome: "Use the same spacing and price position across cards." },
  { title: "Simplify competing actions", area: "cart", accepted: false, reason: "Removing the cart shortcut would hide the next step during browsing.", outcome: "Keep the cart visible and make the product actions quieter." },
  { title: "Review empty and error states", area: "grid", accepted: true, reason: "An empty category needs a clear way forward.", outcome: "Pair the empty state with an action to clear filters." },
  { title: "Improve accessibility", area: "rail", accepted: true, reason: "Colour alone shouldn't tell shoppers which category is selected.", outcome: "Use a distinct border, text emphasis and a programmatically exposed selected state." },
];

export function CritiqueChapter() {
  const [active, setActive] = useState(0);
  const selected = feedback[active];
  const point = decisions.find(({ area }) => area === selected.area).point;

  function feedbackButton({ title, accepted }, index) {
    return <button type="button" className="aw-feedback" key={title} aria-pressed={active === index} onClick={() => setActive(index)}>
      {accepted ? <FiCheck aria-hidden="true" /> : <FiX aria-hidden="true" />}<span>{title}</span>
    </button>;
  }

  return <section className="aw-section aw-critique-chapter" id="workflow-refine" aria-labelledby="aw-critique-heading">
    <div className="aw-wrap">
      <ChapterArrow />
      <ChapterHeading id="aw-critique-heading" stage="Refine" title="A second perspective on every decision." description="I use AI to challenge my designs, identify potential inconsistencies and explore improvements that I might otherwise overlook." />
      <div className="aw-review-workspace" data-aw-reveal>
        <div className="aw-feedback-group" role="group" aria-label="Review layout and controls">{feedback.slice(0, 3).map(feedbackButton)}</div>
        <figure className="aw-phone">
          <img src={finalListing} alt="Grocery listing with category navigation, product cards and a floating cart" width="360" height="800" loading="lazy" decoding="async" />
          <svg className="aw-annotation" viewBox="0 0 360 800" aria-hidden="true">
            <circle cx={point[0]} cy={point[1]} r="7" />
          </svg>
        </figure>
        <div className="aw-feedback-group" role="group" aria-label="Review actions and states">{feedback.slice(3).map((item, index) => feedbackButton(item, index + 3))}</div>
      </div>
      <div className="aw-evaluation" key={selected.title} aria-live="polite">
        <div><small>AI suggestion</small><strong>{selected.title}</strong></div>
        <FiArrowRight aria-hidden="true" />
        <div><small>Human evaluation</small><strong className="aw-verdict" data-accepted={selected.accepted}>{selected.accepted ? <FiCheck /> : <FiX />}{selected.accepted ? "Accepted" : "Rejected as proposed"}</strong><p>{selected.reason}</p></div>
        <FiArrowRight aria-hidden="true" />
        <div><small>Design refinement</small><p>{selected.outcome}</p></div>
      </div>
    </div>
  </section>;
}
