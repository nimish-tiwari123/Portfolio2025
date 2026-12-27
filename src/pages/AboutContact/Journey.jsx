const experience = [
  { company: "Advanced Web & Nextgen Solutions (AWNS)", role: "UI/UX Designer & Frontend Developer", dates: "March 2024 – May 2025", description: "I moved between user flows, visual design and responsive frontend implementation. Working on Pachoo’s delivery experience helped me see how decisions made in design carry through to a working product." },
  { company: "Infinity Genesis Techso Pvt. Ltd. (IGTechso)", role: "Associate UI/UX Designer", dates: "May 2025 – Present", description: "I turn requirements into flows and prototypes for SaaS, healthcare and sports products. I work with international clients, build reusable design systems and explore AI-assisted ideation and visual development." },
];

const statistics = [
  ["2.5+", "Years of design experience"],
  ["10+", "International client collaborations"],
  ["25+", "Projects completed"],
];

const industries = ["Healthcare", "SaaS", "Sports Technology", "Entertainment", "E-commerce", "Food & Grocery"];

function ExperienceStats() {
  return <dl className="about-stats" aria-label="Experience at a glance">
    {statistics.map(([value, label]) => <div className="about-stat" key={label}><dt className="typography-statistic"><span>{value}</span></dt><dd>{label}</dd></div>)}
  </dl>;
}

function ExperienceTimeline() {
  return <ol className="about-timeline" aria-label="Professional timeline">
    <li className="about-timeline-track" aria-hidden="true"><span /></li>
    {experience.map(({ company, role, dates, description }) => <li key={company} className="about-timeline-entry">
      <p className="typography-caption about-date">{dates}</p>
      <div className="about-timeline-copy"><h3 className="typography-card-heading">{role}</h3><p className="typography-emphasis">{company}</p><p>{description}</p></div>
    </li>)}
  </ol>;
}

export default function Journey() {
  return <section className="about-section about-journey" aria-labelledby="about-journey-title">
    <div className="about-wrap">
      <header className="about-section-heading" data-about-reveal>
        <p className="typography-eyebrow">My journey</p>
        <h2 id="about-journey-title">From writing code to designing experiences.</h2>
        <p className="typography-section-description">My background in development shapes the way I design — connecting creativity, usability and technical feasibility.</p>
      </header>
      <ExperienceStats />
      <ExperienceTimeline />
      <ul className="about-industries typography-caption" aria-label="Industries">{industries.map((industry) => <li key={industry}>{industry}</li>)}</ul>
    </div>
  </section>;
}
