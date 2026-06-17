export const COLORS = {
  primaryBg: '#0A0A0A',
  secondaryBg: '#111111',
  cardBg: '#161616',
  accent: '#00E5FF',
  accentDim: 'rgba(0, 229, 255, 0.15)',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#666666',
  border: 'rgba(255, 255, 255, 0.06)',
  borderHover: 'rgba(0, 229, 255, 0.3)',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Command Center', href: '#command-center' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Journey', href: '#journey' },
  { label: 'GitHub', href: '#github' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/haaroon',
  linkedin: 'https://linkedin.com/in/haaroon',
  email: 'haaroon@email.com',
} as const;

export const TYPEWRITER_WORDS = [
  'AI Engineer',
  'Machine Learning Engineer',
  'RAG Developer',
  'Agentic AI Developer',
  'Full-Stack Developer',
  'Backend Engineer',
] as const;

export const LEARNING_JOURNEY_STEPS = [
  { label: 'Python', description: 'Mastered the fundamentals and ecosystem', year: '2022' },
  { label: 'Data Science', description: 'Data analysis, visualization, and statistical methods', year: '2023' },
  { label: 'Machine Learning', description: 'Supervised, unsupervised learning, and model evaluation', year: '2023' },
  { label: 'Deep Learning', description: 'Neural networks, CNNs, LSTMs with TensorFlow', year: '2024' },
  { label: 'NLP', description: 'Text processing, transformers, and semantic understanding', year: '2024' },
  { label: 'RAG Systems', description: 'Retrieval-augmented generation and vector databases', year: '2025' },
  { label: 'AI Agents', description: 'Agentic workflows, tool use, and autonomous systems', year: '2025' },
  { label: 'Production AI', description: 'Building scalable, reliable AI systems', year: '2025+' },
] as const;
