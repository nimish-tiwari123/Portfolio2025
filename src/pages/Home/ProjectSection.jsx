import { useEffect, useRef } from "react";
import { PrimaryCTA } from "../../components/common";
import { brevio, pachooMockup, linxed } from "../../assets/projects";
import { fullteam } from "../../assets/projects/ftact";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import FeaturedProjectCard from "./FeaturedProjectCard";
import "./style.css";

const featuredProjects = [
  {
    title: "Pachoo Ecosystem (Food Delivery App)",
    year: "2025–26",
    image: pachooMockup,
    path: appRoutesConstants.pachoo,
  },
  {
    title: "Brevio Storytelling Platform",
    year: "2025",
    image: brevio,
    path: appRoutesConstants.brevio,
  },
  {
    title: "Family Engagement Platform",
    year: "2026",
    image: linxed,
    path: appRoutesConstants.linxed,
  },
  {
    title: "Football Strategy & Analytics",
    year: "2025",
    image: fullteam,
    path: appRoutesConstants.ftact,
  },
];

const ProjectSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("featured-projects-revealed");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.16 });

    for (const element of sectionRef.current.querySelectorAll("[data-project-reveal]")) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="featured-projects"
      aria-labelledby="featured-projects-heading"
    >
      <header className="featured-projects-header" data-project-reveal>
        <p>My Projects</p>
        <h2 id="featured-projects-heading">My Latest Projects</h2>
      </header>

      <div className="featured-projects-grid">
        {featuredProjects.map((project) => (
          <FeaturedProjectCard key={project.path} {...project} data-project-reveal />
        ))}
      </div>

      <div className="featured-projects-footer" data-project-reveal>
        <PrimaryCTA label="View All Projects" to={appRoutesConstants.myWork} arrow />
      </div>
    </section>
  );
};

export default ProjectSection;
