import React from 'react';

const Projects = () => {
  const projectList = [
    {
      title: 'AI Interview Preparation Planner',
      tech: 'React, Node.js, Express.js, MongoDB, Gemini API',
      description: 'Built a MERN-based web app that generates AI-powered interview questions and preparation plans. Integrated Gemini API to analyze user skills and provide a day-wise interview preparation roadmap. Implemented JWT authentication and stored user progress using MongoDB.',
      date: '2024 - Present',
      githubLink: 'https://github.com/Sahilpal45/Interview-AI-Project', // Replace with your exact GitHub link
      liveLink: 'https://interview-ai-project-three.vercel.app/' // Replace with your exact live link
    },
    {
      title: 'Weather App',
      tech: 'HTML, CSS, JavaScript, Weather API',
      description: 'Built a responsive weather forecasting web app using HTML, CSS, and JavaScript to display real-time weather information. Implemented error handling and secure HTTPS requests to ensure reliable API communication. Managed source code with GitHub and deployed the application on Vercel for live access.',
      date: '2024',
      githubLink: 'https://github.com/Sahilpal45/WeatherApp', // Replace with your exact GitHub link
      liveLink: 'https://weather-app-sigma-sandy.vercel.app/' // Replace with your exact live link
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-list">
        {projectList.map((proj, index) => (
          <div key={index} className="project-card">
            <div className="project-header">
              <h3>{proj.title}</h3>
              <span className="project-date">{proj.date}</span>
            </div>
            <p className="project-tech">{proj.tech}</p>
            <p className="project-description-text">{proj.description}</p>
            
            {/* Project Links Section */}
            <div className="project-links">
              <a href={proj.liveLink} target="_blank" rel="noreferrer" className="btn-link btn-live">
                Live Demo ↗
              </a>
              <a href={proj.githubLink} target="_blank" rel="noreferrer" className="btn-link btn-code">
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;