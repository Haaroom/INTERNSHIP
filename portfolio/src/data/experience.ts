export interface ExperienceItem {
  id: string;
  type: 'internship' | 'freelance' | 'project' | 'research';
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    type: 'project',
    title: 'AI Systems Developer',
    organization: 'Independent Research',
    period: '2025 — Present',
    description:
      'Designing and building production-grade AI systems including RAG pipelines, agentic workflows, and intelligent applications using state-of-the-art LLM frameworks.',
    highlights: [
      'Built multi-agent orchestration systems with LangGraph',
      'Implemented production RAG pipelines with hybrid search',
      'Developed AI applications with streaming responses and tool use',
    ],
    technologies: ['LangChain', 'LangGraph', 'LlamaIndex', 'FastAPI', 'Python'],
  },
  {
    id: 'exp-2',
    type: 'freelance',
    title: 'Full Stack Developer',
    organization: 'Freelance',
    period: '2024 — Present',
    description:
      'Delivering end-to-end web applications and AI-integrated solutions for clients, focusing on scalable architectures and modern tech stacks.',
    highlights: [
      'Developed responsive web applications with React and Node.js',
      'Integrated AI/ML features into client applications',
      'Designed RESTful APIs with FastAPI and Express',
    ],
    technologies: ['React', 'Node.js', 'FastAPI', 'MongoDB', 'TypeScript'],
  },
  {
    id: 'exp-3',
    type: 'internship',
    title: 'Machine Learning Intern',
    organization: 'AI Research Lab',
    period: '2024',
    description:
      'Applied machine learning techniques to real-world datasets, developed predictive models, and contributed to research on neural network architectures.',
    highlights: [
      'Trained and evaluated classification and regression models',
      'Performed feature engineering and data preprocessing at scale',
      'Presented findings on model optimization techniques',
    ],
    technologies: ['Scikit-Learn', 'TensorFlow', 'Pandas', 'NumPy', 'Python'],
  },
  {
    id: 'exp-4',
    type: 'research',
    title: 'NLP Research Assistant',
    organization: 'Academic Research',
    period: '2023 — 2024',
    description:
      'Conducted research on natural language processing techniques, focusing on text embeddings, semantic search, and information retrieval systems.',
    highlights: [
      'Explored transformer architectures for text understanding',
      'Built semantic search prototypes using vector databases',
      'Published internal reports on retrieval-augmented generation',
    ],
    technologies: ['Transformers', 'FAISS', 'Python', 'PyTorch', 'Hugging Face'],
  },
];
