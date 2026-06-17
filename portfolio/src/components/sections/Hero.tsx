import { motion } from 'framer-motion';
import { ArrowDown, Download, MessageSquare, Eye } from 'lucide-react';
import NeuralNetwork from '../effects/NeuralNetwork';
import TypewriterEffect from '../effects/TypewriterEffect';
import RippleButton from '../ui/RippleButton';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Neural Network Background */}
      <NeuralNetwork />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-text-secondary">
            Open to Opportunities
          </span>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-accent/40 to-accent/5 p-0.5 pulse-glow">
            <div className="w-full h-full rounded-full bg-card-bg flex items-center justify-center">
              <span className="text-4xl font-bold gradient-text">H</span>
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
        >
          Haaroon
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xl md:text-2xl lg:text-3xl font-medium mb-6 h-10"
        >
          <TypewriterEffect />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-text-secondary text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Building Intelligent Systems with AI, Machine Learning,
          <br className="hidden md:block" /> and Modern Software Engineering.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <RippleButton
            variant="primary"
            href="#projects"
          >
            <Eye size={16} />
            View Projects
          </RippleButton>
          <RippleButton
            variant="secondary"
            href="/resume.pdf"
          >
            <Download size={16} />
            Download Resume
          </RippleButton>
          <RippleButton
            variant="ghost"
            href="#contact"
          >
            <MessageSquare size={16} />
            Contact Me
          </RippleButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-text-muted"
        >
          <span className="text-xs font-mono tracking-wider">SCROLL</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
