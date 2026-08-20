import { useEffect, useState } from "react";

const Skills = () => {
  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <span className="section-tag">MY EXPERTISE</span>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p>
            Technologies and tools I use to build modern, responsive
            and scalable applications.
          </p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-icon">☕</div>
            <h3>Java</h3>
            <p>Core Java, OOP, Collections & Exception Handling</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🌱</div>
            <h3>Spring Boot</h3>
            <p>REST APIs, MVC, Hibernate & Microservices</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚛</div>
            <h3>React.js</h3>
            <p>Components, Hooks, API Integration & UI Development</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🌐</div>
            <h3>HTML5</h3>
            <p>Semantic HTML & Modern Web Structure</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🎨</div>
            <h3>CSS3</h3>
            <p>Responsive Design, Flexbox, Grid & Animations</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">JS</div>
            <h3>JavaScript</h3>
            <p>ES6+, DOM, Events & API Integration</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🗄</div>
            <h3>MySQL</h3>
            <p>Database Design, Queries, Joins & CRUD Operations</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">Git</div>
            <h3>Git & GitHub</h3>
            <p>Version Control, Branching & Repository Management</p>
            <div className="skill-level">
              <span></span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Skills;