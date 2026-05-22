import React from 'react';

const Hero = () => {
  return (
    <section id="about" className="section hero">
      <div className="hero-content">
        <h1>Hi, I'm <span>Sahil Pal</span></h1>
        <h2>Computer Science Undergraduate | Full-Stack Developer | Competitive Programmer</h2>
        
        <p>I am a highly motivated Computer Science undergraduate at Maulana Azad National Institute of Technology with a strong foundation in Data Structures, Algorithms, and Full-Stack Web Development. Passionate about problem-solving and software engineering, I have built MERN stack projects integrating AI technologies such as the Gemini API to create intelligent and user-focused applications.</p>
        <p>I am actively involved in competitive programming, achieving a Knight rating on LeetCode (Top 1%), Specialist on Codeforces, and 3★ on CodeChef. My strong analytical and coding skills are reflected through top global rankings in multiple programming contests, including ICPC Prelims and LeetCode contests.</p>
        <p>With hands-on experience in React.js, Node.js, Express.js, MongoDB, and REST API development, I enjoy building scalable and impactful applications. I am a quick learner, team player, and enthusiastic developer seeking opportunities to contribute to innovative software projects while continuously expanding my technical expertise.</p>

        <div className="hero-buttons">
          <a href="mailto:spal67277@gmail.com" className="btn btn-primary">Email Me</a>
          <a href="https://www.linkedin.com/in/sahil-pal-285720324" target="_blank" rel="noreferrer" className="btn btn-secondary">LinkedIn</a>
          <a href="https://github.com/Sahilpal45" target="_blank" rel="noreferrer" className="btn btn-secondary">Github</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;