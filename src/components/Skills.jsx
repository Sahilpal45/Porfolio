import React from 'react';

const Skills = () => {
  const skillCategories = [
    { title: 'Languages', skills: ['C++', 'C', 'HTML', 'CSS', 'JavaScript', 'Python'] },
    { title: 'Frameworks & Libraries', skills: ['React.js', 'Node.js', 'Express.js'] },
    { title: 'Databases & Tools', skills: ['MongoDB', 'MySQL', 'Git/GitHub', 'Postman'] },
    { title: 'Core Concepts', skills: ['Data Structures', 'Algorithms', 'OOP', 'DBMS'] }
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-card">
            <h3>{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;