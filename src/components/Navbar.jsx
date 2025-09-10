import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">🍲 Recipe Finder</Link>
      <Link to="/favorites" className="logo">❤️ Saved Recipes</Link>
    </nav>
  );
}

export default Navbar;
