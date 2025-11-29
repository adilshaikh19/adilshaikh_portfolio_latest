import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const menuVariants = {
    closed: { x: '100%', opacity: 0 },
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    closed: { x: 50, opacity: 0 },
    open: { x: 0, opacity: 1 },
  };

  return (
    <nav
      className={`fixed z-[60] transition-all duration-500 ease-in-out ${
        scrolled
          ? 'top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl rounded-full bg-background-secondary/80 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/20'
          : 'top-0 left-0 right-0 bg-transparent'
      } pointer-events-auto`}
    >
      <div className={`mx-auto px-6 pointer-events-auto ${scrolled ? 'py-2' : 'py-6'}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex-shrink-0 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-xl font-bold tracking-tighter flex items-center gap-1"
            >
              <span className="text-accent group-hover:rotate-12 transition-transform duration-300">
                &lt;
              </span>
              <span className="group-hover:text-white transition-colors">ADIL</span>
              <span className="text-accent group-hover:-rotate-12 transition-transform duration-300">
                /&gt;
              </span>
            </motion.div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="relative font-mono text-sm text-text-secondary hover:text-white transition-colors duration-300 group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
                </motion.a>
              ))}

              <motion.a
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                href={`mailto:${PERSONAL_INFO.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-2 bg-accent/10 hover:bg-accent text-accent hover:text-white border border-accent/20 hover:border-accent transition-all duration-300 rounded-full font-mono text-sm font-medium"
              >
                Hire Me
              </motion.a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-text-primary hover:text-accent focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-x-0 top-20 mx-4 p-6 bg-background-secondary/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl md:hidden overflow-hidden z-[55]"
          >
            <div className="flex flex-col space-y-6 items-center">
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={toggleMenu}
                  variants={itemVariants}
                  className="font-mono text-xl text-text-primary hover:text-accent transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                variants={itemVariants}
                className="flex space-x-6 pt-4 border-t border-white/5 w-full justify-center"
              >
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  <Github size={24} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  <Mail size={24} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
