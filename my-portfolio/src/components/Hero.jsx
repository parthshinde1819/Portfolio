import { useEffect, useState } from "react";

function Hero() {
  const roles = [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "React Developer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">

      {/* Background decorations */}
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-content">

          <div className="hero-badge">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="hero-intro">
            Hello, I'm
          </p>

          <h1>
            Parth <span>Shinde</span>
          </h1>

          <h2>
            <span className="role-text">
              {roles[roleIndex]}
            </span>
          </h2>

          <p className="hero-description">
            I build modern, scalable and user-focused web applications
            using Java, Spring Boot, React and modern web technologies.
          </p>

          <div className="hero-buttons">

            <a href="#skills" className="primary-btn">
              Explore My Skills
              <span>↓</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              Download Resume
              <span>↗</span>
            </a>

          </div>

          {/* Social links */}
          <div className="hero-socials">

            <a
              href="https://github.com/parthshinde1819"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <span>•</span>

            <a
              href="https://www.linkedin.com/in/parth-shinde-1805d7p518/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <span>•</span>

            <a
              href="#contact"
            >
              Contact
            </a>

          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="hero-visual">

          <div className="code-window">

            <div className="window-header">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <p>Parth.java</p>

            </div>

            <div className="code-content">

              <p>
                <span className="code-purple">public class</span>{" "}
                <span className="code-white">Developer</span>{" "}
                <span className="code-purple">{"{"}</span>
              </p>

              <p className="indent">
                <span className="code-purple">String</span>{" "}
                <span className="code-blue">name</span> ={" "}
                <span className="code-green">
                  "Parth Shinde"
                </span>;
              </p>

              <p className="indent">
                <span className="code-purple">String</span>{" "}
                <span className="code-blue">role</span> ={" "}
                <span className="code-green">
                  "Java Full Stack Developer"
                </span>;
              </p>

              <p className="indent">
                <span className="code-purple">boolean</span>{" "}
                <span className="code-blue">passionate</span> ={" "}
                <span className="code-orange">
                  true
                </span>;
              </p>

              <p className="indent">
                <span className="code-purple">String[]</span>{" "}
                <span className="code-blue">skills</span> = {"{"}
              </p>

              <p className="double-indent">
                <span className="code-green">
                  "Java"
                </span>
                ,
              </p>

              <p className="double-indent">
                <span className="code-green">
                  "Spring Boot"
                </span>
                ,
              </p>

              <p className="double-indent">
                <span className="code-green">
                  "React"
                </span>
                ,
              </p>

              <p className="double-indent">
                <span className="code-green">
                  "MySQL"
                </span>
              </p>

              <p className="indent">
                {"};"}
              </p>

              <p>
                <span className="code-purple">{"}"}</span>
              </p>

              <div className="code-cursor"></div>

            </div>

          </div>

          {/* Floating cards */}

          <div className="floating-card card-java">
            <span>☕</span>
            Java
          </div>

          <div className="floating-card card-react">
            <span>⚛</span>
            React
          </div>

          <div className="floating-card card-spring">
            <span>◆</span>
            Spring Boot
          </div>

        </div>

      </div>

      {/* Scroll indicator */}
      <a href="#about" className="scroll-indicator">
        <span></span>
        Scroll to explore
      </a>

    </section>
  );
}

export default Hero;