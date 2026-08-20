import { useEffect, useState } from "react";

const Education = () => {
  return (
    <section className="education-section" id="education">

      <div className="education-container">

        {/* Section Heading */}
        <div className="education-heading">
          <span className="education-tag">MY JOURNEY</span>

          <h2>
            Education & <span>Qualifications</span>
          </h2>

          <p>
            My academic journey and the foundation that shaped my
            technical skills and career goals.
          </p>
        </div>


        {/* Education Timeline */}
        <div className="education-timeline">

          {/* BCA */}
          <div className="education-item">

            <div className="education-dot"></div>

            <div className="education-card">

              <div className="education-year">
                2023 - 2026
              </div>

              <div className="education-content">

                <div className="education-icon">
                  🎓
                </div>

                <div>
                  <h3>Bachelor of Computer Applications</h3>

                  <h4>BCA</h4>

                  <p>
                    Studied computer applications with a focus on
                    programming, web development, databases and
                    software development.
                  </p>

                  <div className="education-subjects">
                    <span>Java</span>
                    <span>Python</span>
                    <span>Web Development</span>
                    <span>DBMS</span>
                  </div>
                </div>

              </div>

            </div>

          </div>


          {/* 12th */}
          <div className="education-item">

            <div className="education-dot"></div>

            <div className="education-card">

              <div className="education-year">
                2021 - 2023
              </div>

              <div className="education-content">

                <div className="education-icon">
                  📚
                </div>

                <div>
                  <h3>Higher Secondary Education</h3>

                  <h4>Science — PCMB + IT</h4>

                  <p>
                    Completed higher secondary education with
                    Science and Information Technology, building
                    a strong foundation in mathematics and
                    computer science.
                  </p>

                  <div className="education-subjects">
                    <span>Physics</span>
                    <span>Chemistry</span>
                    <span>Mathematics</span>
                    <span>IT</span>
                  </div>
                </div>

              </div>

            </div>

          </div>


          {/* SSC */}
          <div className="education-item">

            <div className="education-dot"></div>

            <div className="education-card">

              <div className="education-year">
                2020 - 2021
              </div>

              <div className="education-content">

                <div className="education-icon">
                  🏫
                </div>

                <div>
                  <h3>Secondary School Certificate</h3>

                  <h4>SSC</h4>

                  <p>
                    Completed secondary education and developed
                    the academic foundation that led me toward
                    computer applications and technology.
                  </p>

                  <div className="education-subjects">
                    <span>Mathematics</span>
                    <span>Science</span>
                    <span>English</span>
                    <span>IT</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Education;