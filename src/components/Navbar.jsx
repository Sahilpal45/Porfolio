import React, { useState, useEffect } from 'react';

const Navbar = () => {
  // 1. Change the default state to true so Dark Mode is active by default
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Effect to sync the body class with the isDarkMode state
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <div className="logo">Sahil Pal</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#coding-profiles">Profiles</a>
          <a href="#achievements">Achievements</a>
          
          {/* The toggle button now correctly shows "Light" when dark mode is on */}
          <button 
            className="theme-toggle-btn" 
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;