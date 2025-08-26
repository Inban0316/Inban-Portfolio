import React from 'react'
import './Contact.css'
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

const Contact = () => {
  return (
    <div> 
       <section className="contact">
      <div className="contact-box">
        <h2>Contact Me</h2>
        <p>
          Want to collaborate or have any queries? <b>Drop me a message,</b> and I’ll be happy to connect with you.
        </p>

        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="10" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        {/* Social Links */}
        <div className="social">
          <h3>Connect with me ⬇</h3>
          <div className="icons">
            <a href=" https://www.linkedin.com/in/raaja-inban-3933382a0/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href=" https://github.com/Inban0316" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/mr_inban_0016?utm_source=qr" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Contact