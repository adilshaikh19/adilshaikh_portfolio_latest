import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-mono mb-3 tracking-widest uppercase text-sm">04. What's Next?</p>
          <h2 className="text-5xl md:text-6xl font-bold text-text-primary mb-6 tracking-tight">Let's Work Together</h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto leading-relaxed">
            I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              { icon: Mail, label: "Email", value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
              { icon: Phone, label: "Phone", value: PERSONAL_INFO.phone, href: null },
              { icon: MapPin, label: "Location", value: PERSONAL_INFO.location, href: null }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  className="bg-background-surface/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 group"
                >
                  <div className="flex items-center space-x-5">
                    <div className="p-4 bg-background-primary rounded-xl text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-inner">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-xs font-mono text-text-muted uppercase tracking-wider mb-1">{item.label}</h3>
                      {item.href ? (
                        <a href={item.href} className="text-lg font-bold text-text-primary hover:text-accent transition-colors">{item.value}</a>
                      ) : (
                        <p className="text-lg font-bold text-text-primary">{item.value}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background-surface/30 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl"
          >
            <form
              action="https://formspree.io/f/xnnndljp"
              method="POST"
              className="space-y-6"
            >
              <div className="group">
                <label className="block text-sm font-mono text-text-secondary mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-background-primary/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:bg-background-primary transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>

              <div className="group">
                <label className="block text-sm font-mono text-text-secondary mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-background-primary/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:bg-background-primary transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div className="group">
                <label className="block text-sm font-mono text-text-secondary mb-2">Message</label>
                <textarea
                  rows={4}
                  name="message"
                  required
                  className="w-full bg-background-primary/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:bg-background-primary transition-all duration-300 resize-none"
                  placeholder="Hello! I'd like to discuss a project..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-accent text-white font-bold rounded-lg hover:bg-accent-hover transition-all duration-300 flex items-center justify-center space-x-2 group shadow-lg hover:shadow-accent/25 hover:-translate-y-1"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
