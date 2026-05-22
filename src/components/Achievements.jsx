import React from 'react';

const Achievements = () => {
  const achievements = [
    "Secured Global rank of 1103 in ICPC Prelims 2025.",
    "Achieved Global Rank of 916 in Leetcode Weekly Contest 487 among 35K+ participants.",
    "Achieved Global Rank of 789 in Leetcode BiWeekly Contest 181 among 35K+ participants.",
    "Achieved Global Rank of 429 in Codechef Starters 235.",
    "Achieved Global rank of 1818 in Codeforces round 1084 (Div 3).",
    "Achieved 99.13 Percentile in JEE MAINS and Qualified JEE ADVANCED."
  ];

  return (
    <section id="achievements" className="section">
      <h2 className="section-title">Achievements</h2>
      <div className="achievements-box">
        <ul>
          {achievements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Achievements;