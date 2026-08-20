import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink = `mailto:parthshinde1805@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* Heading */}
        <div className="contact-heading">
          <span className="contact-tag">GET IN TOUCH</span>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p>
            Have a project, opportunity, or just want to say hello?
            I'd love to hear from you.
          </p>
        </div>


        {/* Contact Content */}
        <div className="contact-content">

          {/* Left Side */}
          <div className="contact-info">

            <h3>Let's connect</h3>

            <p className="contact-description">
              I'm always open to discussing new projects, creative ideas,
              job opportunities, or anything related to technology.
            </p>


            {/* Email */}
            <div className="contact-info-item">

              <div className="contact-icon">
                ✉
              </div>

              <div>
                <span>Email</span>
                <a href="mailto:your-email@gmail.com">
                  parthshinde1805@gmail.com
                </a>
              </div>

            </div>


            {/* Location */}
            <div className="contact-info-item">

              <div className="contact-icon">
                📍
              </div>

              <div>
                <span>Location</span>
                <p>India</p>
              </div>

            </div>


            {/* Social Links */}
            <div className="contact-socials">

              <a
                href="https://github.com/parthshinde1819"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/parth-shinde-1805d7p518/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://www.instagram.com/parthshinde_2111/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>

            </div>

          </div>


          {/* Right Side - Form */}
          <div className="contact-form-wrapper">

            <form onSubmit={handleSubmit} className="contact-form">

              <div className="form-row">

                <div className="form-group">
                  <label>Your Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>


                <div className="form-group">
                  <label>Your Email</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>


              <div className="form-group">
                <label>Subject</label>

                <input
                  type="text"
                  name="subject"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>


              <div className="form-group">
                <label>Message</label>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>


              <button type="submit" className="contact-submit">
                Send Message
                <span>→</span>
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;