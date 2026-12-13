
import { Link } from "react-router-dom";
import "../styles/About.css";

const values = [
  {
    number: "01",
    icon: "💡",
    title: "Innovation",
    description:
      "We explore modern technologies to create smarter digital solutions.",
  },
  {
    number: "02",
    icon: "🤝",
    title: "Collaboration",
    description:
      "We believe great results come from teamwork and strong partnerships.",
  },
  {
    number: "03",
    icon: "🎯",
    title: "Excellence",
    description:
      "We focus on quality, reliability and continuous improvement.",
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Java",
  "Spring Boot",
  "Node.js",
  "CSS3",
  "HTML5",
  "Cloud",
];

function About() {
  return (
    <div className="about-page" id="about">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-label">WHO WE ARE</span>
          <h2>About <span>Nexora</span></h2>
          <p>
            We transform ambitious ideas into meaningful digital
            experiences through technology, creativity and innovation.
          </p>
        </div>

        <div className="about-hero-card">
          <span className="about-star">✦</span>
          <h3>Technology with Purpose</h3>
          <p>Creating possibilities for tomorrow.</p>
          <strong>NEXORA.</strong>
        </div>
      </section>

      <section className="about-story">
        <span className="section-label">OUR STORY</span>
        <h2>Turning Ideas Into <span>Digital Reality</span></h2>
        <p>
          Nexora Technologies is a fictional modern IT company concept
          focused on delivering innovative digital experiences for businesses.
        </p>
        <p>
          Our approach combines creative thinking, modern development
          practices and user-focused design to build meaningful technology solutions.
        </p>

        <div className="mission-vision">
          <div className="info-card">
            <h3>Our Mission</h3>
            <p>
              To make technology accessible and useful through reliable,
              creative and impactful digital solutions.
            </p>
          </div>

          <div className="info-card">
            <h3>Our Vision</h3>
            <p>
              To inspire a smarter digital future through innovation,
              collaboration and continuous learning.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <span className="section-label">WHAT DRIVES US</span>
        <h2>Our Core Values</h2>

        <div className="values-grid">
          {values.map((value) => (
            <div className="value-card" key={value.number}>
              <div className="value-top">
                <span>{value.icon}</span>
                <span>{value.number}</span>
              </div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-expertise">
        <span className="section-label">OUR EXPERTISE</span>
        <h2>Technology We Work With</h2>
        <div className="tech-list">
          {technologies.map((tech) => (
            <span className="tech-item" key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      <section className="about-contact">
        <span className="section-label">GET IN TOUCH</span>
        <h2>Let's Build Something Great</h2>
        <p>Have an idea? Let's discuss your next project.</p>
        <Link to="/contact" className="about-contact-btn">
          Let's Talk <span>↗</span>
        </Link>
      </section>
    </div>
  );
}

export default About;
