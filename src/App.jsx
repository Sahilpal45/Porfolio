import React from 'react';
import './index.css'; 
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education'; // New import
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CodingProfiles from './components/CodingProfiles';
import Achievements from './components/Achievements';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="container">
        <Hero />
        <Education /> {/* Added Education here */}
        <Experience />
        <Skills />
        <Projects />
        <CodingProfiles />
        <Achievements />
      </main>
      <Footer />
    </div>
  );
}

export default App;