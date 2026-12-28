import ProjectBackLink from "../ProjectBackLink";

import { Card, Col, Container, Row, Image } from "react-bootstrap";

import {event, myTeam, parent, player, resultHome, tactics, fullteam} from "../../../assets/projects/ftact";
import {
  FiUsers,
  FiCalendar,
  FiBarChart2,
  FiTarget,
  FiAward,
  FiDollarSign,
  FiMessageCircle,
  FiFlag,
  FiVideo,
  FiLayers,
  FiActivity,
  FiCheckCircle,
  FiShield,
  FiZap,
} from "react-icons/fi";

import "./style.css";

const project = {
  title: "Sports Team Management Platform",
  year: "2025",
  heroImage: fullteam,

  description:
    "A connected sports management platform designed to bring managers, parents and players together through team coordination, match activities, performance tracking and player development.",

  overview:
    "A comprehensive sports ecosystem that simplifies how teams are managed, matches are organized and players develop. The platform brings managers, parents and players into one connected experience, offering dedicated tools for team operations, communication, performance insights and engagement.",

  industry: "Sports Technology",
  platform: ["Mobile App"],
  role: ["UI/UX Design", "Product Design"],
  tools: ["Figma"],
  timeline: "3 months",
  projectType: "Confidential Client Project (UK client)",

  responsibilities: [
    { title: "User Experience Design", icon: FiTarget },
    { title: "Interface Design", icon: FiLayers },
    { title: "Information Architecture", icon: FiActivity },
    { title: "Dashboard Design", icon: FiBarChart2 },
    { title: "Multi-Role Experience", icon: FiUsers },
    { title: "Design Consistency", icon: FiCheckCircle },
  ],

  features: [
    {
      title: "Team Management",
      description:
        "Managers can create teams, manage players, organize team activities and access centralized team information.",
      icon: FiUsers,
    },
    {
      title: "Match & Event Management",
      description:
        "Create events, manage match activities, go live during games and publish match results.",
      icon: FiCalendar,
    },
    {
      title: "Performance Analytics",
      description:
        "Track player statistics, team performance, achievements and match-related insights.",
      icon: FiBarChart2,
    },
    {
      title: "Tactics & Strategy",
      description:
        "Manage team tactics, explore formations and use guided tools to plan match strategies.",
      icon: FiTarget,
    },
    {
      title: "Parent Engagement",
      description:
        "Help parents stay connected with their children's activities, events, achievements and performance.",
      icon: FiShield,
    },
    {
      title: "Player Development",
      description:
        "Give players access to team updates, challenges, top performers and their team community.",
      icon: FiAward,
    },
  ],

  gallery: [
    {
      category: "Manager Dashboard",
      title: "Everything your team needs, in one place.",
      description:
        "A centralized management dashboard where managers can monitor team activities, view upcoming events, create polls, access team information and manage important updates.",

      image: resultHome,
    },

    {
      category: "Team Management",
      title: "Build and manage your team with confidence.",
      description:
        "A dedicated team management experience to create teams, manage player profiles, track team statistics and coordinate activities. Managers can also create challenges and manage team finances.",

      image: myTeam,
    },

    {
      category: "Match & Event Management",
      title: "Keep every match connected.",
      description:
        "A structured match management experience that allows managers to create events, go live during matches, publish results and keep team members updated on important activities.",

      image: event,
    },

    {
      category: "Tactics & Strategy",
      title: "Turn team strategy into action.",
      description:
        "A dedicated tactical workspace featuring formation planning, tactics management and a guided Tactics Wizard. Additional tools such as AI-powered interviews help support the team's management experience.",

      image: tactics,
    },

    {
      category: "Parent Experience",
      title: "Stay connected with your child's journey.",
      description:
        "A parent-focused experience where families can view their children's profiles, upcoming events, polls, achievements, awards and performance statistics.",

      image: parent,
    },

    {
      category: "Player Experience",
      title: "A connected space for every player.",
      description:
        "An engaging player experience featuring a team feed, top performers, player challenges and team information, helping players stay involved and connected with their sporting community.",

      image: player,
    },
  ],
};

function Ftact({ data = project }) {
  return (
    <main className="text-dark">

      {/* 01 — Hero */}
      <section className="py-5">
        <Container>
          <ProjectBackLink />
          <Row className="align-items-end gy-4 mb-4">
            <Col lg={8}>
              <div className="d-inline-flex align-items-center gap-2 bg-secondary-subtle rounded-pill px-3 py-2 small mb-3">
                <FiShield />
                Confidential Client Project
              </div>

              <h1 className="mb-3">
                {data.title}
              </h1>

              <p className="text-secondary mb-0 typography-hero-description" style={{ maxWidth: 720 }}>
                {data.description}
              </p>
            </Col>

            <Col lg={4} className="text-lg-end">
              <span className="text-secondary small">PROJECT PERIOD</span>
              <div className="typography-emphasis">{data.year}</div>
            </Col>
          </Row>

          <Image
            src={data.heroImage}
            alt={`${data.title} project preview`}
            fluid
            className="w-100 rounded-4"
            style={{
              maxHeight: 650,
              objectFit: "cover",
            }}
          />

        </Container>
      </section>


      {/* 02 — Overview */}
      <section className="py-5">
        <Container className="py-lg-4">

          <Row className="gy-4 mb-5">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"} <span className="custom-grey">01 / Project Overview</span> {"}"}
              </p>

              <h2 className="mt-3">
                About the Project
              </h2>
            </Col>

            <Col lg={8}>
              <p className="text-secondary mb-0 typography-section-description">
                {data.overview}
              </p>
            </Col>
          </Row>

          <div>
            <div className="mb-4">
              <span className="primary-ftact-color typography-eyebrow">
                THE DIGITAL ECOSYSTEM
              </span>

              <h3 className="mt-3 mb-2">
                Three roles. One connected sports ecosystem.
              </h3>

              <p className="text-secondary mb-0">
                Dedicated experiences designed around the needs of
                managers, parents and players.
              </p>
            </div>

            <Row className="g-3">
              {[
                {
                  title: "Manager Experience",
                  description:
                    "A comprehensive workspace to manage teams, players, matches, tactics, challenges and finances.",
                  icon: FiUsers,
                },
                {
                  title: "Parent Experience",
                  description:
                    "A connected experience to follow children's profiles, events, achievements and performance.",
                  icon: FiShield,
                },
                {
                  title: "Player Experience",
                  description:
                    "An engaging space to explore team updates, challenges, top performers and team activities.",
                  icon: FiAward,
                },
              ].map((item) => (
                <Col md={4} key={item.title}>
                  <Card className="border-0 rounded-4 h-100">
                    <Card.Body className="p-4">
                      <div className="card-icon-ft rounded-3 p-3 d-inline-flex">
                        <item.icon size={22} />
                      </div>

                      <h4 className="mt-4">
                        {item.title}
                      </h4>

                      <p className="text-secondary mb-0 typography-card-description">
                        {item.description}
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>

        </Container>
      </section>


      {/* 03 — Project Information */}
      <section className="py-5 bg-light">
        <Container>

          <p className="primary-ftact-color typography-eyebrow">
            {"{"} <span className="custom-grey">02 / Project Information</span> {"}"}
          </p>

          <h2 className="mb-4">
            Project at a glance
          </h2>

          <Row className="g-4">
            {[
              ["Industry", data.industry],
              ["Platform", data.platform?.join(", ")],
              ["My Role", data.role?.join(", ")],
              ["Tools", data.tools?.join(", ")],
              ["Timeline", data.timeline],
              ["Project Type", data.projectType],
            ].map(([label, value]) => (
              <Col xs={6} md={4} key={label}>
                <div className="border-top pt-3 h-100">
                  <div className="small text-secondary mb-2">
                    {label}
                  </div>
                  <div className="typography-emphasis">{value || "—"}</div>
                </div>
              </Col>
            ))}
          </Row>

        </Container>
      </section>


      {/* 04 — Contribution */}
      <section className="py-5 bg-custom-dark text-white">
        <Container>

          <Row className="gy-4 py-4">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"} <span className="text-light">03 / My Contribution</span> {"}"}
              </p>

              <h2 className="text-light">
                What I worked on
              </h2>

              <p className="text-white-50 mt-3">
                Contributing to a multi-role sports platform through
                thoughtful user experiences, structured information
                architecture and consistent interface design.
              </p>
            </Col>

            <Col lg={8}>
              <Row className="g-3">
                {data.responsibilities.map((item, index) => (
                  <Col sm={6} key={item.title}>
                    <div className="ftact-border rounded-4 px-4 py-3 h-100">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="primary-ftact-color d-block typography-small-heading typography-emphasis">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="text-light typography-card-heading">{item.title}</h3>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>

        </Container>
      </section>


      {/* 05 — Product Highlights */}
      <section className="py-5 bg-light">
        <Container>

          <p className="primary-ftact-color typography-eyebrow">
            {"{"} <span className="custom-grey">04 / Product Highlights</span> {"}"}
          </p>

          <h2 className="mb-3">
            More than just team management.
          </h2>

          <p className="text-secondary mb-5" style={{ maxWidth: 700 }}>
            The platform brings together essential sports operations,
            team coordination and player engagement into one
            connected digital experience.
          </p>

          <Row className="g-4">
            {data.features.map((feature) => (
              <Col md={6} lg={4} key={feature.title}>
                <Card className="h-100 border-0 shadow-sm rounded-4">
                  <Card.Body className="p-4">
                    <div className="card-icon-ft rounded-3 p-3 d-inline-flex mb-4">
                      <feature.icon size={22} />
                    </div>

                    <h3 className="typography-card-heading mb-3">
                      {feature.title}
                    </h3>

                    <p className="text-secondary mb-0 typography-card-description">
                      {feature.description}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

        </Container>
      </section>


      {/* 06 — Visual Showcase */}
      {data.gallery?.length > 0 && (
        <section className="py-5">
          <Container className="py-lg-4">

            <p className="primary-ftact-color typography-eyebrow">
              {"{"} <span className="custom-grey">05 / Visual Showcase</span> {"}"}
            </p>

            <h2 className="mb-5">
              A closer look at the experience.
            </h2>

            <div className="d-flex flex-column gap-5">

              {data.gallery.map((item, index) => (
                <Row
                  className="align-items-center gy-4"
                  key={index}
                >

                  {/* Showcase Image */}
                  <Col
                    lg={6}
                    xs={12}
                    className={`order-1 ${
                      index % 2 !== 0
                        ? "order-lg-1"
                        : "order-lg-2"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fluid
                      className="w-100 rounded-4 showcase-image"
                    />
                  </Col>

                  {/* Showcase Description */}
                  <Col
                    lg={6}
                    xs={12}
                    className={`order-2 ${
                      index % 2 !== 0
                        ? "order-lg-2 ps-lg-5"
                        : "order-lg-1"
                    }`}
                  >
                    <p className="primary-ftact-color typography-eyebrow">
                      {"{"} <span className="custom-grey">{item.category}</span> {"}"}
                    </p>

                    <h3 className="mt-3 mb-3">
                      {item.title}
                    </h3>

                    <p
                      className="text-secondary mb-0"
                      style={{
                        maxWidth: 500,
                      }}
                    >
                      {item.description}
                    </p>
                  </Col>

                </Row>
              ))}

            </div>

          </Container>
        </section>
      )}

    </main>
  );
}

export default Ftact;
