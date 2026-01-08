import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
     return (
          <section id="contact" className="contact-section">
               <div className="container">
                    <h2 className="section-title">Get In Touch</h2>
                    <div className="contact-content">
                         <p>Interested in working together or just want to say hi?</p>
                         <motion.a
                              href="mailto:tanujabhaskaran@gmail.com"
                              className="email-btn"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                         >
                              tanujabhaskaran@gmail.com
                         </motion.a>

                         <footer className="footer">
                              <p>© {new Date().getFullYear()} Tanuja Baskaran. All rights reserved.</p>
                         </footer>
                    </div>
               </div>
               <style>{`
                .contact-section {
                    padding: 4rem 0;
                    background: linear-gradient(180deg, var(--bg-color) 0%, #1a1a1a 100%);
                    text-align: center;
                }
                .contact-content p {
                    font-size: 1.2rem;
                    color: var(--text-secondary);
                    margin-bottom: 2rem;
                }
                .email-btn {
                    display: inline-block;
                    padding: 1rem 2rem;
                    border: 1px solid var(--accent-color);
                    color: var(--text-primary);
                    border-radius: 5px;
                    font-size: 1.2rem;
                    background: rgba(100, 108, 255, 0.1);
                }
                .email-btn:hover {
                    background: var(--accent-color);
                    color: white;
                }
                .footer {
                    margin-top: 4rem;
                    font-size: 0.9rem;
                    color: #555;
                }
            `}</style>
          </section>
     );
};

export default Contact;
