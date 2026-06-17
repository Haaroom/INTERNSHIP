import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import {
  Brain,
  Cpu,
  Database,
  Globe,
  Zap,
  Activity,
  Shield,
  Terminal,
} from 'lucide-react';

const systemMetrics = [
  { label: 'AI Models Active', value: 12, suffix: '', icon: Brain },
  { label: 'API Latency', value: 47, suffix: 'ms', icon: Zap },
  { label: 'Vectors Indexed', value: 2.4, suffix: 'M', icon: Database },
  { label: 'System Uptime', value: 99.9, suffix: '%', icon: Shield },
];

const techOrbit = [
  { name: 'LangChain', icon: '🔗', angle: 0 },
  { name: 'TensorFlow', icon: '🧠', angle: 45 },
  { name: 'React', icon: '⚛️', angle: 90 },
  { name: 'FastAPI', icon: '⚡', angle: 135 },
  { name: 'Python', icon: '🐍', angle: 180 },
  { name: 'Docker', icon: '🐳', angle: 225 },
  { name: 'MongoDB', icon: '🍃', angle: 270 },
  { name: 'LlamaIndex', icon: '🦙', angle: 315 },
];

const terminalLines = [
  '> Initializing AI Command Center...',
  '> Loading neural network models... ✓',
  '> Connecting to vector database... ✓',
  '> RAG pipeline online... ✓',
  '> Agent orchestrator ready... ✓',
  '> All systems operational.',
  '> Welcome, Haaroon.',
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Number((eased * value).toFixed(value % 1 !== 0 ? 1 : 0)));
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function TerminalOutput() {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < terminalLines.length) {
        setLines((prev) => [...prev, terminalLines[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-xs space-y-1">
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className={
            line.includes('✓')
              ? 'text-emerald-400'
              : line.includes('Welcome')
              ? 'text-accent'
              : 'text-text-secondary'
          }
        >
          {line}
        </motion.div>
      ))}
      {lines.length === terminalLines.length && (
        <span className="inline-block w-2 h-4 bg-accent animate-pulse" />
      )}
    </div>
  );
}

export default function AICommandCenter() {
  return (
    <section id="command-center" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="AI Command Center"
          subtitle="A glimpse into the AI engineer's workspace — systems, architectures, and live metrics."
        />

        {/* System Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {systemMetrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-5 text-center group cursor-default"
            >
              <metric.icon
                size={22}
                className="text-accent mx-auto mb-3 group-hover:scale-110 transition-transform"
              />
              <div className="text-2xl font-bold mb-1 font-mono">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-xs text-text-muted">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Technology Orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 flex items-center justify-center min-h-[350px]"
          >
            <div className="relative w-64 h-64">
              {/* Center node */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center pulse-glow">
                <Cpu size={28} className="text-accent" />
              </div>

              {/* Orbit rings */}
              <div className="absolute inset-0 rounded-full border border-accent/10 animate-[spin_30s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-accent/5 animate-[spin_20s_linear_infinite_reverse]" />

              {/* Orbiting tech icons */}
              {techOrbit.map((tech, i) => {
                const angle = (tech.angle * Math.PI) / 180;
                const radius = 110;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, type: 'spring' }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                  >
                    <div className="glass rounded-xl px-3 py-2 text-center cursor-default hover:scale-110 transition-transform">
                      <span className="text-lg block">{tech.icon}</span>
                      <span className="text-[10px] text-text-muted whitespace-nowrap">
                        {tech.name}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Terminal + Architecture */}
          <div className="space-y-6">
            {/* Terminal */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl overflow-hidden"
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="text-xs text-text-muted font-mono ml-2 flex items-center gap-1">
                  <Terminal size={12} />
                  ai-command-center
                </span>
              </div>
              <div className="p-4 min-h-[200px]">
                <TerminalOutput />
              </div>
            </motion.div>

            {/* AI Architecture */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
                <Activity size={16} className="text-accent" />
                AI System Architecture
              </h3>
              <div className="flex items-center justify-between gap-2 overflow-x-auto">
                {[
                  { icon: Globe, label: 'Input' },
                  { icon: Brain, label: 'LLM' },
                  { icon: Database, label: 'Vector DB' },
                  { icon: Cpu, label: 'Agent' },
                  { icon: Zap, label: 'Output' },
                ].map((node, i) => (
                  <div key={node.label} className="flex items-center gap-2 shrink-0">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, type: 'spring' }}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                        <node.icon size={18} className="text-accent" />
                      </div>
                      <span className="text-[10px] text-text-muted font-mono">
                        {node.label}
                      </span>
                    </motion.div>
                    {i < 4 && (
                      <div className="w-6 h-px bg-accent/30 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
