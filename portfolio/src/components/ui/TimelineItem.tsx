import { motion } from 'framer-motion';
import type { ExperienceItem } from '../../data/experience';
import { Briefcase, Code, GraduationCap, FlaskConical } from 'lucide-react';

const iconMap = {
  internship: GraduationCap,
  freelance: Briefcase,
  project: Code,
  research: FlaskConical,
};

interface TimelineItemProps {
  item: ExperienceItem;
  index: number;
}

export default function TimelineItem({ item, index }: TimelineItemProps) {
  const Icon = iconMap[item.type];
  const isLeft = index % 2 === 0;

  return (
    <div className="relative mb-12 md:mb-16">
      {/* Timeline dot */}
      <div className="timeline-dot top-6" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        className={`relative glass rounded-2xl p-6 card-hover md:w-[calc(50%-40px)] ${
          isLeft ? 'md:mr-auto' : 'md:ml-auto'
        } ml-12 md:ml-auto`}
        style={{ marginLeft: undefined }}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
            <Icon size={18} className="text-accent" />
          </div>
          <div>
            <h3 className="font-bold text-lg">{item.title}</h3>
            <p className="text-accent text-sm font-medium">{item.organization}</p>
          </div>
        </div>

        <span className="inline-block text-xs font-mono text-text-muted mb-3 px-2 py-1 rounded-md bg-white/5">
          {item.period}
        </span>

        <p className="text-text-secondary text-sm mb-4 leading-relaxed">
          {item.description}
        </p>

        <ul className="space-y-1.5 mb-4">
          {item.highlights.map((h, i) => (
            <li key={i} className="text-text-secondary text-sm flex items-start gap-2">
              <span className="text-accent mt-1.5 shrink-0">▹</span>
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs font-mono rounded bg-accent/8 text-accent/70"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
