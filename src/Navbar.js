import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#222" }}>
      <Link to="/" style={{ margin: "0 10px", color: "white" }}>Home</Link>
      <Link to="/about" style={{ margin: "0 10px", color: "white" }}>About</Link>
      <Link to="/contact" style={{ margin: "0 10px", color: "white" }}>Contact</Link>
    </nav>
  );
}

export default Navbar;
