import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { Brain, Code2, Server, Zap } from 'lucide-react';

const focusAreas = [
  {
    icon: Brain,
    title: 'AI Engineering',
    desc: 'Building production RAG systems, agentic workflows, and LLM-powered applications.',
  },
  {
    icon: Zap,
    title: 'Machine Learning',
    desc: 'Developing end-to-end ML pipelines with automated feature engineering and model optimization.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    desc: 'Creating scalable web applications with React, FastAPI, and modern databases.',
  },
  {
    icon: Server,
    title: 'Backend Systems',
    desc: 'Designing RESTful APIs, authentication systems, and database architectures.',
  },
];

const stats = [
  { value: '15+', label: 'Projects Built' },
  { value: '50+', label: 'Technologies' },
  { value: '10+', label: 'AI Systems' },
  { value: '∞', label: 'Curiosity' },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="About Me"
          subtitle="An engineer passionate about building intelligent systems that solve real-world problems."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="space-y-5 text-text-secondary leading-relaxed">
              <p>
                I'm <span className="text-text-primary font-semibold">Haaroon</span> — an
                AI Engineer and Full-Stack Developer focused on building production-grade
                intelligent systems. I work at the intersection of{' '}
                <span className="text-accent">artificial intelligence</span>,{' '}
                <span className="text-accent">machine learning</span>, and{' '}
                <span className="text-accent">modern software engineering</span>.
              </p>
              <p>
                My expertise spans the full AI development lifecycle — from designing
                retrieval-augmented generation pipelines and multi-agent orchestration
                systems to deploying them as scalable web applications. I believe in
                building AI that works in production, not just in notebooks.
              </p>
              <p>
                As a continuous learner, I stay at the cutting edge of AI research while
                maintaining strong foundations in software engineering, data science, and
                system design. Every project I build is focused on solving real problems
                with robust, maintainable code.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mt-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-accent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {focusAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-2xl p-5 group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                  <area.icon size={20} className="text-accent" />
                </div>
                <h3 className="font-semibold text-sm mb-2 group-hover:text-accent transition-colors">
                  {area.title}
                </h3>
                <p className="text-text-secondary text-xs leading-relaxed">
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
