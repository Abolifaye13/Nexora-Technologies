
import React from "react";

function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            ✦ INNOVATE. CREATE. GROW.
          </span>

          <h1>
            Building Digital
            <span> Experiences</span>
            That Matter.
          </h1>

          <p>
            We help businesses transform their ideas into
            powerful digital solutions through technology,
            creativity and innovation.
          </p>

          <div className="hero-buttons">
            <a href="/services" className="primary-btn">
              Explore Services →
            </a>

            <a href="/portfolio" className="secondary-btn">
              View Our Work
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h2>50+</h2>
              <p>Projects Delivered</p>
            </div>

            <div>
              <h2>30+</h2>
              <p>Happy Clients</p>
            </div>

            <div>
              <h2>5+</h2>
              <p>Years Experience</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-icon">✦</div>
            <h2>Digital Innovation</h2>
            <p>Turning bold ideas into reality.</p>
            <div className="visual-line"></div>

            <div className="visual-bottom">
              <span>CREATIVE SOLUTIONS</span>
              <span>2026 ↗</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
