import ProjectBackLink from "../ProjectBackLink";
import { Card, Col, Container, Image, Row } from "react-bootstrap";
import {
  FiUsers,
  FiGrid,
  FiTarget,
  FiAward,
  FiMessageCircle,
  FiShoppingBag,
  FiPlusCircle,
  FiUserPlus,
  FiPlayCircle,
  FiCheckCircle,
  FiLayers,
  FiSmartphone,
  FiMonitor,
  FiLock,
  FiZap,
} from "react-icons/fi";
import { ludo } from "../../../assets/projects/projectPage";

import {dashboard, achievement, chat, invitedMatch, publicMatch, mainLudo, shop} from "../../../assets/projects/ludo";


const project = {
  title: "Online Multiplayer Ludo Gaming Platform",
  year: "2026",
  heroImage: ludo,

  description:
    "An interactive multiplayer Ludo platform that brings players together through individual matches, team-based gameplay and social gaming experiences.",

  overview:
    "The platform is designed to make online Ludo more social and engaging. Players can explore public matches, join invitation-based games, create their own matches and participate in team-based gameplay. Alongside the core gaming experience, the platform brings together a player dashboard, team chat, achievements and an in-game shop.",

  industry: "Gaming & Entertainment",
  platform: ["Mobile Application"],
  role: ["UI/UX Design", "Product Design"],
  tools: ["Figma"],
  timeline: "—",
  projectType: "Confidential Product",

  responsibilities: [
    { title: "Product Experience Design", icon: FiTarget },
    { title: "Player Dashboard Design", icon: FiGrid },
    { title: "Match Discovery & Joining Flows", icon: FiUsers },
    { title: "Match Creation Experience", icon: FiPlusCircle },
    { title: "Team Gameplay Experience", icon: FiMonitor },
    { title: "Chat & Social Interaction", icon: FiMessageCircle },
    { title: "Achievements & Shop Interface", icon: FiAward },
    { title: "Consistent Mobile UI Design", icon: FiLayers },
  ],

  features: [
    {
      title: "Player Dashboard",
      description:
        "A central space that gives players an overview of their gaming activity and quick access to matches, teams, achievements and the in-game shop.",
      icon: FiGrid,
    },
    {
      title: "Public Matches",
      description:
        "Players can explore publicly available Ludo matches and join games that suit their preferences, making it easier to connect with other players.",
      icon: FiUsers,
    },
    {
      title: "Invited Matches",
      description:
        "A dedicated area for viewing received match invitations and joining private games with friends or other players.",
      icon: FiUserPlus,
    },
    {
      title: "Create a Match",
      description:
        "Players can set up their own matches and invite others to participate, giving them more control over how they organise a game.",
      icon: FiPlusCircle,
    },
    {
      title: "Team Matches",
      description:
        "Team-based gameplay allows players to participate as part of different teams, adding a collaborative dimension to the traditional Ludo experience.",
      icon: FiMonitor,
    },
    {
      title: "Team Chat",
      description:
        "A dedicated communication space helps team members exchange messages and stay connected during team-based activities.",
      icon: FiMessageCircle,
    },
    {
      title: "Achievements",
      description:
        "Players can review their accomplishments and gaming milestones, making their progress visible and encouraging continued participation.",
      icon: FiAward,
    },
    {
      title: "In-Game Shop",
      description:
        "A dedicated shop experience gives players a place to explore available in-game items and other game-related offerings.",
      icon: FiShoppingBag,
    },
  ],

  matchTypes: [
    {
      title: "Public Matches",
      description:
        "Discover open matches and join other players without needing a direct invitation.",
      icon: FiUsers,
      points: [
        "Explore available public games",
        "Review match information",
        "Join a match",
      ],
    },
    {
      title: "Invited Matches",
      description:
        "Access private matches through invitations received from friends or other players.",
      icon: FiLock,
      points: [
        "View received invitations",
        "Review match details",
        "Join an invited game",
      ],
    },
    {
      title: "Create a Match",
      description:
        "Set up a new match and invite other players to take part in the game.",
      icon: FiPlusCircle,
      points: [
        "Create a new match",
        "Organise the game",
        "Invite other players",
      ],
    },
    {
      title: "Team Matches",
      description:
        "Take part in team-based games and enjoy a more collaborative multiplayer experience.",
      icon: FiMonitor,
      points: [
        "Participate as a team",
        "Play against other teams",
        "Connect with teammates",
      ],
    },
  ],

  journey: [
    {
      step: "01",
      title: "Open the App",
      description:
        "Players enter the platform and access their dashboard to explore the available gaming sections.",
      icon: FiSmartphone,
    },
    {
      step: "02",
      title: "Choose a Match Type",
      description:
        "Explore public matches, check received invitations or choose to create a new match.",
      icon: FiGrid,
    },
    {
      step: "03",
      title: "Create or Join",
      description:
        "Select an available game or set up a match and invite other players to participate.",
      icon: FiUserPlus,
    },
    {
      step: "04",
      title: "Play with Others",
      description:
        "Participate in individual or team-based Ludo matches with other players on the platform.",
      icon: FiPlayCircle,
    },
    {
      step: "05",
      title: "Connect with Teammates",
      description:
        "Use team chat to communicate and stay connected with other members during team activities.",
      icon: FiMessageCircle,
    },
    {
      step: "06",
      title: "Track Your Progress",
      description:
        "Review achievements and explore the in-game shop as part of the wider gaming experience.",
      icon: FiAward,
    },
  ],

  benefits: [
    {
      title: "Social Gaming",
      description:
        "Brings players together through public games, private invitations, team matches and in-app communication.",
      icon: FiUsers,
    },
    {
      title: "Flexible Match Options",
      description:
        "Gives players different ways to participate, whether they want to join an open match, accept an invitation or create their own.",
      icon: FiGrid,
    },
    {
      title: "Connected Experience",
      description:
        "Combines gameplay, team interaction, achievements and an in-game shop within one mobile platform.",
      icon: FiZap,
    },
  ],

  gallery: [
  {
    category: "Player Dashboard",
    title: "Everything starts from one place.",
    description:
      "The player dashboard brings important gaming sections together, giving users quick access to matches, teams, achievements and the in-game shop. It acts as the central point for navigating the multiplayer experience.",
    image: dashboard,
  },
  {
    category: "Public Matches",
    title: "Discover games and join the action.",
    description:
      "The public matches experience allows players to explore available games and join other players. Clear match information helps users find and participate in multiplayer sessions.",
    image: publicMatch,
  },
  {
    category: "Invited Matches",
    title: "Play together through invitations.",
    description:
      "Players can view match invitations and join private games with friends or other players. The experience keeps invitation-based gameplay organised and easy to access.",
    image: invitedMatch,
  },
  
  {
    category: "Team Gameplay",
    title: "Make every move a team experience.",
    description:
      "Team matches introduce a collaborative way to enjoy Ludo. Players can participate as part of a team, compete against other teams and stay connected throughout the gaming experience.",
    image: mainLudo,
  },
  {
    category: "Team Chat",
    title: "Stay connected beyond the game.",
    description:
      "The team chat experience gives players a dedicated space to communicate with teammates, exchange messages and strengthen the social side of multiplayer gaming.",
    image: chat,
  },
  {
    category: "Achievements",
    title: "Celebrate progress and milestones.",
    description:
      "The achievements section highlights player accomplishments and gaming milestones, making progress easier to review and adding another layer to the overall experience.",
    image: achievement,
  },
  {
    category: "In-Game Shop",
    title: "Explore more within the game.",
    description:
      "The in-game shop provides a dedicated space where players can browse available game-related items and offerings as part of the wider Ludo platform.",
    image: shop,
  },
],
};

function Ludo({ data = project }) {
  return (
    <main className="text-dark">
      {/* 01 — Hero */}
      <section className="py-5">
        <Container>
          <ProjectBackLink />
          <Row className="align-items-end gy-4 mb-4">
            <Col lg={8}>
              <div className="d-inline-flex align-items-center gap-2 bg-secondary-subtle rounded-pill px-3 py-2 small mb-3">
                <FiMonitor />
                Multiplayer Gaming Platform
              </div>

              <h1 className="mb-3">{data.title}</h1>

              <p
                className="text-secondary mb-0 typography-hero-description"
                style={{ maxWidth: 760 }}
              >
                {data.description}
              </p>
            </Col>

            <Col lg={4} className="text-lg-end">
              <span className="text-secondary small">PROJECT YEAR</span>
              <div className="typography-emphasis">{data.year}</div>
            </Col>
          </Row>

          {data.heroImage && (
            <Image
              src={data.heroImage}
              alt={`${data.title} project preview`}
              fluid
              className="w-100 rounded-4"
              style={{
                maxHeight: 650,
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          )}
        </Container>
      </section>

      {/* 02 — Project Overview */}
      <section className="py-5">
        <Container className="py-lg-4">
          <Row className="gy-4 mb-5">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"} <span className="custom-grey">01 / Project Overview</span>{" "}
                {"}"}
              </p>
              <h2 className="mt-3">About the platform</h2>
            </Col>

            <Col lg={8}>
              <p className="text-secondary mb-0 typography-section-description">
                {data.overview}
              </p>
            </Col>
          </Row>

          <div className="mb-5">
            <div className="mb-4">
              <span className="primary-ftact-color typography-eyebrow">
                THE PLAYER JOURNEY
              </span>
              <h3 className="mt-3 mb-2">
                Find a match. Play together. Enjoy the game.
              </h3>
              <p className="text-secondary mb-0">
                The experience takes players from discovering or creating a
                match to playing, connecting with teammates and exploring their
                gaming progress.
              </p>
            </div>

            <Row className="g-3">
              {data.journey.map((item) => (
                <Col md={6} lg={4} key={item.step}>
                  <Card className="border-0 rounded-4 h-100">
                    <Card.Body className="p-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="card-icon-ft rounded-3 p-3 d-inline-flex">
                          <item.icon size={22} />
                        </div>
                        <span className="text-secondary">
                          {item.step}
                        </span>
                      </div>
                      <h4>{item.title}</h4>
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

      {/* 03 — Match Experiences */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="gy-4 mb-4">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"} <span className="custom-grey">02 / Match Experiences</span>{" "}
                {"}"}
              </p>
              <h2 className="mt-3">Different ways to play.</h2>
            </Col>
            <Col lg={8}>
              <p className="text-secondary mb-0 typography-section-description">
                The platform offers multiple ways for players to participate in
                games. They can discover open matches, join invitation-based
                games, create their own matches or take part in team-based
                gameplay.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {data.matchTypes.map((item) => (
              <Col md={6} key={item.title}>
                <Card className="border-0 rounded-4 h-100 shadow-sm">
                  <Card.Body className="p-4 p-lg-5">
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div className="card-icon-ft rounded-3 p-3 d-inline-flex">
                        <item.icon size={24} />
                      </div>
                      <span className="small text-secondary">
                        MATCH EXPERIENCE
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="text-secondary">{item.description}</p>
                    <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="d-flex align-items-start gap-2"
                        >
                          <FiCheckCircle className="mt-1 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 04 — Project Information */}
      <section className="py-5">
        <Container>
          <p className="primary-ftact-color typography-eyebrow">
            {"{"} <span className="custom-grey">03 / Project Information</span>{" "}
            {"}"}
          </p>
          <h2 className="mb-4">Project at a glance</h2>

          <Row className="g-4">
            {[
              ["Industry", data.industry],
              ["Product Type", "Online Multiplayer Gaming Platform"],
              ["Platform", data.platform?.join(", ")],
              ["My Role", data.role?.join(", ")],
              ["Tools", data.tools?.join(", ")],
              ["Timeline", data.timeline],
              ["Project Type", data.projectType],
            ].map(([label, value]) => (
              <Col xs={6} md={4} key={label}>
                <div className="border-top pt-3 h-100">
                  <div className="small text-secondary mb-2">{label}</div>
                  <div className="typography-emphasis">{value || "—"}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 05 — My Contribution */}
      <section className="py-5 bg-custom-dark text-white">
        <Container>
          <Row className="gy-4 py-4">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"} <span className="text-light">04 / My Contribution</span>{" "}
                {"}"}
              </p>
              <h2 className="text-light">What I worked on</h2>
              <p className="text-white-50 mt-3">
                My contribution focused on shaping the mobile product
                experience, structuring key player journeys and designing
                interfaces for multiplayer matches, team interaction and
                supporting gaming features.
              </p>
            </Col>

            <Col lg={8}>
              <Row className="g-3">
                {data.responsibilities.map((item, index) => (
                  <Col sm={6} key={item.title}>
                    <div className="ftact-border rounded-4 px-4 py-3 h-100">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="primary-ftact-color d-block typography-small-heading typography-emphasis">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <item.icon className="text-white-50" size={20} />
                      </div>
                      <h3 className="text-light typography-card-heading mb-0">{item.title}</h3>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 06 — Core Features */}
      <section className="py-5 bg-light">
        <Container>
          <p className="primary-ftact-color typography-eyebrow">
            {"{"} <span className="custom-grey">05 / Core Features</span>{" "}
            {"}"}
          </p>
          <h2 className="mb-3">
            More than a traditional Ludo experience.
          </h2>
          <p className="text-secondary mb-5" style={{ maxWidth: 760 }}>
            The platform combines multiplayer gameplay with social and
            progression-based features, giving players more ways to interact
            and stay engaged.
          </p>

          <Row className="g-4">
            {data.features.map((feature) => (
              <Col md={6} lg={4} key={feature.title}>
                <Card className="h-100 border-0 shadow-sm rounded-4">
                  <Card.Body className="p-4">
                    <div className="card-icon-ft rounded-3 p-3 d-inline-flex mb-4">
                      <feature.icon size={22} />
                    </div>
                    <h3 className="typography-card-heading mb-3">{feature.title}</h3>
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

      {/* 07 — Product Value */}
      <section className="py-5">
        <Container>
          <Row className="gy-4 mb-4">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"} <span className="custom-grey">06 / Product Value</span>{" "}
                {"}"}
              </p>
              <h2 className="mt-3">
                Designed around play and connection.
              </h2>
            </Col>
            <Col lg={8}>
              <p className="text-secondary mb-0 typography-section-description">
                By bringing match discovery, private invitations, team
                gameplay, communication and player achievements together, the
                platform creates a more connected experience around online
                Ludo.
              </p>
            </Col>
          </Row>

          <Row className="g-3">
            {data.benefits.map((item) => (
              <Col md={4} key={item.title}>
                <Card className="border-0 rounded-4 h-100">
                  <Card.Body className="p-4">
                    <div className="card-icon-ft rounded-3 p-3 d-inline-flex mb-4">
                      <item.icon size={22} />
                    </div>
                    <h3 className="typography-card-heading">{item.title}</h3>
                    <p className="text-secondary mb-0 typography-card-description">
                      {item.description}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 08 — Visual Showcase */}
      {data.gallery?.length > 0 && (
        <section className="py-5">
          <Container className="py-lg-4">
            <p className="primary-ftact-color typography-eyebrow">
              {"{"} <span className="custom-grey">07 / Visual Showcase</span>{" "}
              {"}"}
            </p>
            <h2 className="mb-3">A closer look at the experience.</h2>
            <p className="text-secondary mb-5" style={{ maxWidth: 720 }}>
              Explore the key screens and interactions designed across the
              multiplayer gaming experience.
            </p>

            <div className="d-flex flex-column gap-5">
              {data.gallery.map((item, index) => (
                <Row className="align-items-center gy-4" key={item.category}>
                  <Col
                    lg={6}
                    xs={12}
                    className={`order-1 ${
                      index % 2 !== 0 ? "order-lg-1" : "order-lg-2"
                    }`}
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fluid
                        className="w-100 rounded-4 showcase-image"
                      />
                    )}
                  </Col>

                  <Col
                    lg={6}
                    xs={12}
                    className={`order-2 ${
                      index % 2 !== 0 ? "order-lg-2 ps-lg-5" : "order-lg-1"
                    }`}
                  >
                    <p className="primary-ftact-color typography-eyebrow">
                      {"{"} <span className="custom-grey">{item.category}</span>{" "}
                      {"}"}
                    </p>
                    <h3 className="mt-3 mb-3">{item.title}</h3>
                    <p
                      className="text-secondary mb-0"
                      style={{ maxWidth: 520 }}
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

export default Ludo;
