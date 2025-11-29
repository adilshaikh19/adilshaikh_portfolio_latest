import React from 'react';
import { Github, Linkedin, Mail, ArrowUp, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background-secondary pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:30px_30px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="font-mono text-3xl font-bold tracking-tighter flex items-center gap-1 group cursor-default">
              <span className="text-accent group-hover:rotate-12 transition-transform duration-300">&lt;</span>
              <span className="group-hover:text-white transition-colors">ADIL</span>
              <span className="text-accent group-hover:-rotate-12 transition-transform duration-300">/&gt;</span>
            </div>
            <p className="text-text-secondary text-sm max-w-sm leading-relaxed">
              {PERSONAL_INFO.tagline} Building digital experiences with pixel-perfect precision and modern technologies.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="bg-background-surface/50 p-3 rounded-full border border-white/5 text-text-secondary hover:text-white hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all duration-300">
                <Github size={20} />
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="bg-background-surface/50 p-3 rounded-full border border-white/5 text-text-secondary hover:text-white hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all duration-300">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="bg-background-surface/50 p-3 rounded-full border border-white/5 text-text-secondary hover:text-white hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all duration-300">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 font-mono text-lg">Links</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><a href="#hero" className="hover:text-accent hover:pl-2 transition-all duration-300 block">Home</a></li>
              <li><a href="#experience" className="hover:text-accent hover:pl-2 transition-all duration-300 block">Experience</a></li>
              <li><a href="#projects" className="hover:text-accent hover:pl-2 transition-all duration-300 block">Projects</a></li>
              <li><a href="#contact" className="hover:text-accent hover:pl-2 transition-all duration-300 block">Contact</a></li>
            </ul>
          </div>

          {/* Legal / Extra */}
          <div>
            <h4 className="text-white font-bold mb-6 font-mono text-lg">Legal</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs font-mono flex items-center gap-1">
            © {new Date().getFullYear()} Adil Shaikh. Made with <Heart size={12} className="text-red-500 fill-red-500 animate-pulse" /> using React & Tailwind.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-xs font-mono text-text-secondary hover:text-accent transition-colors group px-4 py-2 rounded-full border border-white/5 hover:border-accent/30 bg-background-surface/30"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;