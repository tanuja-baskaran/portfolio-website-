import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
     return (
          <section id="about" className="about-section">
               <div className="container">
                    <motion.div
                         initial={{ opacity: 0 }}
                         whileInView={{ opacity: 1 }}
                         viewport={{ once: true }}
                         className="about-content"
                    >
                         <h2 className="section-title">About Me</h2>
                         <p className="about-text">
                              I am a <span className="highlight">Computer Science Engineering</span> student passionate about technology and learning new skills. I am interested in <span className="highlight">software development, AI, and data-related projects</span>, and I aim to grow professionally by working on real-world applications.
                         </p>
                    </motion.div>
               </div>
               <style>{`
                .about-section {
                    padding: 4rem 0;
                    margin: 2rem 0;
                }
                .about-content {
                    max-width: 800px;
                    margin: 0 auto;
                    text-align: center;
                }
                .about-text {
                    font-size: 1.1rem;
                    line-height: 1.8;
                    color: var(--text-secondary);
                    margin-bottom: 1.5rem;
                }
                .highlight {
                    color: var(--accent-secondary);
                    font-weight: 500;
                }
            `}</style>
          </section>
     );
};

export default About;
