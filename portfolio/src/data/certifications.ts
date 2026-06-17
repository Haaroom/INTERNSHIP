export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  description: string;
  badge?: string;
}

export const certifications: Certification[] = [
  {
    id: 'cert-1',
    title: 'Machine Learning Specialization',
    issuer: 'Stanford Online / Coursera',
    date: '2024',
    description:
      'Comprehensive specialization covering supervised learning, unsupervised learning, recommender systems, and reinforcement learning.',
    credentialUrl: '#',
  },
  {
    id: 'cert-2',
    title: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI',
    date: '2024',
    description:
      'Five-course specialization on neural networks, CNNs, RNNs, sequence models, and practical deep learning strategies.',
    credentialUrl: '#',
  },
  {
    id: 'cert-3',
    title: 'LangChain for LLM Application Development',
    issuer: 'DeepLearning.AI',
    date: '2025',
    description:
      'Advanced course on building LLM-powered applications using LangChain, including chains, agents, and memory management.',
    credentialUrl: '#',
  },
  {
    id: 'cert-4',
    title: 'Full Stack Web Development',
    issuer: 'Meta / Coursera',
    date: '2024',
    description:
      'Professional certificate covering React, Node.js, databases, version control, and full-stack application architecture.',
    credentialUrl: '#',
  },
  {
    id: 'cert-5',
    title: 'Python for Data Science & AI',
    issuer: 'IBM / Coursera',
    date: '2023',
    description:
      'Professional certificate on Python programming, data analysis, visualization, and machine learning fundamentals.',
    credentialUrl: '#',
  },
  {
    id: 'cert-6',
    title: 'TensorFlow Developer Certificate',
    issuer: 'Google / DeepLearning.AI',
    date: '2024',
    description:
      'Professional certification in building and training neural networks using TensorFlow for computer vision, NLP, and time series.',
    credentialUrl: '#',
  },
];
