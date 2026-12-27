import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { FiArrowUpRight, FiCheck, FiCopy, FiMapPin } from "react-icons/fi";
import { PrimaryCTA } from "../../components/common";
import resume from "../../assets/Nimish_Tiwari_Resume.pdf";
import ContactForm from "./ContactForm";
import "./style.css";

const email = "nimish.tiwari0704@gmail.com";
const socials = [
  ["LinkedIn", "https://www.linkedin.com/in/nimish-tiwari-542146274/"],
  ["Behance", "https://www.behance.net/nimishtiwari2"],
  ["GitHub", "https://github.com/nimish-tiwari123"],
];

function CopyEmail() {
  const [feedback, setFeedback] = useState("");
  const resetTimer = useRef();

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copy() {
    clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Copied!");
    } catch {
      setFeedback("Couldn’t copy. You can select the address or open it in your email app.");
    }
    resetTimer.current = setTimeout(() => setFeedback(""), 2800);
  }

  return <div className="contact-email">
    <a href={`mailto:${email}`}>{email}</a>
    <button type="button" aria-label="Copy email address" onClick={copy}>{feedback === "Copied!" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}</button>
    <span className="contact-copy-feedback typography-caption" role="status">{feedback}</span>
  </div>;
}

function ContactDetails() {
  return <div className="contact-intro">
    <p className="typography-eyebrow">Contact</p>
    <h1 id="contact-title"><span>Let’s talk.</span></h1>
    <p className="typography-hero-description">Have a project in mind, a job opportunity or just want to say hello? I’d love to hear from you.</p>
    <div className="contact-details">
      <p className="contact-availability typography-caption">Available for full-time roles</p>
      <CopyEmail />
      <p className="contact-location"><FiMapPin aria-hidden="true" /> Indore, India</p>
      <ul className="contact-socials typography-navigation" aria-label="Professional profiles">
        {socials.map(([name, url]) => <li key={name}><a href={url}>{name} <FiArrowUpRight aria-hidden="true" /></a></li>)}
      </ul>
      <PrimaryCTA label="Download Resume" href={resume} download arrow className="contact-resume" />
    </div>
  </div>;
}

export default function Contact() {
  const page = useRef(null);

  useLayoutEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = "Contact Nimish Tiwari | UI/UX & Product Designer";
    if (description) description.content = "Get in touch with Nimish Tiwari about UI/UX design projects, job opportunities and collaborations.";
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("#contact-title span", { yPercent: 105, duration: .65, ease: "power3.out" });
      gsap.from(".contact-details > *", { opacity: 0, y: 8, duration: .42, stagger: .075, delay: .15 });
      gsap.from(".contact-card", { opacity: 0, y: 12, duration: .55, delay: .08, ease: "power2.out" });
    }, page.current);
    return () => media.revert();
  }, []);

  return <main className="contact-page" ref={page}>
    <section className="contact-layout" aria-labelledby="contact-title">
      <ContactDetails />
      <ContactForm />
    </section>
  </main>;
}
