import { FiCheck, FiCode, FiLayers } from "react-icons/fi";
import { PrimaryCTA } from "../../components/common";
import portrait from "../../assets/nimish-tablet-portrait.png";
import pachooMockup from "../../assets/projects/pachoo/customerAppMockup.png";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import "./profile.css";

const processSteps = ["Understand the Problem", "Explore & Design", "Refine & Deliver"];
const experienceAreas = ["SaaS & Digital Products", "Mobile & Web Experiences", "Design + Frontend Knowledge"];

export default function ProfileSection() {
  return (
    <section className="profile-section" aria-labelledby="profile-heading">
      <div className="profile-grid">
        <article className="profile-card profile-intro">
          <div className="profile-intro-copy">
            <h2 id="profile-heading">Nimish Tiwari</h2>
            <p className="profile-role">UI/UX Design &amp; Product Design</p>
            <span className="profile-badge">Product Designer</span>
            <p>Turning ideas into useful digital products.</p>
            <p><strong>Designing with purpose. Building with understanding.</strong></p>
            <PrimaryCTA label="Explore My Work" to={appRoutesConstants.myWork} arrow />
          </div>
          <img className="profile-portrait" src={portrait} alt="Nimish Tiwari holding a tablet" loading="lazy" />
        </article>

        <article className="profile-card profile-light profile-process">
          <h3>3 steps behind every thoughtful design</h3>
          <ol className="profile-list">
            {processSteps.map((step) => (
              <li key={step}><FiCheck aria-hidden="true" />{step}</li>
            ))}
          </ol>
        </article>

        <article className="profile-card profile-light profile-experience">
          <FiLayers className="profile-emblem" aria-hidden="true" />
          <div>
            <h3><span className="profile-metric">2.5+</span> Years of Experience</h3>
            <ul className="profile-list">
              {experienceAreas.map((area) => (
                <li key={area}><FiCheck aria-hidden="true" />{area}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="profile-card profile-light profile-impact">
          <img src={pachooMockup} alt="Pachoo customer app screens" loading="lazy" />
          <h3><span className="profile-metric">10,000+</span> Product Downloads</h3>
          <p>I helped design Pachoo, a hyperlocal food delivery ecosystem that crossed 10,000 downloads.</p>
          <PrimaryCTA
            className="profile-case-link"
            label="View Pachoo case study"
            to={appRoutesConstants.pachoo}
            arrow
          />
          <p className="profile-project-count"><strong>22+ digital projects</strong> across SaaS, healthcare, food delivery, ecommerce and consumer applications.</p>
        </article>

        <article className="profile-card profile-code">
          <div className="profile-code-art" aria-hidden="true"><FiCode /></div>
          <h3>Design + Code</h3>
          <p className="profile-subtitle">Beyond the Interface</p>
          <p>Frontend development knowledge helps me understand how designs translate into real products.</p>
        </article>

        <article className="profile-card profile-workflow">
          <div className="profile-workflow-copy">
            <h3>Thoughtful design.<br />Smarter workflows.</h3>
            <p>I use AI to explore ideas, accelerate repetitive tasks and experiment with possibilities while keeping usability and design thinking at the center.</p>
            <PrimaryCTA label="Explore My AI Workflow" to="/#ai-workflow" arrow />
          </div>
        </article>
      </div>
    </section>
  );
}
