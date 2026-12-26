import { createElement, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { FiArrowUpRight, FiCalendar, FiMapPin, FiMonitor, FiSmartphone } from "react-icons/fi";
import { Link } from "react-router-dom";
import dashboard from "../../assets/projects/brevio/client-story-dashboard.png";
import brevioLogo from "../../assets/projects/brevio/client-story-logo.svg";
import clientPhoto from "../../assets/projects/brevio/quiriat-miller.jpg";
import illustrativeAvatarOne from "../../assets/projects/brevio/illustrative-avatar-1.jpg";
import illustrativeAvatarTwo from "../../assets/projects/brevio/illustrative-avatar-2.jpg";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import "./client-stories.css";

gsap.registerPlugin(SplitText);

const brevioStory = {
  project: {
    name: "Brevio",
    path: appRoutesConstants.brevio,
    logo: brevioLogo,
    category: "Streaming & Entertainment Platform",
    description: "A unified streaming platform bringing educational content, entertainment, short films, series and reels together in one seamless digital experience.",
    preview: dashboard,
    details: [
      ["My role", "UI/UX Designer"],
      ["Platforms", "Web & Mobile"],
      ["Duration", "1 Month"],
    ],
  },
  client: {
    name: "Quiriat Miller",
    location: "Barcelona, Spain",
    fullLocation: "Barcelona, Catalonia, Spain",
    photo: clientPhoto,
    quote: "Working with Nimish has been a great experience. He really knows how to listen, understand what you need, and turn ideas into clean, thoughtful designs. Super reliable and always delivers on time, a true professional.",
  },
  contributions: [
    { value: "50+", label: "Mobile Screens Designed", Icon: FiSmartphone },
    { value: "100+", label: "Web Screens Designed", Icon: FiMonitor },
    { value: "1 Month", label: "Project Duration", Icon: FiCalendar },
  ],
};

function ProjectShowcase({ project }) {
  const body = useRef(null);
  const details = useRef(null);

  useLayoutEffect(() => {
    const bodyElement = body.current;
    const detailsElement = details.current;
    const measure = () => {
      bodyElement.style.setProperty("--story-details-height", `${detailsElement.offsetHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(detailsElement);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="story-card story-project">
      <h3><img className="story-project-logo" src={project.logo} alt={project.name} width="96" height="24" /></h3>
      <div className="story-project-body" ref={body}>
        <div className="story-project-copy" ref={details}>
          <p className="story-category">{project.category}</p>
          <p className="story-project-description">{project.description}</p>
          <dl className="story-project-details">
            {project.details.map(([label, detail]) => (
              <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </div>
        <Link className="story-preview" to={project.path} aria-label="View the Brevio case study">
          <img src={project.preview} alt="Brevio streaming dashboard with Continue Watching and Trending Now rows" width="1366" height="1507" loading="lazy" />
          <span className="story-preview-arrow" aria-hidden="true"><FiArrowUpRight /></span>
        </Link>
      </div>
    </article>
  );
}

function ClientTestimonial({ client }) {
  return (
    <figure className="story-card story-testimonial" aria-label="Client testimonial">
      <span className="story-quote-mark" aria-hidden="true">“</span>
      <blockquote><p data-story-quote>{client.quote}</p></blockquote>
      <figcaption className="story-client">
        <img src={client.photo} alt="" width="50" height="50" loading="lazy" data-story-credit />
        <div>
          <p className="story-client-name" data-story-credit>{client.name}</p>
          <p className="story-location" data-story-credit title={client.fullLocation}>
            <FiMapPin aria-hidden="true" />{client.location}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

function ProjectContributions({ contributions, clientPhoto }) {
  return (
    <article className="story-card story-contributions">
      <h3 className="story-collaboration">
        <span className="story-collaboration-avatars" aria-hidden="true">
          <img src={clientPhoto} alt="" width="32" height="32" loading="lazy" />
          <img src={illustrativeAvatarOne} alt="" width="32" height="32" loading="lazy" />
          <img src={illustrativeAvatarTwo} alt="" width="32" height="32" loading="lazy" />
        </span>
        <span>Designed for 10+ global clients</span>
      </h3>
      <ul className="story-stat-stack" role="list" aria-label="Brevio project metrics" tabIndex={0}>
        {contributions.map(({ value, label, Icon }) => (
          <li key={label}>
            <div className="story-stat">
              <p className="story-stat-copy"><strong>{value}</strong> {label}</p>
              <span className="story-stat-icon" aria-hidden="true">{createElement(Icon)}</span>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ClientStories() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!("IntersectionObserver" in window)) return;

      const header = section.querySelectorAll(".story-heading > *");
      const cards = section.querySelectorAll(".story-card");
      const quote = section.querySelector("[data-story-quote]");
      const credit = section.querySelectorAll("[data-story-credit]");
      const entrance = gsap.timeline({ paused: true, defaults: { ease: "power3.out", duration: .65 } });
      let split;
      let quoteTween;

      entrance
        .from(header, { opacity: 0, y: 16, stagger: .08 }, 0)
        .from(cards, { opacity: 0, y: 26, stagger: .12 }, .2)
        .from(credit, { opacity: 0, y: 8, stagger: .08 }, .85);

      const entranceObserver = new IntersectionObserver((entries, observer) => {
        const visible = entries.filter(({ isIntersecting }) => isIntersecting);
        for (const { target } of visible) {
          if (target === section) {
            entrance.play();
          } else {
            split = new SplitText(quote, { type: "lines", aria: "none" });
            quoteTween = gsap.from(split.lines, {
              opacity: 0,
              y: 9,
              duration: .55,
              delay: .32,
              stagger: .085,
              ease: "power3.out",
              onComplete: () => { split?.revert(); split = undefined; },
            });
          }
          observer.unobserve(target);
        }
      }, { threshold: .12 });
      entranceObserver.observe(section);
      entranceObserver.observe(quote);

      const motionObserver = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-story-visible", isIntersecting);
        }
      }, { threshold: .15 });
      const preview = section.querySelector(".story-preview");
      motionObserver.observe(preview);

      return () => {
        entranceObserver.disconnect();
        motionObserver.disconnect();
        preview.removeAttribute("data-story-visible");
        quoteTween?.kill();
        split?.revert();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section className="client-stories" ref={sectionRef} aria-labelledby="client-stories-heading">
      <header className="story-heading">
        <p className="story-eyebrow">Client Stories</p>
        <h2 id="client-stories-heading">Good design. Great collaborations.</h2>
        <p>Building meaningful digital experiences through thoughtful design and collaboration across borders.</p>
      </header>
      <div className="story-grid">
        <ProjectShowcase project={brevioStory.project} />
        <ClientTestimonial client={brevioStory.client} />
        <ProjectContributions contributions={brevioStory.contributions} clientPhoto={brevioStory.client.photo} />
      </div>
    </section>
  );
}
