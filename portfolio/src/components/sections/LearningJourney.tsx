import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { LEARNING_JOURNEY_STEPS } from '../../utils/constants';
import { ChevronDown } from 'lucide-react';

export default function LearningJourney() {
  return (
    <section id="journey" className="section-padding relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          title="Learning Journey"
          subtitle="My path from Python fundamentals to production AI systems."
        />

        <div className="relative">
          {/* Vertical path */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent -translate-x-1/2" />

          {LEARNING_JOURNEY_STEPS.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative mb-8 last:mb-0"
            >
              {/* Node */}
              <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.2, type: 'spring', stiffness: 300 }}
                  className="w-4 h-4 rounded-full bg-accent border-4 border-primary-bg"
                  style={{ boxShadow: '0 0 15px rgba(0, 229, 255, 0.5)' }}
                />
              </div>

              {/* Content card — alternating sides */}
              <div
                className={`flex ${
                  i % 2 === 0 ? 'justify-start pr-[55%]' : 'justify-end pl-[55%]'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="glass rounded-xl p-5 w-full cursor-default"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-accent">{step.year}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{step.label}</h3>
                  <p className="text-text-secondary text-sm">{step.description}</p>
                </motion.div>
              </div>

              {/* Arrow between steps */}
              {i < LEARNING_JOURNEY_STEPS.length - 1 && (
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 text-accent/30">
                  <ChevronDown size={16} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
