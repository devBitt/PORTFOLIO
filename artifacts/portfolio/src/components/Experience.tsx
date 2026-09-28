import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, ArrowUpRight } from 'lucide-react';

const experiences = [
  {
    org: 'Amrita Motion Pictures',
    roles: ['Designer', 'Video Editor', 'Developer'],
    type: 'Current',
    color: 'primary',
    link: 'https://www.ampsclub.in',
    description:
      "Creating visual designs, editing cinematic content, and building digital tools for one of Amrita's premier media production teams.",
  },
  {
    org: 'IITBOMBAY-CA-Cyborg-Themed-Landing-Page-Development',
    roles: ['Web Developer', 'UI/UX Designer'],
    type: 'Project',
    color: 'accent',
    link: 'https://cyborg-landing-page.onrender.com/',
    description:
      'Developing a dark, futuristic cyborg-themed landing page for the IIT Bombay Campus Ambassador initiative featuring cyberpunk visuals, dynamic animations, and interactive web components.',
  },
  {
    org: 'AMPS Events',
    roles: ['Event Coordinator', 'Media Lead', 'Designer'],
    type: 'Next Experience',
    color: 'secondary',
    link: 'https://www.ampsclub.in/events',
    description:
      'Managing media coverage, event branding, digital graphics, and promotional content for official Amrita Motion Pictures events and productions.',
  },
  {
    org: 'Vidyut Team',
    roles: ['Designer', 'Video Editor'],
    type: 'Current',
    color: 'secondary',
    link: '',
    description:
      "Designing visuals and editing video content for Vidyut, Amrita's national-level technical festival.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              02. <span className="text-muted-foreground font-light">Experience</span>
            </h2>
            <div className="h-[1px] bg-white/10 flex-grow"></div>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, i) => {
              const CardContent = (
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-${exp.color}/10 border border-${exp.color}/20 flex items-center justify-center flex-shrink-0 group-hover:bg-${exp.color}/20 transition-colors`}
                  >
                    <Briefcase size={20} className={`text-${exp.color}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-display font-semibold text-white group-hover:text-primary transition-colors flex items-center gap-2">
                          {exp.org}
                          {exp.link && (
                            <ExternalLink
                              size={16}
                              className="text-primary opacity-80 group-hover:opacity-100 transition-opacity shrink-0"
                            />
                          )}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-mono bg-${exp.color}/10 text-${exp.color} border border-${exp.color}/20`}
                        >
                          {exp.type}
                        </span>
                      </div>

                      {exp.link && (
                        <span className="text-xs font-mono text-primary/80 group-hover:text-primary flex items-center gap-1 transition-colors">
                          Visit <ArrowUpRight size={14} />
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {exp.roles.map((role, j) => (
                        <span
                          key={j}
                          className={`px-3 py-1 rounded-full text-xs font-medium bg-${exp.color}/10 text-${exp.color} border border-${exp.color}/20`}
                        >
                          {role}
                        </span>
                      ))}
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  {exp.link ? (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`block glass-card rounded-2xl p-6 border border-white/5 hover:border-${exp.color}/40 transition-all duration-300 group cursor-pointer hover:-translate-y-0.5`}
                    >
                      {CardContent}
                    </a>
                  ) : (
                    <div
                      className={`glass-card rounded-2xl p-6 border border-white/5 hover:border-${exp.color}/30 transition-all duration-300 group`}
                    >
                      {CardContent}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

