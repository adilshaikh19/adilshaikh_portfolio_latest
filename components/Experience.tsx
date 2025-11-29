import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE_DATA } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            <span className="text-accent font-mono text-3xl mr-4">01.</span>
            Experience
          </h2>
          <div className="h-1 w-24 bg-accent rounded"></div>
        </motion.div>

        <div className="relative border-l-2 border-white/10 ml-3 md:ml-6 space-y-16">
          {EXPERIENCE_DATA.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-background-primary border-2 border-white/20 group-hover:border-accent group-hover:scale-125 transition-all duration-300 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                <span className="absolute inset-0 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></span>
              </span>

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-text-primary group-hover:text-accent transition-colors duration-300">{exp.role}</h3>
                  <p className="text-text-secondary font-mono text-sm mt-1">{exp.company} | {exp.location}</p>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className="inline-block px-4 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-accent group-hover:bg-accent/10 group-hover:border-accent/30 transition-all duration-300">
                    {exp.duration}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-6 text-text-secondary text-sm md:text-base leading-relaxed">
                {exp.description.map((desc, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/50"></span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-background-surface/50 border border-white/5 rounded text-xs text-text-muted hover:text-accent hover:border-accent/30 transition-all duration-300 cursor-default hover:bg-background-surface">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;