import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
// Simple Icons usually resides in 'react-icons/si' or 'di'. I will stick to FontAwesome for consistency if possible, or generic code icon.
import { TbLetterC } from "react-icons/tb"; // Tabler Icons C

const skills = [
     { name: "Java", icon: <FaJava color="#ed8b00" /> },
     { name: "Python", icon: <FaPython color="#3776ab" /> },
     { name: "C", icon: <TbLetterC /> },
     { name: "HTML & CSS", icon: <FaHtml5 color="#e34f26" /> },
     { name: "JavaScript", icon: <FaJs color="#f7df1e" /> },
     { name: "React", icon: <FaReact color="#61dafb" /> },
];

const Skills = () => {
     return (
          <section id="skills" className="skills-section">
               <div className="container">
                    <h2 className="section-title">Technical Skills</h2>
                    <div className="skills-grid">
                         {skills.map((skill, index) => (
                              <motion.div
                                   className="skill-card"
                                   key={index}
                                   whileHover={{ scale: 1.05 }}
                                   initial={{ opacity: 0, y: 20 }}
                                   whileInView={{ opacity: 1, y: 0 }}
                                   viewport={{ once: true }}
                                   transition={{ delay: index * 0.1 }}
                              >
                                   <div className="icon">{skill.icon}</div>
                                   <h3>{skill.name}</h3>
                              </motion.div>
                         ))}
                    </div>
               </div>
               <style>{`
                .skills-section {
                    padding: 4rem 0;
                    background: var(--surface-color);
                }
                .section-title {
                    text-align: center;
                    font-size: 2.5rem;
                    margin-bottom: 3rem;
                    color: var(--text-primary);
                }
                .skills-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 2rem;
                }
                .skill-card {
                    background: var(--bg-color);
                    padding: 2rem;
                    border-radius: 15px;
                    text-align: center;
                    border: 1px solid var(--glass-border);
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                }
                .icon {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                }
                .skill-card h3 {
                    font-size: 1.1rem;
                    font-weight: 500;
                }
            `}</style>
          </section>
     );
};

export default Skills;
