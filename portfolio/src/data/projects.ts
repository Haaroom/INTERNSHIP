export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: string;
  image?: string;
  liveDemo?: string;
  github?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'rag-system',
    title: 'AI RAG System',
    description:
      'Production-grade Retrieval-Augmented Generation system with semantic search, document chunking, and intelligent query routing for enterprise knowledge bases.',
    longDescription:
      'Built a scalable RAG pipeline that ingests documents, generates embeddings, stores them in a vector database, and retrieves contextually relevant information to augment LLM responses. Features include hybrid search, re-ranking, and streaming responses.',
    techStack: ['Python', 'LangChain', 'LlamaIndex', 'Vector DB', 'FastAPI', 'React'],
    category: 'AI',
    image: '/images/rag-system.png',
    featured: true,
    liveDemo: '#',
    github: '#',
  },
  {
    id: 'agent-workflow',
    title: 'AI Agent Workflow',
    description:
      'Multi-agent orchestration system with tool use, memory management, and autonomous decision-making capabilities for complex task execution.',
    longDescription:
      'Designed and implemented an agentic AI system using LangGraph that coordinates multiple specialized agents. Each agent has access to tools, maintains conversation memory, and can delegate subtasks. The workflow includes planning, execution, and self-reflection loops.',
    techStack: ['LangGraph', 'LLM', 'Tools', 'Memory', 'Python', 'FastAPI'],
    category: 'AI',
    image: '/images/agent-workflow.png',
    featured: true,
    liveDemo: '#',
    github: '#',
  },
  {
    id: 'ml-project',
    title: 'Predictive ML Pipeline',
    description:
      'End-to-end machine learning pipeline with automated feature engineering, model selection, hyperparameter tuning, and deployment-ready model serving.',
    longDescription:
      'Developed a comprehensive ML pipeline that handles data preprocessing, feature engineering, model training with cross-validation, and model evaluation. Includes automated hyperparameter optimization and model comparison dashboards.',
    techStack: ['Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'Python'],
    category: 'ML',
    image: '/images/ml-pipeline.png',
    featured: true,
    liveDemo: '#',
    github: '#',
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    description:
      'Interactive data analytics dashboard with real-time visualizations, drill-down capabilities, and automated reporting for business intelligence.',
    longDescription:
      'Created an interactive analytics platform using Dash and Plotly that processes and visualizes complex datasets. Features include dynamic filtering, drill-down charts, automated PDF report generation, and SQLite-backed data persistence.',
    techStack: ['Dash', 'Plotly', 'SQLite', 'Python', 'Pandas'],
    category: 'Data',
    image: '/images/analytics-dashboard.png',
    featured: true,
    liveDemo: '#',
    github: '#',
  },
  {
    id: 'fullstack-app',
    title: 'Full Stack Application',
    description:
      'Modern full-stack web application with real-time features, authentication, RESTful APIs, and responsive UI built with industry-standard technologies.',
    longDescription:
      'Engineered a production-ready full-stack application featuring JWT authentication, RESTful API design, real-time updates, and a responsive React frontend. Includes comprehensive error handling, input validation, and database optimization.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript'],
    category: 'Web',
    image: '/images/fullstack-app.png',
    featured: true,
    liveDemo: '#',
    github: '#',
  },
];
