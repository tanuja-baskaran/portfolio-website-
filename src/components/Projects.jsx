import React from 'react';
import { motion } from 'framer-motion';

const projects = [
     {
          title: "Diabetes Prediction System",
          desc: "A Machine Learning application deployed with Streamlit that predicts diabetes likelihood based on medical records with high accuracy.",
          tags: ["Python", "Streamlit", "ML"]
     },
     {
          title: "Stock Management System",
          desc: "A comprehensive system to track inventory and manage stock efficiently using Java and MySQL database.",
          tags: ["Java", "MySQL", "Desktop App"]
     },
     {
          title: "Portfolio Website",
          desc: "A modern, advanced personal portfolio website built with React and various modern web technologies.",
          tags: ["React", "Vite", "Framer Motion"]
     }
];

const Projects = () => {
     return (
          <section id="projects" className="projects-section">
               <div className="container">
                    <h2 className="section-title">Featured Projects</h2>
                    <div className="projects-grid">
                         {projects.map((project, index) => (
                              <motion.div
                                   className="project-card"
                                   key={index}
                                   initial={{ opacity: 0, scale: 0.9 }}
                                   whileInView={{ opacity: 1, scale: 1 }}
                                   viewport={{ once: true }}
                                   transition={{ duration: 0.5 }}
                                   whileHover={{ y: -10 }}
                              >
                                   <h3>{project.title}</h3>
                                   <p>{project.desc}</p>
                                   <div className="tags">
                                        {project.tags.map((tag, i) => (
                                             <span key={i} className="tag">{tag}</span>
                                        ))}
                                   </div>
                              </motion.div>
                         ))}
                    </div>
               </div>
               <style>{`
        .projects-section {
            padding: 4rem 0;
            /* background: var(--bg-color); */
        }
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }
        .project-card {
            background: linear-gradient(145deg, #1e1e1e, #141414);
            padding: 2rem;
            border-radius: 16px;
            border: 1px solid var(--glass-border);
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .project-card h3 {
            margin-bottom: 1rem;
            color: var(--accent-color);
        }
        .project-card p {
            color: var(--text-secondary);
            margin-bottom: 1.5rem;
            font-size: 0.95rem;
        }
        .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .tag {
            background: rgba(255,255,255,0.05);
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-size: 0.8rem;
            color: var(--text-primary);
        }
      `}</style>
          </section>
     );
};

export default Projects;
