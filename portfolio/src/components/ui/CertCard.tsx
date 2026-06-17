import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import type { Certification } from '../../data/certifications';

interface CertCardProps {
  cert: Certification;
  index: number;
}

export default function CertCard({ cert, index }: CertCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{
        y: -6,
        scale: 1.03,
        boxShadow: '0 20px 40px rgba(0,0,0,0.3), 0 0 25px rgba(0, 229, 255, 0.1)',
      }}
      className="glass rounded-2xl p-6 cursor-pointer group"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
          <Award size={22} className="text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base group-hover:text-accent transition-colors leading-tight">
            {cert.title}
          </h3>
          <p className="text-accent/70 text-sm font-medium mt-1">{cert.issuer}</p>
        </div>
      </div>

      <p className="text-text-secondary text-sm leading-relaxed mb-4">
        {cert.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-text-muted px-2 py-1 rounded bg-white/5">
          {cert.date}
        </span>
        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            className="flex items-center gap-1 text-xs text-text-secondary hover:text-accent transition-colors"
          >
            <ExternalLink size={12} />
            View Credential
          </a>
        )}
      </div>
    </motion.div>
  );
}
