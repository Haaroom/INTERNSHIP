export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    icon: 'Brain',
    color: '#00E5FF',
    skills: [
      { name: 'Generative AI' },
      { name: 'LLM Applications' },
      { name: 'Prompt Engineering' },
      { name: 'AI Agents' },
      { name: 'Agent Workflows' },
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'LlamaIndex' },
      { name: 'RAG Systems' },
      { name: 'Vector Databases' },
      { name: 'Embeddings' },
      { name: 'Semantic Search' },
      { name: 'AI App Development' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    icon: 'TrendingUp',
    color: '#7C3AED',
    skills: [
      { name: 'Supervised Learning' },
      { name: 'Unsupervised Learning' },
      { name: 'Model Evaluation' },
      { name: 'Feature Engineering' },
      { name: 'Classification' },
      { name: 'Regression' },
      { name: 'Clustering' },
      { name: 'Scikit-Learn' },
    ],
  },
  {
    id: 'dl',
    title: 'Deep Learning',
    icon: 'Cpu',
    color: '#F43F5E',
    skills: [
      { name: 'Neural Networks' },
      { name: 'ANN' },
      { name: 'CNN' },
      { name: 'LSTM' },
      { name: 'TensorFlow' },
      { name: 'Keras' },
    ],
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing',
    icon: 'MessageSquare',
    color: '#10B981',
    skills: [
      { name: 'Text Processing' },
      { name: 'Embeddings' },
      { name: 'Transformers' },
      { name: 'Semantic Search' },
      { name: 'Retrieval Pipelines' },
    ],
  },
  {
    id: 'python',
    title: 'Python Ecosystem',
    icon: 'Code2',
    color: '#F59E0B',
    skills: [
      { name: 'Python' },
      { name: 'NumPy' },
      { name: 'Pandas' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'SciPy' },
      { name: 'Plotly' },
    ],
  },
  {
    id: 'dataviz',
    title: 'Data Visualization',
    icon: 'BarChart3',
    color: '#8B5CF6',
    skills: [
      { name: 'Plotly' },
      { name: 'Dash' },
      { name: 'Streamlit' },
      { name: 'Interactive Dashboards' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    color: '#06B6D4',
    skills: [
      { name: 'FastAPI' },
      { name: 'REST APIs' },
      { name: 'Authentication' },
      { name: 'API Integration' },
      { name: 'Database Design' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    color: '#EC4899',
    skills: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'React' },
      { name: 'Responsive Design' },
      { name: 'UI Engineering' },
    ],
  },
  {
    id: 'database',
    title: 'Database Systems',
    icon: 'Database',
    color: '#14B8A6',
    skills: [
      { name: 'SQLite' },
      { name: 'MongoDB' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    color: '#A78BFA',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Jupyter Notebook' },
      { name: 'Postman' },
      { name: 'Supabase' },
    ],
  },
];
