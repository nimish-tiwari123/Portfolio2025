import ProjectBackLink from "../ProjectBackLink";
import { Card, Col, Container, Row, Image } from "react-bootstrap";
import {
  allSports, facility, myBooking, reviewBooking, home, slots
  
} from "../../../assets/projects/slate";
import {slate} from "../../../assets/projects/projectPage";
import {
  FiUsers,
  FiCalendar,
  FiBarChart2,
  FiTarget,
  FiAward,
  FiDollarSign,
  FiMapPin,
  FiSearch,
  FiClock,
  FiCheckCircle,
  FiCreditCard,
  FiSmartphone,
  FiGrid,
  FiLayers,
  FiActivity,
  FiShield,
  FiZap,
  FiArrowRight,
  FiMap,
  FiStar,
  FiRefreshCw,
} from "react-icons/fi";




const project = {
  title: "Sports Facility Discovery & Booking Platform",
  year: "2026",
  heroImage: slate,

  description:
    "A customer-focused sports platform that helps people discover sports facilities, explore activities, check slot availability, book their preferred time and manage bookings in one place.",

  overview:
    "The platform makes sports facility discovery and booking easier by bringing facility information, sports, availability, booking details and payments into one convenient experience. Customers use the app to find and book places to play, while facility owners use a connected management platform to manage their facilities, resources, schedules, customers and day-to-day operations.",

  industry: "Sports Technology",
  platform: ["Customer Mobile App"],
  role: ["UI/UX Design", "Product Design"],
  tools: ["Figma"],
  timeline: "1 month",
  projectType: "Confidential Product",

  responsibilities: [
    { title: "Product Experience Design", icon: FiTarget },
    { title: "User Journey & Booking Flow", icon: FiActivity },
    { title: "Information Architecture", icon: FiLayers },
    { title: "Mobile Interface Design", icon: FiSmartphone },
    { title: "Sports Discovery Experience", icon: FiSearch },
    { title: "Design Consistency", icon: FiCheckCircle },
  ],

  features: [
    {
      title: "Discover Sports Facilities",
      description:
        "Help users explore sports venues and find places to play. Facility listings can present useful details such as name, location, images, available sports and other information provided by the facility.",
      icon: FiMapPin,
    },
    {
      title: "Explore Different Sports",
      description:
        "Give users a clear way to browse sports such as badminton, padel, football, basketball and other activities supported by listed facilities.",
      icon: FiGrid,
    },
    {
      title: "Facility Details",
      description:
        "Present the information customers need before making a decision, including facility details, available sports, location, images and relevant booking information.",
      icon: FiLayers,
    },
    {
      title: "Date & Slot Availability",
      description:
        "Allow users to choose a date and review the available time slots for a selected facility or resource before proceeding with a booking.",
      icon: FiCalendar,
    },
    {
      title: "Simple Booking Journey",
      description:
        "Guide users through selecting a facility, sport, date and available slot, reviewing the booking details and confirming their reservation.",
      icon: FiCheckCircle,
    },
    {
      title: "Online Payments",
      description:
        "Provide a convenient payment step with a clear breakdown of the booking amount, applicable charges, total payable amount and payment status.",
      icon: FiCreditCard,
    },
    {
      title: "My Bookings",
      description:
        "Give users one place to review their booking information and keep track of upcoming, completed and past reservations.",
      icon: FiClock,
    },
    {
      title: "Booking Information",
      description:
        "Keep important reservation details easy to access, helping users check the facility, sport, selected date, time and booking status.",
      icon: FiActivity,
    },
    {
      title: "Connected Facility Operations",
      description:
        "Connect the customer booking experience with a facility management platform, where facility owners manage their facilities, resources, schedules, bookings and customers.",
      icon: FiRefreshCw,
    },
  ],

  ecosystem: [
    {
      title: "Customer Booking App",
      description:
        "Customers discover facilities, explore sports, check available slots, make bookings, complete payments and review their bookings.",
      icon: FiSmartphone,
      points: [
        "Discover sports facilities",
        "Explore available sports",
        "View facility information",
        "Check dates and available slots",
        "Book and pay online",
        "Review booking information",
      ],
    },
    {
      title: "Facility Management Platform",
      description:
        "Facility owners and their teams use the facility management platform to manage the operational side of their sports business and handle customer bookings.",
      icon: FiGrid,
      points: [
        "Manage facility information",
        "Manage courts and resources",
        "Manage schedules and availability",
        "Manage customer bookings",
        "Track customers and payments",
        "Review business performance",
      ],
    },
  ],

  journey: [
    {
      step: "01",
      title: "Discover",
      description:
        "Open the app and explore sports facilities available on the platform.",
      icon: FiSearch,
    },
    {
      step: "02",
      title: "Choose a Sport",
      description:
        "Select a preferred sport and explore facilities that offer it.",
      icon: FiTarget,
    },
    {
      step: "03",
      title: "Select a Facility",
      description:
        "Review facility information and choose the place that suits the user.",
      icon: FiMapPin,
    },
    {
      step: "04",
      title: "Choose a Slot",
      description:
        "Select a date and check the available time slots for the facility or resource.",
      icon: FiCalendar,
    },
    {
      step: "05",
      title: "Book & Pay",
      description:
        "Review the booking summary, confirm the reservation and complete payment.",
      icon: FiCreditCard,
    },
    {
      step: "06",
      title: "Get Ready to Play",
      description:
        "Access the booking details in My Bookings and visit the facility at the selected time.",
      icon: FiAward,
    },
  ],

  benefits: [
    {
      title: "For Players",
      description:
        "A more convenient way to find places to play, compare facility information, check availability and book a suitable slot.",
      icon: FiUsers,
    },
    {
      title: "For Facility Owners",
      description:
        "A digital customer booking channel connected to the operational tools available through the facility management platform.",
      icon: FiShield,
    },
    {
      title: "For the Sports Ecosystem",
      description:
        "A connected experience that brings customers and sports facilities together through discovery, booking and facility operations.",
      icon: FiZap,
    },
  ],

  gallery: [
    {
      category: "Discover Experience",
      title: "Find a place to play.",
      description:
        "The discovery experience helps users explore sports facilities and find suitable places to play. Facility information can help users understand what each venue offers before moving towards a booking.",
      image: home,
    },
    {
      category: "Sports Exploration",
      title: "Explore sports that match your interests.",
      description:
        "Users can browse the sports available on the platform, such as badminton, padel, football, basketball and other supported activities, then explore facilities offering their preferred sport.",
      image: allSports,
    },
    {
      category: "Facility Information",
      title: "Understand the facility before booking.",
      description:
        "A facility detail experience brings relevant venue information together, helping users review the location, sports and booking details before choosing a date and time.",
      image: facility,
    },
    {
      category: "Slot Selection",
      title: "Choose a time that works for you.",
      description:
        "Users can select a date and review available time slots for the selected facility or resource. Availability is intended to connect with the schedules managed by the facility through the facility management platform.",
      image: slots,
    },
    {
      category: "Booking & Payment",
      title: "Complete your booking with clarity.",
      description:
        "A structured booking and payment journey helps users review their selected facility, sport, date, time and payable amount before confirming the reservation.",
      image: reviewBooking,
    },
    {
      category: "My Bookings",
      title: "Keep every reservation within reach.",
      description:
        "The My Bookings area gives users a place to review their reservation information and keep track of upcoming, completed and past bookings.",
      image: myBooking,
    },
  ],
};

function Slate({ data = project }) {
  return (
    <main className="text-dark">
      {/* 01 — Hero */}
      <section className="py-5">
        <Container>
          <ProjectBackLink />
          <Row className="align-items-end gy-4 mb-4">
            <Col lg={8}>
              <div className="d-inline-flex align-items-center gap-2 bg-secondary-subtle rounded-pill px-3 py-2 small mb-3">
                <FiZap />
                Sports Discovery & Booking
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
                {"{"} <span className="custom-grey">01 / Project Overview</span>{" "}
                {"}"}
              </p>
              <h2 className="mt-3">About the app</h2>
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
                THE CORE EXPERIENCE
              </span>
              <h3 className="mt-3 mb-2">
                Discover a facility. Book a slot. Get ready to play.
              </h3>
              <p className="text-secondary mb-0">
                The product focuses on making the customer journey from sports
                discovery to facility booking clear and convenient.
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

      {/* 03 — Connected Ecosystem */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="gy-4 mb-4">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"}{" "}
                <span className="custom-grey">02 / Product Ecosystem</span>{" "}
                {"}"}
              </p>
              <h2 className="mt-3">Two products. One ecosystem.</h2>
            </Col>
            <Col lg={8}>
              <p className="text-secondary mb-0 typography-section-description">
                The customer app and facility management platform serve different users but are part of
                the same sports facility ecosystem. the app supports the
                customer-facing discovery and booking experience. Infinity
                Lineup supports facility owners with their day-to-day
                operations.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {data.ecosystem.map((item, index) => (
              <Col md={6} key={item.title}>
                <Card className="border-0 rounded-4 h-100 shadow-sm">
                  <Card.Body className="p-4 p-lg-5">
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div className="card-icon-ft rounded-3 p-3 d-inline-flex">
                        <item.icon size={24} />
                      </div>
                      <span className="small text-secondary">
                        {index === 0
                          ? "CUSTOMER-FACING PRODUCT"
                          : "FACILITY MANAGEMENT PRODUCT"}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="text-secondary">
                      {item.description}
                    </p>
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

      {/* 05 — Contribution */}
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
                Designing a customer-focused sports booking experience through
                clear user journeys, structured information architecture and
                consistent mobile interface design.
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

      {/* 06 — Product Highlights */}
      <section className="py-5 bg-light">
        <Container>
          <p className="primary-ftact-color typography-eyebrow">
            {"{"} <span className="custom-grey">05 / Product Features</span>{" "}
            {"}"}
          </p>
          <h2 className="mb-3">
            Everything needed for a smoother booking journey.
          </h2>
          <p className="text-secondary mb-5" style={{ maxWidth: 760 }}>
            The app brings the key steps of sports facility discovery and booking
            into one customer experience, from exploring a sport to reviewing
            reservation details.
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

      {/* 07 — Value */}
      <section className="py-5">
        <Container>
          <Row className="gy-4 mb-4">
            <Col lg={4}>
              <p className="primary-ftact-color typography-eyebrow">
                {"{"} <span className="custom-grey">06 / Product Value</span>{" "}
                {"}"}
              </p>
              <h2 className="mt-3">Built for both sides of the game.</h2>
            </Col>
            <Col lg={8}>
              <p className="text-secondary mb-0 typography-section-description">
                The app makes it easier for customers to find and book sports
                facilities. Its connection with the connected management platform also gives
                facility owners a digital way to manage the operational side
                of their business.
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

      {/* 08 — Visual Showcase
          Existing image imports are preserved. Replace these image assets
          with actual the app screens when they are available. */}
      {data.gallery?.length > 0 && (
        <section className="py-5">
          <Container className="py-lg-4">
            <p className="primary-ftact-color typography-eyebrow">
              {"{"} <span className="custom-grey">07 / Visual Showcase</span>{" "}
              {"}"}
            </p>
            <h2 className="mb-3">A closer look at the experience.</h2>
            <p className="text-secondary mb-5" style={{ maxWidth: 720 }}>
              Explore the key areas of the customer app journey. The current
              visual assets are retained from the original file and can be
              replaced with final final app screens.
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
                    <Image
                      src={item.image}
                      alt={item.title}
                      fluid
                      className="w-100 rounded-4 showcase-image"
                    />
                  </Col>

                  <Col
                    lg={6}
                    xs={12}
                    className={`order-2 ${
                      index % 2 !== 0 ? "order-lg-2 ps-lg-5" : "order-lg-1"
                    }`}
                  >
                    <p className="primary-ftact-color typography-eyebrow">
                      {"{"}{" "}
                      <span className="custom-grey">{item.category}</span>{" "}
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

export default Slate;
