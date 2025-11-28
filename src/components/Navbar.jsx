import { Link } from "react-router-dom";
import React from "react";
export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>LinkDraft</h1>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/resume">Resume Builder</Link>
        </li>
        <li>
          <Link to="/post">Post Generator</Link>
        </li>
      </ul>
    </nav>
  );
}
