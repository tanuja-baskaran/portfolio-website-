import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
     return (
          <section className="hero">
               <div className="container hero-content">
                    <motion.div
                         initial={{ opacity: 0, y: 30 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ duration: 0.8 }}
                    >
                         <h2 className="subhead">Hello, I'm</h2>
                         <h1 className="name gradient-text">Tanuja Baskaran</h1>
                         <p className="role">Final Year CS Student & Web Developer</p>
                         <div className="buttons">
                              <a href="#projects" className="btn primary">View My Work</a>
                              <a href="#contact" className="btn secondary">Contact Me</a>
                         </div>
                    </motion.div>
               </div>
               <style>{`
        .hero {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding-top: 60px; /* Offset for navbar */
        }
        .subhead {
            font-size: 1.5rem;
            color: var(--text-secondary);
            font-weight: 400;
            margin-bottom: 0.5rem;
        }
        .name {
          font-size: 4rem;
          margin-bottom: 1rem;
          font-weight: 800;
        }
        .role {
          font-size: 1.2rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }
        .buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        .btn {
          padding: 0.8rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn.primary {
          background: var(--accent-color);
          color: white;
        }
        .btn.secondary {
          background: transparent;
          border: 2px solid var(--accent-color);
          color: white;
        }
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(100, 108, 255, 0.4);
        }
        @media (max-width: 768px) {
            .name { font-size: 2.5rem; }
        }
      `}</style>
          </section>
     );
};

export default Hero;
