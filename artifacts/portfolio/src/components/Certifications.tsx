import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';

const achievements = [
  {
    title: "College Ambassador",
    org: "Techfest, IIT Bombay",
    date: "2026"
  },
  {
    title: "Regional Ambassador",
    org: "ICPC Asia West Amritapuri Regional",
    date: "2026"
  },
  {
    title: "Official Finisher",
    org: "Hacktoberfest 2025",
    date: "Oct 2025"
  },
  {
    title: "ISWDP Level 1 (95%) & Level 2 (82%)",
    org: "Samsung Semiconductor India Research, IISc, Synopsys",
    date: "2026"
  }
];

const certs = [
  { title: "Securing Projects with OpenSSF Scorecard", id: "LFEL1006", issuer: "Linux Foundation", date: "Jan 2026" },
  { title: "Open Source Development", id: "LFD102", issuer: "Linux Foundation", date: "Jan 2026" },
  { title: "NASA Open Science 101", issuer: "NASA", date: "Jun 2025" },
  { title: "Ethical Hacker", issuer: "Cisco Networking Academy", date: "Apr 2025" },
  { title: "Python (Basic) & 4-Star Python Badge", issuer: "HackerRank", date: "Apr 2025", special: true },
  { title: "Introduction to Data Science", issuer: "Cisco Networking Academy", date: "Jan 2025" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Sep 2023" },
  { title: "Hacktoberfest 2025", issuer: "Official Finisher", date: "Oct 2025", special: true }
];

export function Certifications() {
  return (
    <section id="certs" className="py-24 relative z-10 bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              07. <span className="text-muted-foreground font-light">Achievements & Certifications</span>
            </h2>
            <div className="h-[1px] bg-white/10 flex-grow"></div>
          </div>

          <h3 className="text-sm uppercase tracking-widest text-accent mb-4 font-display">
            Leadership & Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-gold p-6 rounded-xl flex flex-col border-accent/25 bg-accent/5"
              >
                <div className="mb-3 text-accent">
                  <Trophy size={22} />
                </div>
                <h4 className="text-white font-medium text-base leading-snug mb-2 flex-grow">
                  {item.title}
                </h4>
                <div className="flex justify-between items-end gap-2 mt-1">
                  <p className="text-xs text-muted-foreground font-mono">{item.org}</p>
                  <p className="text-xs text-accent/80 shrink-0">{item.date}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <h3 className="text-sm uppercase tracking-widest text-primary mb-4 font-display">
            Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certs.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`glass-card p-6 rounded-xl flex flex-col ${cert.special ? 'border-primary/30 bg-primary/5' : ''}`}
              >
                <div className="mb-4 text-primary opacity-70">
                  <Award size={24} />
                </div>
                <h3 className="text-white font-medium text-lg leading-tight mb-2 flex-grow">{cert.title}</h3>
                <div>
                  <p className="text-xs text-muted-foreground font-mono">{cert.issuer}</p>
                  <div className="flex justify-between items-end mt-1">
                    <p className="text-xs text-white/30 font-mono">{cert.id || '---'}</p>
                    <p className="text-xs text-primary/70">{cert.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
