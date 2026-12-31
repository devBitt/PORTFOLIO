import React from 'react';
import { motion } from 'framer-motion';
import { SiGithub, SiHackerrank, SiKaggle, SiYoutube } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

const scienceBadges = [
  "Semiconductor & TCAD",
  "Computational Physics",
  "Scientific Computing",
  "Hackathon Builder",
  "Quantum Gravity Explorer",
  "Open Source Contributor"
];

const creativeBadges = [
  "Graphic Designer",
  "Character Designer",
  "Video Editor",
  "AI Content Creator",
  "Visual Storyteller"
];

export function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              01. <span className="text-muted-foreground font-light">About</span>
            </h2>
            <div className="h-[1px] bg-white/10 flex-grow"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
                Integrated M.Sc. Physics student with a minor in <span className="text-primary glow-text-cyan font-medium">Scientific Computing & Data Science</span>, trained in <span className="text-primary glow-text-cyan font-medium">TCAD-based semiconductor device simulation</span>. Builds Python models for physics and satellite data while exploring quantum gravity, spacetime, and expressing himself through <span className="text-secondary glow-text-purple font-medium">graphic design, video editing, and AI-driven media</span>.
              </p>
              <p className="text-xl font-display text-white">
                A blend of physicist, coder, and creator.
              </p>

              <div className="glass-card p-6 rounded-2xl border-l-4 border-l-primary/50 bg-primary/5">
                <h3 className="text-sm uppercase tracking-widest text-primary mb-2 font-display">Education</h3>
                <p className="text-white font-medium text-lg">Integrated M.Sc. Physics</p>
                <p className="text-primary/90 text-sm font-medium">Minor in Scientific Computing and Data Science</p>
                <p className="text-muted-foreground mt-1">Amrita Vishwa Vidyapeetham, Amritapuri, Kollam, Kerala</p>
                <div className="flex flex-wrap items-center gap-4 mt-2 font-mono text-sm">
                  <span className="text-white/50">Expected 2029</span>
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-xs">
                    CGPA: 7.9/10
                  </span>
                </div>
                <p className="text-muted-foreground text-xs mt-3 leading-relaxed">
                  Coursework projects: Python/MATLAB solvers for integration, interpolation and root-finding; physical system simulations with accuracy and efficiency analysis.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div>
                <h3 className="text-sm uppercase tracking-widest text-primary mb-4 font-display">Science & Tech</h3>
                <div className="flex flex-wrap gap-2">
                  {scienceBadges.map((badge, i) => (
                    <span key={i} className="px-4 py-2 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-widest text-secondary mb-4 font-display">Creative</h3>
                <div className="flex flex-wrap gap-2">
                  {creativeBadges.map((badge, i) => (
                    <span key={i} className="px-4 py-2 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="flex flex-wrap gap-3">
                  <a href="https://www.linkedin.com/in/adithyan-s-1747a8290/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                    <FaLinkedin size={20} />
                  </a>
                  <a href="https://github.com/devBitt/" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                    <SiGithub size={20} />
                  </a>
                  <a href="https://www.hackerrank.com/profile/adithyanscodes" target="_blank" rel="noreferrer" aria-label="HackerRank" title="HackerRank" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                    <SiHackerrank size={20} />
                  </a>
                  <a href="https://www.kaggle.com/aditynns" target="_blank" rel="noreferrer" aria-label="Kaggle" title="Kaggle" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                    <SiKaggle size={20} />
                  </a>
                  <a href="https://www.youtube.com/@HeyBloopp" target="_blank" rel="noreferrer" aria-label="YouTube - TheBloop" title="YouTube (@HeyBloopp)" className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                    <SiYoutube size={20} />
                  </a>
                </div>
                <div className="mt-6 space-y-2 font-mono text-sm">
                  <a href="mailto:adithyanpikachu@gmail.com" className="block text-muted-foreground hover:text-primary transition-colors">
                    adithyanpikachu@gmail.com
                  </a>
                  <p className="text-muted-foreground">+91 7736692447</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
