import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Github, ExternalLink, X, ChevronRight, Layers, Code2 } from 'lucide-react';
import { PROJECTS_DATA } from '../constants';
import { ProjectItem } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background-secondary/30">
      {/* Background Elements */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            <span className="text-accent font-mono text-3xl mr-4">03.</span>
            Featured Projects
          </h2>
          <div className="h-1 w-24 bg-accent rounded"></div>
        </motion.div>

        {/* Modern Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              layoutId={`card-${project.title}`}
              key={index}
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer bg-background-surface border border-white/5 rounded-2xl overflow-hidden hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  layoutId={`image-${project.title}`}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-surface to-transparent opacity-60" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-background-primary/90 backdrop-blur-md text-xs font-mono text-accent border border-accent/30 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <motion.h3
                  layoutId={`title-${project.title}`}
                  className="text-2xl font-bold text-text-primary mb-2 group-hover:text-accent transition-colors"
                >
                  {project.title}
                </motion.h3>
                <p className="text-text-secondary text-sm line-clamp-3 mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div className="flex -space-x-2">
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-background-surface border border-white/10 flex items-center justify-center text-[10px] text-text-muted font-mono" title={tech}>
                        {tech.charAt(0)}
                      </div>
                    ))}
                    {project.tech.length > 3 && (
                      <div className="w-8 h-8 rounded-full bg-background-surface border border-white/10 flex items-center justify-center text-[10px] text-text-muted font-mono">
                        +{project.tech.length - 3}
                      </div>
                    )}
                  </div>
                  <span className="flex items-center text-accent text-sm font-medium group-hover:translate-x-1 transition-transform">
                    Details <ChevronRight size={16} className="ml-1" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Overlay - Portaled to body to avoid z-index issues */}
      {createPortal(
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-background-primary/90 backdrop-blur-md"
              />

              <motion.div
                layoutId={`card-${selectedProject.title}`}
                className="w-full max-w-5xl max-h-[90vh] bg-background-surface border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-accent text-white rounded-full transition-colors backdrop-blur-sm"
                >
                  <X size={24} />
                </button>

                {/* Left Side: Image & Gallery */}
                <div className="w-full md:w-1/2 bg-black/20 flex flex-col h-[40vh] md:h-auto overflow-y-auto custom-scrollbar">
                  <div className="relative h-64 md:h-80 shrink-0">
                    <motion.img
                      layoutId={`image-${selectedProject.title}`}
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-surface via-transparent to-transparent opacity-50 md:hidden" />
                  </div>

                  {/* Gallery Grid */}
                  {selectedProject.gallery && (
                    <div className="p-4 grid grid-cols-2 gap-2">
                      {selectedProject.gallery.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`Gallery ${idx}`}
                          className="w-full h-32 object-cover rounded-lg border border-white/5 hover:opacity-80 transition-opacity cursor-pointer"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Side: Content */}
                <div className="w-full md:w-1/2 p-8 overflow-y-auto custom-scrollbar flex flex-col h-[60vh] md:h-auto">
                  <div className="mb-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-mono rounded-full border border-accent/20">
                        {selectedProject.category}
                      </span>
                      {selectedProject.status && (
                        <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-xs font-mono rounded-full border border-yellow-500/20">
                          {selectedProject.status}
                        </span>
                      )}
                    </div>
                    <motion.h3
                      layoutId={`title-${selectedProject.title}`}
                      className="text-3xl md:text-4xl font-bold text-text-primary mb-4"
                    >
                      {selectedProject.title}
                    </motion.h3>
                    <p className="text-text-secondary leading-relaxed text-lg">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Features */}
                  {selectedProject.features && (
                    <div className="mb-8">
                      <h4 className="flex items-center text-white font-bold mb-3">
                        <Layers size={18} className="mr-2 text-accent" /> Key Features
                      </h4>
                      <ul className="space-y-2">
                        {selectedProject.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-sm text-text-secondary">
                            <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="mb-8">
                    <h4 className="flex items-center text-white font-bold mb-3">
                      <Code2 size={18} className="mr-2 text-accent" /> Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm text-text-primary font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="mt-auto flex space-x-4 pt-6 border-t border-white/10">
                    {selectedProject.links.github && (
                      <a
                        href={selectedProject.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium transition-all group"
                      >
                        <Github size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                        View Code
                      </a>
                    )}
                    {selectedProject.links.demo && (
                      <a
                        href={selectedProject.links.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center px-4 py-3 bg-accent hover:bg-accent-hover text-white rounded-lg font-medium transition-all shadow-lg shadow-accent/20 group"
                      >
                        <ExternalLink size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Projects;