import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            NEXORA<span>.</span>
          </a>

          <p>
            Transforming ambitious ideas into meaningful
            digital experiences through technology,
            creativity and innovation.
          </p>

          <div className="footer-socials">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">gh</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#services">Web Development</a>
          <a href="#services">App Development</a>
          <a href="#services">UI/UX Design</a>
          <a href="#services">AI Solutions</a>
          <a href="#services">Cloud Solutions</a>
          <a href="#services">Cybersecurity</a>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>Have a project in mind?</p>
          <a href="mailto:hello@nexoratechnologies.com">
            hello@nexoratechnologies.com
          </a>
          <a href="#contact" className="footer-cta">
            Let's Talk →
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Nexora Technologies.
          All rights reserved.
        </p>
        <span>Designed with creativity ✦</span>
      </div>
    </footer>
  );
}

export default Footer;
