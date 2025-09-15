// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';
// ✅ Use online placeholder image instead of local import
const profilePic = 'https://via.placeholder.com/100';

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="portfolio">
      {/* Header */}
      <header className="header">
        <div className="profile">
          <img src={profilePic} alt="Profile" className="profile-pic" />
          <div>
            <h1>V Ganeshan</h1>
            <p>Full Stack Developer | CSE Student | Athlete</p>
          </div>
        </div>
        <div className="clock">{time.toLocaleTimeString()}</div>
      </header>

      {/* About Section */}
      <section className="section">
        <h2>About Me <i className="fas fa-user"></i></h2>
        <p>
          Hi! I'm Ganeshan, a passionate developer from Tamil Nadu with a love for building web apps,
          solving coding challenges, and exploring new technologies.
        </p>
      </section>

      {/* Skills Section */}
      <section className="section">
        <h2>Skills <i className="fas fa-code"></i></h2>
        <div className="skills">
          <span>React</span>
          <span>JavaScript</span>
          <span>Python</span>
          <span>C++</span>
          <span>PHP</span>
          <span>MySQL</span>
          <span>DSA</span>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section">
        <h2>Projects <i className="fas fa-folder-open"></i></h2>
        <ul>
          <li><strong>🛒 Shopping Cart</strong> – React + Firebase</li>
          <li><strong>🩸 Blood Bank System</strong> – PHP + MySQL</li>
          <li><strong>📊 Question Paper Analyzer</strong> – Python + NLP</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section className="section">
        <h2>Contact <i className="fas fa-envelope"></i></h2>
        <p>Email: <a href="mailto:ganeshan@example.com">ganeshan@example.com</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/ganeshan" target="_blank" rel="noreferrer">linkedin.com/in/ganeshan</a></p>
      </section>
    </div>
  );
}

export default App;
