
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Services.css";

const services = [
  {
    icon: "💻",
    title: "Web Development",
    description: "Modern, responsive and high-performance websites built for your business.",
    number: "01"
  },
  {
    icon: "📱",
    title: "App Development",
    description: "Powerful mobile applications designed for seamless user experiences.",
    number: "02"
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Beautiful and intuitive interfaces that keep your users engaged.",
    number: "03"
  },
  {
    icon: "🤖",
    title: "AI Solutions",
    description: "Smart AI-powered solutions to automate and improve business operations.",
    number: "04"
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    description: "Scalable and reliable cloud infrastructure for growing businesses.",
    number: "05"
  },
  {
    icon: "🛡️",
    title: "Cybersecurity",
    description: "Advanced security solutions to protect your digital assets.",
    number: "06"
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <span className="section-tag">WHAT WE OFFER</span>
        <h2>Our <span>Services</span></h2>
        <p>
          We combine technology and creativity to deliver
          digital solutions that move businesses forward.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-top">
              <span className="service-icon">{service.icon}</span>
              <span className="service-number">{service.number}</span>
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <Link to="/contact" className="service-link">
              Explore Service <span>↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
