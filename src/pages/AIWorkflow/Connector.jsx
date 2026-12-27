import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const branches = [
  "M 200 0 V 77 Q 200 99 222 99 H 578 Q 600 99 600 121",
  "M 600 0 V 121",
  "M 1000 0 V 77 Q 1000 99 978 99 H 622 Q 600 99 600 121",
];

const desktopOutlet = "M 600 121 V 190";

export default function Connector() {
  const connector = useRef(null);

  useLayoutEffect(() => {
    const root = connector.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const layout = root.querySelector("svg");
      const inputs = layout.querySelectorAll("[data-branch]");
      const outlet = layout.querySelector("[data-outlet]");
      const label = root.querySelector(".aw-merge-label");
      const arrow = layout.querySelector(".aw-arrow-tip");
      const finalScreen = root.closest("main").querySelector(".aw-final-screen");
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 91%", end: "bottom 63%", scrub: .25 },
      });
      timeline.fromTo(inputs, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .65, ease: "none" })
        .fromTo(outlet, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .28, ease: "none" })
        .fromTo(label, { opacity: 0 }, { opacity: 1, duration: .2 }, .65)
        .fromTo(arrow, { opacity: 0 }, { opacity: 1, duration: .1 }, .93)
        .fromTo(finalScreen, { opacity: .58, y: 8 }, { opacity: 1, y: 0, duration: .22, ease: "power2.out" }, .93);
    }, root);
    return () => media.revert();
  }, []);

  return <div className="aw-connector" ref={connector}>
    <svg viewBox="0 0 1200 212" preserveAspectRatio="none" aria-hidden="true">
      {branches.map((path) => <path key={path} d={path} className="aw-connector-track" vectorEffect="non-scaling-stroke" />)}
      <path d={desktopOutlet} className="aw-connector-track" vectorEffect="non-scaling-stroke" />
      {branches.map((path) => <path key={path} d={path} pathLength="1" data-branch vectorEffect="non-scaling-stroke" />)}
      <path d={desktopOutlet} pathLength="1" data-outlet vectorEffect="non-scaling-stroke" />
      <path d="m 594 194 6 8 6 -8" className="aw-arrow-tip" vectorEffect="non-scaling-stroke" />
    </svg>
    <span className="aw-merge-label">Evaluate &amp; Refine</span>
  </div>;
}
