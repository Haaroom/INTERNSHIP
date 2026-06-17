import { motion } from 'framer-motion';

interface TechCardProps {
  name: string;
  index: number;
  color?: string;
}

export default function TechCard({ name, index, color = '#00E5FF' }: TechCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.03, ease: 'easeOut' }}
      whileHover={{
        y: -4,
        scale: 1.03,
        boxShadow: `0 10px 30px rgba(0,0,0,0.3), 0 0 20px ${color}20`,
      }}
      className="glass rounded-xl px-4 py-3 cursor-default group transition-colors duration-300"
      style={{ borderColor: `${color}15` }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}60` }}
        />
        <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
          {name}
        </span>
      </div>
    </motion.div>
  );
}
