import ProjectBackLink from "../ProjectBackLink";

import { Card, Col, Container, Row, Image } from "react-bootstrap";
import { linxed } from "../../../assets/projects/projectPage";
import { mainHome, call, marketplace, socialFeed, portfolio, familyWeb  } from "../../../assets/projects/linxed";

import {
    FiBookOpen,
    FiBarChart2,
    FiUsers,
    FiMessageCircle,
    FiLayers,
    FiEye,
    FiTarget,
    FiLayout,
    FiTrendingUp,
    FiLock,
} from "react-icons/fi";

import "./style.css";

const project = {
    title: "Education Management Platform",
    year: "2026",
    heroImage:
        linxed,
    description:
        "A digital education platform designed to help parents stay informed about student progress, academic performance and important school-related information.",
    overview:
        "A connected education platform designed to bridge the gap between schools and parents. The experience focuses on making student performance, academic information and essential updates easier to access through a structured digital experience.",
    industry: "Education Technology",
    platform: ["Mobile App", "Web Application"],
    role: ["UI/UX Design", "Product Design"],
    tools: ["Figma"],
    timeline: "3 months",
    projectType: "Confidential Client Project (Hong Kong client)",

    responsibilities: [
        { title: "User Experience Design", icon: FiTarget },
        { title: "Interface Design", icon: FiLayout },
        { title: "Information Architecture", icon: FiLayers },
        { title: "Wireframing & Prototyping", icon: FiEye },
        { title: "Responsive Design", icon: FiUsers },
        { title: "Design Consistency", icon: FiTrendingUp },
    ],

    features: [
        {
            title: "Student Performance",
            description:
                "A structured experience for parents to understand student academic performance and progress.",
            icon: FiBarChart2,
        },
        {
            title: "Academic Information",
            description:
                "Organizing essential academic information into a clear and accessible digital experience.",
            icon: FiBookOpen,
        },
        {
            title: "Parent Experience",
            description:
                "An intuitive experience helping parents stay connected with their child's educational journey.",
            icon: FiUsers,
        },
        {
            title: "Information Accessibility",
            description:
                "Making relevant information easier to discover, understand and navigate.",
            icon: FiEye,
        },
        {
            title: "Structured Navigation",
            description:
                "Creating a clear information hierarchy to reduce complexity and improve navigation.",
            icon: FiLayers,
        },
        {
            title: "Digital Communication",
            description:
                "Supporting a connected experience between parents and the educational environment.",
            icon: FiMessageCircle,
        },
    ],
    gallery: [
  {
    category: "Home Dashboard",
    title: "Everything about your child, at a glance.",
    description:
      "A centralized dashboard where parents can stay updated on students' upcoming events, important activities and schedules.",
    image: mainHome,
  },
  {
    category: "AI Call Summary",
    title: "Important conversations, simplified.",
    description:
      "AI-generated call summaries help parents quickly review key discussion points, important updates and actionable insights.",
    image: call,
  },
  
  {
    category: "Marketplace",
    title: "Discover the right opportunities.",
    description:
      "Explore available service providers, browse their offerings and access relevant details to find suitable services.",
    image: marketplace,
  },
  {
    category: "Social Feed",
    title: "Stay connected with the community.",
    description:
      "A social feed where parents can explore updates, interact with shared content and stay connected with the wider community.",
    image: socialFeed,
  },
  {
    category: "Student Portfolio",
    title: "A visual view of student progress.",
    description:
      "A graphical overview of student performance, achievements and progress through structured insights and visual reports.",
    image: portfolio,
  },
  {
    category: "Family Web Experience",
    title: "The family experience, beyond mobile.",
    description:
      "An extended web experience that helps families access student information, manage activities and stay connected across devices.",
    image: familyWeb,
  },
],
};

function Linxed({ data = project }) {
    return (
        <main className="text-dark">

            {/* 01 — Hero */}
            <section className="py-5">
                <Container>
                  <ProjectBackLink />
                  <Row className="align-items-end gy-4 mb-4">
                        <Col lg={8}>
                            <div className="d-inline-flex align-items-center gap-2 bg-secondary-subtle rounded-pill px-3 py-2 small mb-3">
                                <FiLock />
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
                            <p className="primary-linxed-color typography-eyebrow">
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
                            <span className="primary-linxed-color typography-eyebrow">
                                THE DIGITAL EXPERIENCE
                            </span>

                            <h3 className="mt-3 mb-2">
                                Connecting parents with student progress
                            </h3>

                            <p className="text-secondary mb-0">
                                A structured digital experience built around
                                accessibility, information and academic visibility.
                            </p>
                        </div>

                        <Row className="g-3">
                            {[
                                {
                                    title: "Parent Experience",
                                    description:
                                        "An accessible experience for parents to explore and understand student information.",
                                    icon: FiUsers,
                                },
                                {
                                    title: "Performance Insights",
                                    description:
                                        "Structured presentation of academic performance and student progress.",
                                    icon: FiBarChart2,
                                },
                                {
                                    title: "Academic Information",
                                    description:
                                        "A clear and organized way to access relevant educational information.",
                                    icon: FiBookOpen,
                                },
                            ].map((item) => (
                                <Col md={4} key={item.title}>
                                    <Card className="border-0 rounded-4 h-100">
                                        <Card.Body className="p-4">
                                            <div className=" card-icon-custom rounded-3 p-3 d-inline-flex">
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

                    <p className="primary-linxed-color typography-eyebrow">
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
                            <p className="primary-linxed-color typography-eyebrow">
                                {"{"} <span className="text-light">03 / My Contribution</span> {"}"}
                            </p>

                                         <h2 className="text-light">What I worked on</h2>


                            <p className="text-white-50 mt-3">
                                Contributing to the product experience through
                                thoughtful structure, usability and visual design.
                            </p>
                        </Col>

                        <Col lg={8}>
                            <Row className="g-3">
                                {data.responsibilities.map((item, index) => (
                                    <Col sm={6} key={item.title}>
                                        <div className="linxed-border rounded-4 px-4 py-3 h-100">
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="primary-linxed-color d-block typography-small-heading typography-emphasis">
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


            {/* 05 — Highlights */}
            <section className="py-5 bg-light">
                <Container>

                    <p className="primary-linxed-color typography-eyebrow">
                        {"{"} <span className="custom-grey">04 / Product Highlights</span> {"}"}
                    </p>

                    <h2 className="mb-3">
                        Experience priorities
                    </h2>

                    <p className="text-secondary mb-5" style={{ maxWidth: 700 }}>
                        The design focuses on making educational information
                        more accessible, organized and easier for parents to understand.
                    </p>

                    <Row className="g-4">
                        {data.features.map((feature) => (
                            <Col md={6} lg={4} key={feature.title}>
                                <Card className="h-100 border-0 shadow-sm rounded-4">
                                    <Card.Body className="p-4">
                                        <div className=" card-icon-custom rounded-3 p-3 d-inline-flex mb-4">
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
            <p className="primary-linxed-color typography-eyebrow">
              {"{"} <span className="custom-grey"> 05 / Visual Showcase</span> {"}"}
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
                    <p className="primary-linxed-color typography-eyebrow">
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

export default Linxed;
