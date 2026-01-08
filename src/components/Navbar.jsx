import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="logo"
        >
          TB<span style={{color: 'var(--accent-color)'}}>.</span>
        </motion.h1>
        <ul className="nav-links">
          {['About', 'Projects', 'Skills', 'Contact'].map((item, index) => (
            <motion.li 
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </motion.li>
          ))}
        </ul>
      </div>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 1.5rem 0;
          backdrop-filter: blur(10px);
          background: rgba(10, 10, 10, 0.8);
          z-index: 1000;
          border-bottom: 1px solid var(--glass-border);
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
