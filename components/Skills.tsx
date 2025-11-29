import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 -z-10"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            <span className="text-accent font-mono text-3xl mr-4">02.</span>
            Technical Skills
          </h2>
          <div className="h-1 w-24 bg-accent rounded mx-auto md:mx-0"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-background-surface/40 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-accent/50 hover:bg-background-surface/60 transition-all duration-300 group shadow-lg hover:shadow-accent/5"
              >
                <div className="flex items-center space-x-4 mb-8">
                  <div className="p-3 bg-background-primary rounded-xl border border-white/10 group-hover:border-accent group-hover:text-accent transition-all duration-300 text-text-secondary group-hover:scale-110 shadow-inner">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-mono text-xl font-bold text-text-primary group-hover:text-white transition-colors">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-1.5 bg-background-primary/50 text-sm text-text-secondary rounded-full border border-white/5 group-hover:border-accent/20 group-hover:text-text-primary hover:!border-accent hover:!text-accent transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;