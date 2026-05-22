import React from 'react';

const Education = () => {
  const educationHistory = [
    {
      institution: 'Maulana Azad National Institute of Technology (MANIT)',
      degree: 'Bachelor of Technology in Computer Science',
      duration: 'August 2024 - May 2028',
      location: 'Bhopal, Madhya Pradesh',
      score: 'CGPA: 9.37 (Till 3rd Sem)'
    },
    {
      institution: 'Govt. Subhash Excellence School',
      degree: 'Class 12 (Higher Secondary)',
      duration: '2022 - 2024',
      location: 'Bhopal, Madhya Pradesh',
      score: 'Percentage: 93.8%'
    },
    {
      institution: 'Govt. Higher Secondary School Kitaha',
      degree: 'Class 10 (Secondary)',
      duration: '2020 - 2022',
      location: 'District - Satna, Madhya Pradesh',
      score: 'Percentage: 94.6%'
    }
  ];

  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      <div className="education-timeline">
        {educationHistory.map((edu, index) => (
          <div key={index} className="education-card">
            <div className="education-header">
              <h3>{edu.institution}</h3>
              <span className="education-date">{edu.duration}</span>
            </div>
            <p className="education-degree">{edu.degree}</p>
            <div className="education-footer">
              <span className="education-location">📍 {edu.location}</span>
              <span className="education-score">{edu.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;