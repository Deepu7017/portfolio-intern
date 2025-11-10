import React from "react";
import "./App.css";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="App">
      <header className="header">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Deep Chandra Fulara
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          CSE Student | 3rd Semester | Government Polytechnic Chaunaliya
        </motion.p>
      </header>

      <section className="about">
        <motion.h2 initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          About Me
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          I'm a passionate Computer Science student exploring web development and modern frameworks like React.
          I enjoy creating clean, responsive, and beautiful websites that deliver great user experiences.
        </motion.p>
      </section>

      <section className="skills">
        <motion.h2 initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          Skills
        </motion.h2>
        <ul>
          {["HTML", "CSS", "JavaScript", "React JS", "Git & GitHub", "C / C++"].map((skill, index) => (
            <motion.li
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {skill}
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="projects">
        <motion.h2 initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          Projects
        </motion.h2>
        <div className="project">
          <motion.h3 whileHover={{ scale: 1.03 }}>Resume Website</motion.h3>
          <p>A personal resume website built using HTML, CSS, and JS.</p>
          <a href="https://deepu7017.github.io/resume-website/" target="_blank" rel="noreferrer">
            Visit Project →
          </a>
        </div>

        <div className="project">
          <motion.h3 whileHover={{ scale: 1.03 }}>Portfolio Website</motion.h3>
          <p>This portfolio is built with React and Framer Motion for smooth animations.</p>
        </div>
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>
          Email: <a href="mailto:deepchand@example.com">deepchand@example.com</a>
        </p>
        <p>
          GitHub:{" "}
          <a href="https://github.com/deepu7017" target="_blank" rel="noreferrer">
            deepu7017
          </a>
        </p>
      </section>

      <footer>
        <p>© 2025 Deep Chandra Fulara | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
