import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  Image,
  Row,
} from "react-bootstrap";
import { pachooSplash, customerAppMockup, restaurantAppMockup, deliveryAppMockup, admin} from "../../../assets/projects/index.js";
import { discovery, restaurant, tracking, customerShowcase, restaurantShowcase, dpShowcase} from "../../../assets/projects/pachoo";
import { point } from "../../../assets";

import { FaGooglePlay, FaApple } from "react-icons/fa";
import "./style.css";
const project = {
  title: "Pachoo",
  category: "App Design",
  year: "2025-26",
  description:
    "A hyperlocal food delivery ecosystem connecting customers, restaurants, and delivery partners.",
  heroImage:
    pachooSplash,
  overview:
    "Pachoo makes it easier for people in smaller towns and nearby villages to discover local restaurants and order food. The platform brings customers, restaurant partners, delivery partners, and administrators together in one connected ecosystem.",
  industry: "Food & Beverage",
  platform: ["iOS", "Android", "Web"],
  role: ["UI/UX Design", "Visual Design"],
  tools: ["Figma"],
  timeline: "1 Year",
  projectType: "Client Project",
  responsibilities: [
    "User interface design",
    "User experience design",
    "Wireframing and prototyping",
    "Visual design and UI consistency",
  ],
  features: [
    {
      title: "Restaurant Discovery",
      description:
        "Explore nearby restaurants and discover food options available in the local area.",
      image:
        discovery,
    },
    {
      title: "Simple Ordering",
      description:
        "Browse menus, add items to the cart, and place orders through a straightforward flow.",
      image:
        restaurant,
    },
    {
      title: "Order Tracking",
      description:
        "Follow order progress and stay informed from confirmation through delivery.",
      image:
        tracking,
    },
  ],
 gallery: [
  {
    category: "Customer App",
    src: customerShowcase,
    alt: "Customer app interface",
    title: "Customer Experience",
    description:
      "A simple interface helping customers discover restaurants, explore menus, and place orders effortlessly.",
  },
  {
    category: "Restaurant Partner App",
    src: restaurantShowcase,
    alt: "Restaurant app interface",
    title: "Restaurant Management",
    description:
      "An organized dashboard helping restaurant partners manage orders, menus, and daily operations efficiently.",
  },
  {
    category: "Delivery Partner App",
    src: dpShowcase,
    alt: "Delivery partner app interface",
    title: "Delivery Experience",
    description:
      "A streamlined experience for delivery partners to manage requests and complete deliveries smoothly.",
  },
],
 
};
// Reusable App Store Buttons
const AppStores = ({ playStoreUrl, appStoreUrl }) => (
  <div className="d-flex flex-wrap gap-2 mt-4">
    {playStoreUrl && (
      <Button
        variant="dark"
        href={playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="store-btn rounded-pill px-4 py-2 d-flex align-items-center gap-2"
      >
        <FaGooglePlay className="store-icon" />
        Google Play
      </Button>
    )}

    {appStoreUrl && (
      <Button
        variant="dark"
        href={appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="store-btn rounded-pill px-4 py-2 d-flex align-items-center gap-2"
      >
        <FaApple className="store-icon" />
        App Store
      </Button>
    )}
  </div>
);
// Reusable Platform Card
const PlatformCard = ({
  number,
  type,
  title,
  description,
  image,
  playStoreUrl,
  appStoreUrl,
  isAdmin = false,
}) => (
  <div className={`platform-card h-100 ${isAdmin ? "admin-platform" : ""}`}>
    <div className="platform-image">
      <img src={image} alt={`${title} preview`} />
    </div>

    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <span className="platform-number">{number}</span>
        <span className="platform-type">{type}</span>
      </div>

      <h4 className="fw-bold mb-3">{title}</h4>

      <p className="text-secondary mb-0">{description}</p>

      {isAdmin ? (
        <div className="admin-count mt-4">
          <h2 className="fw-bold mb-0 text-primary">900+</h2>
          <span>UI Screens Designed</span>
        </div>
      ) : (
        <AppStores
          playStoreUrl={playStoreUrl}
          appStoreUrl={appStoreUrl}
        />
      )}
    </div>
  </div>
);
function Pachoo({ data = project }) {
  

  const platforms = [
    {
      number: "01",
      type: "MOBILE APPLICATION",
      title: "Customer App",
      description:
        "Discover nearby restaurants, explore menus, place orders and track deliveries seamlessly.",
      image: customerAppMockup,

      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.pachoo&pcampaignid=web_share",
      appStoreUrl: "https://apps.apple.com/in/app/pachoo-food-delivery/id6777452251",
    },
    {
      number: "02",
      type: "MOBILE APPLICATION",
      title: "Restaurant Partner App",
      description:
        "Manage menus, receive orders, update order status and monitor restaurant operations.",
      image: restaurantAppMockup,

      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.pachoo.restaurantpartner&pcampaignid=web_share",
      appStoreUrl: "https://apps.apple.com/in/app/pachoo-restaurant-partner/id6787862234",
    },
    {
      number: "03",
      type: "MOBILE APPLICATION",
      title: "Delivery Partner App",
      description:
        "Accept delivery requests, manage assigned orders and complete deliveries efficiently.",
      image: deliveryAppMockup,

      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.pachoo.deliverypartner&pcampaignid=web_share",
      appStoreUrl: "",
    },
    {
      number: "04",
      type: "WEB APPLICATION",
      title: "Admin Panel",
      description:
        "Manage customers, restaurants, delivery partners, orders and overall platform operations.",
      image: admin,
      isAdmin: true,
    },
  ];
  return (
    <main className=" text-dark">
      {/* 01 — Hero */}
      <section className="py-5">
        <Container>
          <Row className="align-items-end gy-4 mb-4">
            <Col lg={8}>
            <div className="availability-badge d-inline-flex align-items-center gap-2 mb-3 mb-md-4 fw-semibold">
            <img src={point} alt="Available" />
            <span>Live Product</span>
          </div>
              
              <h1 className="display-3 fw-bold mb-3">{data.title}</h1>
              <p className="fs-5 text-secondary mb-0" style={{ maxWidth: 720 }}>
                {data.description}
              </p>
            </Col>
            <Col lg={4} className="text-lg-end">
              <span className="text-secondary small">PROJECT YEAR</span>
              <div className="fw-semibold">{data.year}</div>
            </Col>
          </Row>

          <Image
            src={data.heroImage}
            alt={`${data.title} project preview`}
            fluid
            className="w-100 rounded-4"
            style={{ maxHeight: 620, objectFit: "cover" }}
          />
        </Container>
      </section>


      {/* 02 — Project Overview & Ecosystem */}
      <section className="py-5 ">
        <Container className="py-lg-4">

          {/* Project Overview */}
          <Row className="gy-4 mb-5">
            <Col lg={4}>
            <p className="primary-pachoo-color fs-5">
                {"{"} <span className="custom-grey"> 01 / Project Overview</span> {"}"}
              </p>
             
              <h2 className="fw-bold mt-3">
                About the Project
              </h2>
            </Col>

            <Col lg={8}>
              <p className="fs-5 text-secondary mb-0">
                {data.overview}
              </p>
            </Col>
          </Row>

          {/* Four Platform Cards */}
          <Row className="g-4">
            {platforms.map((platform) => (
              <Col md={6} key={platform.number}>
                <PlatformCard {...platform} />
              </Col>
            ))}
          </Row>

        </Container>
      </section>

      {/* 03 — Project information */}
      <section className="py-5 bg-light">
        <Container>
           <p className="primary-pachoo-color fs-5">
                {"{"} <span className="custom-grey"> 02 / Project Information</span> {"}"}
              </p>
         
          <h2 className="fw-bold mb-4">Project at a glance</h2>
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
                  <div className="small text-secondary mb-2">{label}</div>
                  <div className="fw-semibold">{value || "—"}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 04 — Responsibilities */}
      <section className="py-5 bg-custom-dark">
        <Container>
          <Row className="gy-4 py-4">
            <Col lg={4}>
             <p className="primary-pachoo-color fs-5">
                {"{"} <span className="text-light">03 / My Contribution</span> {"}"}
              </p>
             
              <h2 className="text-light fw-medium">What I worked on</h2>
            </Col>
            <Col lg={8}>
              <Row className="g-3">
                {data.responsibilities?.map((item, index) => (
                  <Col sm={6} key={item}>
                    <div className="pachoo-border rounded-4 p-3 h-100">
                      <span className="primary-pachoo-color fs-5 fw-bold d-block mb-2">
                        0{index + 1}
                      </span>
                      <span className=" text-light">{item}</span>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 05 — Key features */}
      {data.features?.length > 0 && (
        <section className="py-5 bg-light">
          <Container>
             <p className="primary-pachoo-color fs-5">
                {"{"} <span className="custom-grey"> 04 / Highlights</span> {"}"}
              </p>
         
            <h2 className="fw-bold mb-4">Key features</h2>
            <Row className="g-4">
              {data.features.map((feature) => (
                <Col md={6} lg={4} key={feature.title}>
                  <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                    <Card.Img
                      variant="top"
                      src={feature.image}
                      alt={feature.title}
                      style={{ height: 220, objectFit: "cover" }}
                    />
                    <Card.Body className="p-4">
                      <Card.Title className="fw-bold">
                        {feature.title}
                      </Card.Title>
                      <Card.Text className="text-secondary mb-0">
                        {feature.description}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>
      )}

    {/* 06 — Design Showcase */}
{data.gallery?.length > 0 && (
  <section className="py-5">
    <Container className="py-lg-4">
 <p className="primary-pachoo-color fs-5">
                {"{"} <span className="custom-grey">  05 / Visual Showcase</span> {"}"}
              </p>
   

      <h2 className="fw-bold mb-5">Design showcase</h2>

      <div className="d-flex flex-column gap-5">

        {data.gallery.map((item, index) => (
          <Row
            className="align-items-center gy-4"
            key={index}
          >

            {/* Screen Mockup */}
            <Col
              lg={6}
              xs={12}
              className={`order-1 ${
                index % 2 !== 0 ? "order-lg-1 " : "order-lg-2"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt || `Project screen ${index + 1}`}
                fluid
                className="w-100 bg-faint-img rounded-4"
              />
            </Col>

            {/* Description */}
            <Col
              lg={6}
              xs={12}
              className={`order-2 ${
                index % 2 !== 0 ? "order-lg-2 ps-lg-5 " : "order-lg-1"
              }`}
            >
               <p className="primary-pachoo-color fs-6">
                {"{"} <span className="custom-grey"> {item.category}</span> {"}"}
              </p>
            

              <h3 className="fw-bold mt-3 mb-3">
                {item.title}
              </h3>

              <p
                className="text-secondary mb-0"
                style={{ maxWidth: 500, lineHeight: 1.8 }}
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

export default Pachoo;
