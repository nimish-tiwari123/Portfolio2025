import { Link } from "react-router-dom";
import resume from "../../assets/Nimish_Tiwari_Resume.pdf";
import { PrimaryCTA } from "../../components/common";
import { appRoutesConstants } from "../../routes/appRoutesConstants";
import "./style.css";

const email = "nimish.tiwari0704@gmail.com";

export default function Footer() {
  return (
    <footer className="portfolio-footer" id="contact" aria-labelledby="footer-contact-heading">
      <div className="portfolio-footer__inner">
        <div className="portfolio-footer__contact">
          <h2 id="footer-contact-heading"><span>Have something in mind?</span> Let&apos;s talk.</h2>
          <PrimaryCTA
            className="portfolio-footer__cta"
            label="Email Me"
            href={`mailto:${email}`}
            arrow
          />
        </div>

        <nav className="portfolio-footer__links" aria-label="Footer">
          <div>
            <h3>Navigation</h3>
            <ul>
              <li><Link to={appRoutesConstants.home}>Home</Link></li>
              <li><Link to={appRoutesConstants.myWork}>Works</Link></li>
              <li><Link to={appRoutesConstants.aboutContact}>About</Link></li>
            </ul>
          </div>
          <div>
            <h3>Connect</h3>
            <ul>
              <li><a href="https://www.linkedin.com/in/nimish-tiwari-542146274/">LinkedIn</a></li>
              <li><a href="https://www.behance.net/nimishtiwari2">Behance</a></li>
            </ul>
          </div>
          <div>
            <h3>More</h3>
            <ul>
              <li><Link to={appRoutesConstants.aiWorkflow}>My AI Workflow</Link></li>
              <li><a href={resume} download>Download Resume</a></li>
            </ul>
          </div>
        </nav>

        <p className="portfolio-footer__copyright">© 2027 Nimish Tiwari</p>
      </div>
    </footer>
  );
}
