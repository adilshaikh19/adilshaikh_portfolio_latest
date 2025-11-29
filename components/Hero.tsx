import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decor - Subtle Glows */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Text Content */}
        <div className="order-2 lg:order-1 flex flex-col space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <span className="h-[2px] w-12 bg-accent"></span>
            <span className="font-mono text-accent text-sm tracking-widest uppercase font-semibold">Available for work</span>
          </motion.div>

          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-text-primary"
            >
              Adil
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-text-primary via-accent-light to-text-primary bg-300% animate-gradient">
                Shaikh
              </span>
            </motion.h1>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg sm:text-xl font-mono text-text-secondary"
          >
            {PERSONAL_INFO.role} <span className="text-accent">&</span> Full-Stack Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-text-muted text-lg max-w-lg leading-relaxed"
          >
            {PERSONAL_INFO.tagline} specializing in React, Node.js, and modern web technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-all duration-300 shadow-[0_0_20px_rgba(214,143,58,0.3)] hover:shadow-[0_0_30px_rgba(214,143,58,0.5)] group"
            >
              View Projects
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

           <a
              href="/Adil_Shaikh.pdf"
              download
              className="inline-flex items-center justify-center px-8 py-4 border border-border text-text-primary font-medium rounded-lg hover:border-accent hover:text-accent transition-all duration-300 hover:bg-accent/5"
            >
              Download CV
              <Download className="ml-2 w-5 h-5" />
            </a>

          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center space-x-6 pt-8 text-text-secondary"
          >
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:text-accent hover:-translate-y-1 transition-all duration-300"><Github size={28} /></a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent hover:-translate-y-1 transition-all duration-300"><Linkedin size={28} /></a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-accent hover:-translate-y-1 transition-all duration-300"><Mail size={28} /></a>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end relative perspective-1000"
        >
          {/* Decorative Frames */}
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px]">
            {/* Back Glow */}
            <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full transform translate-y-10"></div>

            {/* Border Frame */}
            <motion.div
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 border-2 border-accent/30 rounded-[2rem] transform translate-x-6 translate-y-6 z-0"
            ></motion.div>

            {/* Main Image Container */}
            <div className="absolute inset-0 bg-background-surface rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl z-10 group">
              {/* Fallback image using placeholder since we don't have the real PDF image asset extracted */}
              <img
                src="self.png"
                alt="Adil Shaikh"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 bg-background-surface/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl z-20"
            >
              <div className="flex items-center space-x-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="font-mono text-sm font-medium text-text-primary">Open to work</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;