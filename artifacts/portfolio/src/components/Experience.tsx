import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, ArrowUpRight, Cpu, Award } from 'lucide-react';

type ColorKey = 'primary' | 'secondary' | 'accent';

const colorStyles: Record<
  ColorKey,
  {
    iconBox: string;
    icon: string;
    badge: string;
    cardHover: string;
    cardHoverStatic: string;
  }
> = {
  primary: {
    iconBox: 'bg-primary/10 border-primary/20 group-hover:bg-primary/20',
    icon: 'text-primary',
    badge: 'bg-primary/10 text-primary border-primary/20',
    cardHover: 'hover:border-primary/40',
    cardHoverStatic: 'hover:border-primary/30',
  },
  secondary: {
    iconBox: 'bg-secondary/10 border-secondary/20 group-hover:bg-secondary/20',
    icon: 'text-secondary',
    badge: 'bg-secondary/10 text-secondary border-secondary/20',
    cardHover: 'hover:border-secondary/40',
    cardHoverStatic: 'hover:border-secondary/30',
  },
  accent: {
    iconBox: 'bg-accent/10 border-accent/20 group-hover:bg-accent/20',
    icon: 'text-accent',
    badge: 'bg-accent/10 text-accent border-accent/20',
    cardHover: 'hover:border-accent/40',
    cardHoverStatic: 'hover:border-accent/30',
  },
};

interface ExperienceItem {
  org: string;
  roles: string[];
  type: string;
  color: ColorKey;
  icon: 'briefcase' | 'cpu' | 'award';
  link: string;
  description: string;
  highlights?: string[];
}

const experiences: ExperienceItem[] = [
  {
    org: 'India Semiconductor Workforce Development Program (ISWDP), Cohort 9',
    roles: ['Samsung Semiconductor India Research', 'IISc', 'Synopsys'],
    type: 'Nov 2026 – Present',
    color: 'primary',
    icon: 'cpu',
    link: '',
    description:
      'Hands-on semiconductor device simulation training using Sentaurus TCAD tools, studying meshing strategies, physical models, model parameters, and real-time device analysis.',
    highlights: [
      'Completed Level 1 (95%): semiconductor device technology, basic 2D device creation, diode and MOSFET simulation.',
      'Completed Level 2 with hands-on training (82%): script-based device structures and advanced device simulation.',
    ],
  },
  {
    org: 'ICPC Asia West Amritapuri Regional 2026',
    roles: ['Ambassador'],
    type: 'Leadership • 2026',
    color: 'accent',
    icon: 'award',
    link: '',
    description:
      'Serving as Ambassador for the ICPC Asia West Amritapuri Regional 2026, representing the programming contest community.',
  },
  {
    org: 'Techfest, IIT Bombay',
    roles: ['College Ambassador', 'Web Developer', 'UI/UX Designer'],
    type: 'Leadership • 2026',
    color: 'accent',
    icon: 'award',
    link: 'https://cyborg-landing-page.onrender.com/',
    description:
      'College Ambassador for Techfest, IIT Bombay (2026). Built a dark, futuristic cyborg-themed landing page for the Campus Ambassador initiative featuring cyberpunk visuals, dynamic animations, and interactive web components.',
  },
  {
    org: 'Amrita Motion Pictures',
    roles: ['Designer', 'Video Editor', 'Developer'],
    type: 'Current',
    color: 'primary',
    icon: 'briefcase',
    link: 'https://www.ampsclub.in',
    description:
      "Creating visual designs, editing cinematic content, and building digital tools for one of Amrita's premier media production teams.",
  },
  {
    org: 'AMPS Events',
    roles: ['Event Coordinator', 'Media Lead', 'Designer'],
    type: 'Next Experience',
    color: 'secondary',
    icon: 'briefcase',
    link: 'https://www.ampsclub.in/events',
    description:
      'Managing media coverage, event branding, digital graphics, and promotional content for official Amrita Motion Pictures events and productions.',
  },
  {
    org: 'Vidyut Team',
    roles: ['Designer', 'Video Editor'],
    type: 'Current',
    color: 'secondary',
    icon: 'briefcase',
    link: '',
    description:
      "Designing visuals and editing video content for Vidyut, Amrita's national-level technical festival.",
  },
];

const iconMap = {
  briefcase: Briefcase,
  cpu: Cpu,
  award: Award,
};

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
              02. <span className="text-muted-foreground font-light">Experience & Training</span>
            </h2>
            <div className="h-[1px] bg-white/10 flex-grow"></div>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, i) => {
              const styles = colorStyles[exp.color];
              const Icon = iconMap[exp.icon];

              const CardContent = (
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors ${styles.iconBox}`}
                  >
                    <Icon size={20} className={styles.icon} />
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
                          className={`px-2 py-0.5 rounded-full text-xs font-mono border ${styles.badge}`}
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
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${styles.badge}`}
                        >
                          {role}
                        </span>
                      ))}
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>

                    {exp.highlights && (
                      <ul className="mt-3 space-y-1.5 text-sm text-white/80 list-disc list-inside">
                        {exp.highlights.map((item, k) => (
                          <li key={k}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  {exp.link ? (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`block glass-card rounded-2xl p-6 border border-white/5 transition-all duration-300 group cursor-pointer hover:-translate-y-0.5 ${styles.cardHover}`}
                    >
                      {CardContent}
                    </a>
                  ) : (
                    <div
                      className={`glass-card rounded-2xl p-6 border border-white/5 transition-all duration-300 group ${styles.cardHoverStatic}`}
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

