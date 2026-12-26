import { Container, Row, Col, Card } from "react-bootstrap";
import { TbBrandOpenai } from "react-icons/tb";
import { FaGoogle } from "react-icons/fa";

import {
  figma,
  illustrator,
  photoshop,
  html,
  css,
  bootstrap,
  javascript,
  reactjs,
} from "../../assets/techstack";

import { point } from "../../assets";
import "./style.css";

const techItems = [
  { name: "Figma", icon: figma },
  {
    name: "ChatGPT",
    component: TbBrandOpenai,
    color: "#212121",
  },
  {
    name: "Google Stitch",
    component: FaGoogle,
    color: "#4285F4",
  },
  {
    name: "Adobe Premiere Pro",
    abbreviation: "Pr",
    background: "#00005B",
    color: "#9999FF",
  },
  {
    name: "Adobe After Effects",
    abbreviation: "Ae",
    background: "#00005B",
    color: "#9999FF",
  },
  { name: "Illustrator", icon: illustrator },
  { name: "Photoshop", icon: photoshop },
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "Bootstrap", icon: bootstrap },
  { name: "JavaScript", icon: javascript },
  { name: "React JS", icon: reactjs },
];

const TechStack = () => {
  return (
    <section id="ai-workflow" className="py-5 bg-light techstack-section">
      <Container>
        <Row className="align-items-center py-md-5">

          {/* Left Side Title */}
          <Col md={4} className="mb-4 mb-md-0">
            <p className="d-flex gap-2 fs-5 text-secondary satoshi-font">
              <img src={point} alt="" />
              Tools & Skills
            </p>

            <h1 className="heading-hero fw-normal">
              My creative toolbox
            </h1>
          </Col>

          {/* Right Side Grid */}
          <Col md={8}>
            <Row className="g-4">
              {techItems.map((item) => {
                const Icon = item.component;

                return (
                  <Col xs={6} sm={4} md={4} key={item.name}>
                    <Card className="border-0 shadow-sm h-100 text-center p-3 rounded-4 tech-card">
                      <Card.Body className="d-flex flex-column align-items-center justify-content-center">

                        <div className="tech-icon-wrapper mb-3">

                          {item.icon ? (
                            <img
                              src={item.icon}
                              alt={item.name}
                              width="40"
                            />
                          ) : Icon ? (
                            <Icon
                              size={40}
                              color={item.color}
                            />
                          ) : (
                            <div
                              className="adobe-tech-icon"
                              style={{
                                backgroundColor: item.background,
                                color: item.color,
                              }}
                            >
                              {item.abbreviation}
                            </div>
                          )}

                        </div>

                        <Card.Text className="fw-medium satoshi-font mb-0">
                          {item.name}
                        </Card.Text>

                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default TechStack;