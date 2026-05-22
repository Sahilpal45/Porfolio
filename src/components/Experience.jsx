import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      <div className="experience-list">
        <div className="experience-card">
          <div className="experience-header">
            <h3>Technical Executive</h3> 
            <span className="experience-date">May 2026 - Present</span>
          </div>
          <h4 className="experience-company">Zenith - The Programming Club of MANIT</h4> 
          <p className="experience-location">Bhopal, Madhya Pradesh</p>
          {/* Added description bullet points */}
          <ul className="experience-description">
            <li>Mentoring college students and club members in Data Structures, Algorithms, and competitive programming strategies.</li>
            <li>Assisting in organizing institute-level coding contests, managing online judges, and designing algorithmic problem sets.</li>
            <li>Collaborating with a peer team to deliver technical workshops, fostering a strong coding and development culture across the campus.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;