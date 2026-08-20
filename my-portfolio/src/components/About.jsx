function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="section-heading">
          <span className="section-number">01</span>

          <div>
            <p className="section-label">GET TO KNOW ME</p>
            <h2>
              About <span>Me</span>
            </h2>
          </div>
        </div>

        <div className="about-content">

          <div className="about-text">

            <p className="about-intro">
              I'm a <strong>Java Full Stack Developer</strong> passionate
              about building modern and reliable web applications.
            </p>

            <p>
              I recently completed my <strong>BCA</strong> and have been
              developing my skills across both backend and frontend
              technologies. My primary focus is Java, Spring Boot, REST APIs,
              React and MySQL.
            </p>

            <p>
              I enjoy understanding how applications work from end to end,
              from designing APIs and database structures to creating clean
              and responsive user interfaces.
            </p>

            <p>
              I'm currently focused on strengthening my development skills,
              gaining real-world experience and growing into a professional
              full stack developer.
            </p>

            <div className="about-actions">
              <a href="#contact" className="about-primary-btn">
                Let's Connect <span>→</span>
              </a>

              <a href="#skills" className="about-secondary-btn">
                My Skills
              </a>
            </div>

          </div>

          <div className="about-card-wrapper">

            <div className="about-card">

              <div className="about-card-top">
                <div className="profile-icon">
                  PS
                </div>

                <div>
                  <h3>Parth Shinde</h3>
                  <p>Java Full Stack Developer</p>
                </div>
              </div>

              <div className="about-divider"></div>

              <div className="about-details">

                <div className="detail-item">
                  <span className="detail-icon">⌘</span>
                  <div>
                    <span className="detail-label">Focus</span>
                    <strong>Full Stack Development</strong>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">☕</span>
                  <div>
                    <span className="detail-label">Backend</span>
                    <strong>Java & Spring Boot</strong>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">◈</span>
                  <div>
                    <span className="detail-label">Frontend</span>
                    <strong>React & JavaScript</strong>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">▣</span>
                  <div>
                    <span className="detail-label">Database</span>
                    <strong>MySQL</strong>
                  </div>
                </div>

              </div>

              <div className="about-status">
                <span className="about-status-dot"></span>
                Open to opportunities
              </div>

            </div>

          </div>

        </div>

        <div className="about-stats">

          <div className="about-stat">
            <span className="stat-number">BCA</span>
            <span className="stat-label">Graduate</span>
          </div>

          <div className="stat-line"></div>

          <div className="about-stat">
            <span className="stat-number">Full Stack</span>
            <span className="stat-label">Development</span>
          </div>

          <div className="stat-line"></div>

          <div className="about-stat">
            <span className="stat-number">Java</span>
            <span className="stat-label">Primary Language</span>
          </div>

          <div className="stat-line"></div>

          <div className="about-stat">
            <span className="stat-number">∞</span>
            <span className="stat-label">Learning Mindset</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;