 import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";  // navigation bar
import Home from "./Home/Home";      // homepage
import About from "./About/About";    // about page
import Contact from "./Contact/Contact"; // contact page

function App() {
  return (
    <Router>
      {/* Navbar stays on every page */}
      <Navbar />

      {/* Page content changes without reload */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
