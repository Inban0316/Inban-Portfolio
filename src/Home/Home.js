 import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'
import prf from './img2.jpg';
import pdf from './CV Resume inban.pdf';

const Home = () => {
  return (
    <div>
      {/* Navbar stays here */}
      <nav className="navbar">
        <div className="logo">Raaja Inban | Web Developer</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-text">
          <h1>Hello, I'm <span className="highlight">RAAJA INBAN S</span></h1>
          <p>
            I’m a passionate <b>Web Developer</b> who loves blending creativity with logic.
            From crafting pixel-perfect designs to writing efficient code, I enjoy building digital experiences that make an impact.
            When I’m not coding, you’ll find me exploring new tools, improving my problem-solving skills, and working on side projects.
          </p>
          <a href={pdf} download className="btn">View My Resume</a>
        </div>
        <div className="hero-image">
          <img src={prf} alt="profile" />
        </div>
      </header>
    </div>
  )
}

export default Home
