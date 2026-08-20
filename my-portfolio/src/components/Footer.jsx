import { useEffect, useState } from "react";

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Footer Top */}
        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand">

            <h2>
              Parth<span>.</span>
            </h2>

            <p>
              Java Full Stack Developer passionate about building
              modern, scalable and user-friendly applications.
            </p>

          </div>


          {/* Quick Links */}
          <div className="footer-links">

            <h3>Quick Links</h3>

            <button onClick={() => scrollToSection("home")}>
              Home
            </button>

            <button onClick={() => scrollToSection("about")}>
              About
            </button>

            <button onClick={() => scrollToSection("skills")}>
              Skills
            </button>

            <button onClick={() => scrollToSection("education")}>
              Education
            </button>

            <button onClick={() => scrollToSection("contact")}>
              Contact
            </button>

          </div>


          {/* Connect */}
          <div className="footer-connect">

            <h3>Let's Connect</h3>

            <p>
              Have an opportunity or want to work together?
            </p>

            <a href="mailto:your-email@gmail.com">
              parthshinde1805@gmail.com
            </a>

            <div className="footer-socials">

              <a
                href="https://github.com/parthshinde1819"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                GH
              </a>

              <a
                href="https://www.linkedin.com/in/parth-shinde-1805d7p518/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                IN
              </a>

              <a
                href="https://www.instagram.com/parthshinde_2111/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                IG
              </a>

            </div>

          </div>

        </div>


        {/* Divider */}
        <div className="footer-divider"></div>


        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Parth Shinde. All rights reserved.
          </p>

          <p>
            Built with using React
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;