import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #4a148c, #1a237e)", // A deep purple to blue gradient
    padding: "1rem 2rem",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)", // More prominent shadow for depth
    fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    borderRadius: "8px", // Soft rounded corners
    margin: "1rem 0"
  };

  const linkStyle = {
    color: "#e8eaf6", // Lighter, more modern text color
    textDecoration: "none",
    margin: "0 1.5rem", // Increased space between links
    fontSize: "1.2rem", // Slightly larger font size
    fontWeight: "600",
    letterSpacing: "0.5px", // Subtle letter spacing
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.1)", // Text shadow for better readability
    transition: "color 0.3s ease", // Smooth transition for effects
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>
        Home
      </Link>
      <Link to="/dashboard" style={linkStyle}>
        Dashboard
      </Link>
      <Link to="/admin" style={linkStyle}>
        Admin Panel
      </Link>
    </nav>
  );
};

export default Navbar;