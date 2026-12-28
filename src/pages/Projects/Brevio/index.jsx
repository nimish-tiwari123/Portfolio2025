import ProjectBackLink from "../ProjectBackLink";

import {
  Card,
  Col,
  Container,
  Image,
  Row,
} from "react-bootstrap";
import { point } from "../../../assets";
import { brevioSplash, streaming, educationalReels, shortFilms, myList, reel, dashboard, profile, scroll, streamingExperience, web } from "../../../assets/projects/brevio";
import "./style.css";
import { PrimaryCTA } from "../../../components/common";

const project = {
  title: "Brevio",
  category: "App & Web Design",
  year: "2025",
  caseStudyLink: "https://www.figma.com/proto/hHlE82fUJyNg5Ar1ziLkzk/Brevio-Project?node-id=1-3&t=wMEe9dIatnzBpeKC-0&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&hide-ui=1",
  description:
    "A digital storytelling platform bringing reels, films, series, educational content and meaningful community experiences together.",

  heroImage:
    brevioSplash,

  overview:
    "Brevio is a digital storytelling platform designed to bring diverse forms of content together in one engaging experience. From short-form videos and films to series and educational content, the platform encourages users to explore stories, discover ideas and engage with content that matters.",

  industry: "Media & Entertainment",

  platform: ["Mobile App", "Web"],

  role: ["UI/UX Design", "Visual Design"],

  tools: ["Figma"],

  timeline: "6 weeks",

  projectType: "Product Design",

  responsibilities: [
    "User interface design",
    "User experience design",
    "Information architecture",
    "Wireframing & prototyping",
    "Visual design",
    "Design consistency",
  ],

  contentTypes: [
    {
      number: "01",
      title: "Short Films",
      description:
        "Explore captivating short films that bring stories, creativity and emotions together in an immersive viewing experience.",
      image:
        shortFilms,
    },
    {
      number: "02",
      title: "Educational Reels",
      description:
        "Discover bite-sized educational content that makes learning new ideas, skills and knowledge engaging and accessible.",
      image:
        educationalReels,
    },
    {
      number: "03",
      title: "Streaming",
      description:
        "Enjoy a curated streaming experience featuring diverse content, stories and entertainment in one place.",
      image:
        streaming,
    },
    {
      number: "04",
      title: "Community Stories",
      description:
        "Connect with stories that inspire people, encourage community engagement and support meaningful initiatives.",
      image:
        myList,
    },
  ],

  principles: [
    {
      number: "01",
      title: "Content-first design",
      description:
        "Keep stories and content at the centre of the experience, allowing visuals to naturally attract attention.",
    },
    {
      number: "02",
      title: "Effortless discovery",
      description:
        "Make exploring different content formats intuitive, accessible and enjoyable.",
    },
    {
      number: "03",
      title: "Immersive experience",
      description:
        "Create a visually engaging experience that helps users focus on the stories they consume.",
    },
    {
      number: "04",
      title: "Connected community",
      description:
        "Encourage meaningful engagement through community-oriented experiences and support.",
    },
  ],

  gallery: [
    {
      category: "Content Discovery",
      title: "Explore content your way.",
      description:
        "Discover reels, films and content across multiple categories in one place.",
      image:
        reel,
    },
    {
      category: "Reels",
      title: "Stories in every scroll.",
      description:
        "A seamless short-form viewing experience built for quick discovery and engaging content.",
      image:
        scroll,
    },
    {
      category: "Streaming & Channels",
      title: "Watch. Explore. Follow.",
      description:
        "Stream content, explore channels and discover stories from creators you enjoy.",
      image:
        streamingExperience,
    },
    {
      category: "Profile & My List",
      title: "Your content. Your space.",
      description:
        "Manage your profile and save content to revisit whenever you want.",
      image:
        profile,
    },
    {
      category: "Web Experience",
      title: "Brevio beyond mobile.",
      description:
        "Bringing the content discovery and viewing experience to a seamless web interface.",
      image:
        web,
    },
    {
      category: "Admin Dashboard",
      title: "Control behind the content.",
      description:
        "A centralized admin experience for managing content and platform operations.",
      image:
        dashboard,
    },
  ],
};

function Brevio({ data = project }) {
  return (
    <main className="text-dark brevio-project">

      {/* 01 — Hero */}
      <section className="py-5">
        <Container>
          <ProjectBackLink />
          <Row className="align-items-end gy-4 mb-4">
            <Col lg={8}>

              <div className="availability-badge d-inline-flex align-items-center gap-2 mb-3 mb-md-4 typography-emphasis">
                <img src={point} alt="Available" />
                <span>Digital Content Platform</span>
              </div>

              <h1 className="mb-3">
                {data.title}
              </h1>

              <p
                className="text-secondary mb-4 typography-hero-description"
                style={{ maxWidth: 720 }}
              >
                {data.description}
              </p>
              <PrimaryCTA
                label="View Full Case Study"
                className="mt-3 mt-md-4"
                onClick={() => window.open(data.caseStudyLink, "_blank")}
              />


            </Col>

            <Col lg={4} className="text-lg-end">
              <span className="text-secondary small">
                PROJECT YEAR
              </span>

              <div className="typography-emphasis">
                {data.year}
              </div>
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

      {/* 01 — Overview */}
      <section className="py-5">
        <Container className="py-lg-4">

          <Row className="gy-4">

            <Col lg={4}>
              <p className="primary-brevio-color typography-eyebrow">
                {"{"} <span className="custom-grey"> 01 / Project Overview</span> {"}"}
              </p>


              <h2 className="mt-3">
                Stories worth discovering.
              </h2>
            </Col>

            <Col lg={8}>
              <p
                className="text-secondary mb-0 typography-section-description"
              >
                {data.overview}
              </p>
            </Col>

          </Row>

        </Container>
      </section>


      {/* 02 — Content Experience */}
      <section className="py-5 bg-light">
        <Container className="py-lg-4">
          <p className="primary-brevio-color typography-eyebrow">
            {"{"} <span className="custom-grey">02 / Content Experience</span> {"}"}
          </p>


          <h2 className="mb-3">
            More than just videos.
          </h2>

          <p
            className="text-secondary mb-5"
            style={{ maxWidth: 700 }}
          >
            Bringing multiple content formats together in a
            unified experience, giving users more ways to
            discover, learn and enjoy stories.
          </p>

          <Row className="g-4">

            {data.contentTypes.map((item) => (
              <Col md={6} key={item.number}>

                <Card className="h-100 border-0 rounded-4 overflow-hidden">

                  <Card.Img
                    variant="top"
                    src={item.image}
                    alt={item.title}
                    style={{
                      height: 300,
                      objectFit: "cover",
                    }}
                  />

                  <Card.Body className="p-4">

                    <div className="d-flex justify-content-between mb-4">
                      <span className="text-secondary small">
                        {item.number}
                      </span>

                      <span className="text-secondary small">
                        CONTENT CATEGORY
                      </span>
                    </div>

                    <Card.Title as="h3" className="typography-card-heading">
                      {item.title}
                    </Card.Title>

                    <Card.Text className="text-secondary mb-0 typography-card-description">
                      {item.description}
                    </Card.Text>

                  </Card.Body>

                </Card>

              </Col>
            ))}

          </Row>

        </Container>
      </section>

      {/* 03 — Project Information */}
      <section className="py-5 bg-light">
        <Container className="py-lg-4">
          <p className="primary-brevio-color typography-eyebrow">
            {"{"} <span className="custom-grey">03 / Project Information</span> {"}"}
          </p>


          <h2 className="mb-4">
            Project at a glance.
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

                  <div className="typography-emphasis">
                    {value || "—"}
                  </div>

                </div>

              </Col>

            ))}

          </Row>

        </Container>
      </section>

      {/* 04 — Design Approach */}
      <section className="py-5 design-approach-bg">
        <Container className="py-lg-4">

          <Row className="gy-4 mb-5">

            <Col lg={4}>
              <p className="primary-brevio-color typography-eyebrow">
                {"{"} <span className="custom-grey">04 / Design Approach</span> {"}"}
              </p>


              <h2 className="mt-3">
                Designed around the content.
              </h2>
            </Col>

            <Col lg={8}>
              <p className="text-secondary mb-0 typography-section-description">
                The design approach focuses on making content
                the centre of the experience. By balancing
                visual hierarchy, intuitive navigation and
                clear content presentation, the platform
                creates a consistent experience across
                different storytelling formats.
              </p>
            </Col>

          </Row>

          <Row className="g-4">

            {data.principles.map((item) => (
              <Col md={6} key={item.number}>

                <div className="border-top pt-4 h-100">

                  <span className="text-secondary small d-block mb-3">
                    {item.number}
                  </span>

                  <h3 className="typography-card-heading mb-3">
                    {item.title}
                  </h3>

                  <p className="text-secondary mb-0 typography-card-description">
                    {item.description}
                  </p>

                </div>

              </Col>
            ))}

          </Row>

        </Container>
      </section>


      {/* 05 — My Contribution */}
      <section className="py-5 bg-custom-dark">
        <Container className="py-lg-4">

          <Row className="gy-4">

            <Col lg={4}>
              <p className="primary-brevio-color typography-eyebrow">
                {"{"} <span className="text-light">05 / My Contribution</span> {"}"}
              </p>

              <h2 className="text-light">What I worked on</h2>


            </Col>

            <Col lg={8}>

              <Row className="g-3">

                {data.responsibilities?.map((item, index) => (
                  <Col sm={6} key={item}>

                    <div className="brevio-border rounded-4 p-3 h-100">

                      <span className="primary-brevio-color d-block mb-2 typography-small-heading typography-emphasis">
                        0{index + 1}
                      </span>

                      <span className="text-light">{item}</span>


                    </div>

                  </Col>
                ))}

              </Row>

            </Col>

          </Row>

        </Container>
      </section>


      {/* 06 — Visual Showcase */}
      {data.gallery?.length > 0 && (
        <section className="py-5">
          <Container className="py-lg-4">
            <p className="primary-brevio-color typography-eyebrow">
              {"{"} <span className="custom-grey"> 06 / Visual Showcase</span> {"}"}
            </p>


            <h2 className="mb-5">
              The experience in detail.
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
                    className={`order-1 ${index % 2 !== 0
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
                    className={`order-2 ${index % 2 !== 0
                      ? "order-lg-2 ps-lg-5"
                      : "order-lg-1"
                      }`}
                  >
                    <p className="primary-brevio-color typography-eyebrow">
                      {"{"} <span className="custom-grey"> {item.category}</span> {"}"}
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

export default Brevio;
