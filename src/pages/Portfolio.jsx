
import React, { useEffect, useState } from "react";
import "../styles/Portfolio.css";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web",
    description:
      "A modern online shopping platform with a seamless shopping experience.",
    icon: "🛒",
    tech: "React • CSS • JavaScript",
  },
  {
    id: 2,
    title: "Smart Banking App",
    category: "App",
    description:
      "A secure digital banking application with modern financial features.",
    icon: "🏦",
    tech: "React Native • Java",
  },
  {
    id: 3,
    title: "Creative Dashboard",
    category: "UI/UX",
    description:
      "A clean analytics dashboard with intuitive user interactions.",
    icon: "📊",
    tech: "Figma • UI Design",
  },
  {
    id: 4,
    title: "Business Website",
    category: "Web",
    description:
      "A professional business website with responsive layouts.",
    icon: "🌐",
    tech: "Figma • Prototyping",
  },
];

const categories = ["All", "Web", "App", "UI/UX"];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  // Close popup using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-heading">
        <span className="section-tag">OUR WORK</span>
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p>
          Explore some of our creative projects and
          digital solutions built with innovation.
        </p>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="portfolio-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              activeCategory === category
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {/* PROJECT CARDS */}
      <div className="portfolio-grid">
        {filteredProjects.map((project) => (
          <article className="portfolio-card" key={project.id}>
            <div className="project-visual">
              <span>{project.icon}</span>
              <small>
                PROJECT {String(project.id).padStart(2, "0")}
              </small>
            </div>

            <div className="project-info">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech}
              </div>

              <button
                type="button"
                className="project-details-btn"
                onClick={() => setSelectedProject(project)}
                aria-label={`View details for ${project.title}`}
              >
                View Details →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* PROJECT DETAILS POPUP */}
      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              autoFocus
            >
              ×
            </button>

            <span className="project-category">
              {selectedProject.category}
            </span>

            <h2 id="project-modal-title">
              {selectedProject.title}
            </h2>

            <p>{selectedProject.description}</p>

            <h3>Technologies Used</h3>
            <p>{selectedProject.tech}</p>

            <a
              href="#contact"
              onClick={() => setSelectedProject(null)}
            >
              Discuss a Similar Project →
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default Portfolio;
