import React from 'react';
import "./tech-stack.css";

function TechStack() {
  const techStack = [
    { id: 1, name: 'ReactJS', icon: 'fab fa-react', color: '#61DAFB' },
    { id: 2, name: 'NodeJS', icon: 'fab fa-node-js', color: '#339933' },
    { id: 3, name: 'React Native', icon: 'fab fa-react', color: '#61DAFB' },
    { id: 4, name: 'Logo', icon: 'fas fa-mobile-alt', color: '#02569B' },
    { id: 5, name: 'Ui/Ux Designs', icon: 'fas fa-robot', color: '#412991' }
  ];

  return (
    <div className="app">
      <section>
        <h2 style={{marginTop:"18px"}}>Our Tech Stack</h2>
        <p className="tech-description">
          Our robust tech stack comprises cutting-edge technologies such as React, Node.js, Ui/Ux, 
          React Native and Logo's. With React for dynamic front-end development, 
          Node.js for scalable server-side applications, Flutter/React Native for cross-platform mobile apps, 
          and OpenAI for advanced AI capabilities, we ensure top-notch performance and innovation in our solutions.
        </p>
        <div className="tech-grid">
          {techStack.map(tech => (
            <div 
              key={tech.id} 
              className="tech-card"
              style={{ '--hover-color': tech.color }}
            >
              <div className="tech-icon">
                <i className={tech.icon}></i>
              </div>
              <h3>{tech.name}</h3>
              <div className="card-hover-effect"></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TechStack;