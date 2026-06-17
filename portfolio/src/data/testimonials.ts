export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Dr. Sarah Chen',
    role: 'AI Research Lead',
    company: 'TechVentures AI',
    content:
      "Haaroon's understanding of RAG systems and AI agent architectures is remarkably mature. His ability to translate complex AI concepts into production-ready code sets him apart from other engineers I've worked with.",
  },
  {
    id: 'test-2',
    name: 'Michael Torres',
    role: 'CTO',
    company: 'DataFlow Systems',
    content:
      'Working with Haaroon on our ML pipeline was a fantastic experience. He brought deep technical expertise in machine learning and delivered a solution that exceeded our performance benchmarks.',
  },
  {
    id: 'test-3',
    name: 'Priya Sharma',
    role: 'Engineering Manager',
    company: 'NeuralScale',
    content:
      "Haaroon combines strong full-stack development skills with genuine AI engineering expertise. He built our analytics dashboard from scratch and it's now used by our entire data science team daily.",
  },
  {
    id: 'test-4',
    name: 'James Wright',
    role: 'Senior ML Engineer',
    company: 'Anthropic Labs',
    content:
      "What impressed me most about Haaroon is his systematic approach to building AI systems. He doesn't just prototype — he thinks about scalability, reliability, and production readiness from day one.",
  },
];
