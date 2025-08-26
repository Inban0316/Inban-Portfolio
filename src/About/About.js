import React from 'react'
import './About.css';
import img from './inban imgg.jpg'

const About = () => {
  return (
    <div>
          <section className="about">
      <div className="about-box">
        <div className="profile-pic">
          <img src={img} alt="Raaja Inban S" />
        </div>

        <h2>About Me</h2>
         

        <div className="info">
          <p><span>Name:</span> Raaja Inban S</p>
          <p><span>Age:</span> 19</p>
          <p><span>Education:</span> B.Tech Information Technology</p>
          <p><span>Email:</span> inban2005@example.com</p>
          <p><span>Phone:</span> +91 92421 45221</p>
          <p><span>Location:</span> Tamil Nadu, India</p>
        </div>
      </div>
    </section>
    </div>
  )
}

export default About