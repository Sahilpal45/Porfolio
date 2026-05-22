import React from 'react';

const CodingProfiles = () => {
  const profiles = [
    {
      platform: 'LeetCode',
      username: 'Sahilpal45_',
      rating: 'Max Rating: 2090',
      badge: 'Knight (Top 1%)',
      url: 'https://leetcode.com/u/Sahilpal45_/' // Links to LeetCode profile
    },
    {
      platform: 'Codeforces',
      username: 'Sahilpal45',
      rating: 'Max Rating: 1427',
      badge: 'Specialist',
      url: 'https://codeforces.com/profile/Sahilpal45' // Links to Codeforces profile
    },
    {
      platform: 'CodeChef',
      username: 'sahilpal45',
      rating: 'Max Rating: 1707',
      badge: '3★',
      url: 'https://www.codechef.com/users/sahilpal45' // Links to CodeChef profile
    },
    {
      platform: 'AtCoder',
      username: 'sahilpal45',
      rating: 'Max Rating: 771',
      badge: '7 kyu',
      url: 'https://atcoder.jp/users/sahilpal45' // Base configuration structure
    }
  ];

  return (
    <section id="coding-profiles" className="section">
      <h2 className="section-title">Coding Profiles</h2>
      <div className="profiles-grid">
        {profiles.map((profile, index) => (
          <div key={index} className="profile-card">
            <h3>{profile.platform}</h3>
            <p className="profile-username">@{profile.username}</p>
            <div className="profile-stats">
              <span className="profile-badge">{profile.badge}</span>
              <span className="profile-rating">{profile.rating}</span>
            </div>
            
            {/* View Profile Link */}
            <a href={profile.url} target="_blank" rel="noreferrer" className="profile-link-btn">
              View Profile ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CodingProfiles;