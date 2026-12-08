export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'LLM & RAG' | 'Full-Stack' | 'Machine Learning';
  status?: string;
  stack: string[];
  summary: string;
  highlights: string[];
  githubUrl: string;
  architectureNote: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  year: string;
  authors?: string;
  doi?: string;
  doiUrl?: string;
  note: string;
}

export interface SkillGroup {
  domain: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  context: string;
  year?: string;
}

export const RESUME_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/Krishna_Resume_V1_78aa0f5d.pdf`;

export const PROFILE = {
  name: 'Krishna Kumar',
  role: 'AI/ML Engineer',
  headlineRole: 'AI/ML Engineer Intern',
  company: 'Probus Smart Things Ltd.',
  tenure: 'Sep 2026 – Present',
  focusLine: 'LLM Agents, RAG Pipelines & Semantic Search',
  location: 'Ghaziabad, India',
  email: 'krishnabhumika15@gmail.com',
  phone: '+91 6398203021',
  links: {
    github: 'https://github.com/KrishnaGithubAsus',
    linkedin: 'https://www.linkedin.com/in/krishna-kumar-8856a0252',
    kaggle: 'https://www.kaggle.com/krishnakumarcsr',
  },
  summary:
    'Computer Science Engineering student (B.Tech, 2027) and AI/ML Engineer Intern at Probus Smart Things Ltd., building LLM applications, Retrieval-Augmented Generation (RAG) pipelines, semantic search, and Machine Learning models in Python. IEEE co-author with a second paper accepted at IIPEM 2026, and 3rd place finisher in a college Kaggle competition.',
};

export const EXPERIENCE = [
  {
    role: 'AI/ML Engineer Intern',
    organization: 'Probus Smart Things Ltd.',
    period: 'Sep 2026 – Present',
    focus: 'LLM Applications, RAG Pipelines, Semantic Search & Python ML Systems',
    description:
      'Engineering production LLM workflows, retrieval-augmented generation pipelines, hybrid semantic search architectures, and Python machine learning models for smart infrastructure systems.',
  },
];

export const EDUCATION = [
  {
    institution: 'ABES Engineering College, Ghaziabad',
    degree: 'B.Tech in Computer Science',
    period: '2023 – 2027',
    score: 'CGPA 7.5 / 10',
  },
  {
    institution: "St. Mary's Convent School, Dhampur",
    degree: 'Senior Secondary (CBSE)',
    period: '2022 – 2023',
    score: '88%',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'careeros',
    index: '01',
    title: 'CareerOS',
    subtitle: 'AI Job-Matching Platform',
    category: 'LLM & RAG',
    status: 'In Progress',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LangGraph'],
    summary:
      'Parses resumes into structured candidate profiles and matches them against live public job APIs using hybrid retrieval and an explainable weighted scoring engine.',
    highlights: [
      'Parses raw resumes into structured candidate schemas and queries public job APIs in real time.',
      'Combines keyword and semantic vector search with a weighted scoring model (skill overlap, experience, preferences) that explains why each role was recommended.',
      'Implements a LangGraph conversational agent that remembers user preferences, separates must-have constraints from nice-to-haves, and evaluates ranking quality using Precision@K and NDCG.',
    ],
    githubUrl: 'https://github.com/KrishnaGithubAsus/CareerOS',
    architectureNote: 'Hybrid BM25 + pgvector retrieval feeding a LangGraph preference-memory agent and IR evaluation harness.',
  },
  {
    id: 'rag-chat-ollama',
    index: '02',
    title: 'RAG_chat_Ollama',
    subtitle: 'Local Document Q&A Chatbot',
    category: 'LLM & RAG',
    stack: ['Python', 'Ollama', 'Sentence Transformers', 'SQLite'],
    summary:
      'Fully offline retrieval-augmented Q&A engine built from scratch over PDF and TXT documents with source-level citations and side-by-side evaluation.',
    highlights: [
      'Implemented end-to-end offline RAG from scratch: sliding-window text chunking with overlap, MiniLM embeddings stored in a SQLite + NumPy vector index, and top-K cosine-similarity retrieval.',
      'Grounds every response in verifiable source citations (file name, page number, chunk index).',
      'Ships with a RAG vs. no-RAG comparison mode and an automated pytest verification suite.',
    ],
    githubUrl: 'https://github.com/KrishnaGithubAsus/RAG_chat_ollama',
    architectureNote: 'Zero-cloud inference pipeline pairing local MiniLM dense embeddings with SQLite/NumPy cosine retrieval.',
  },
  {
    id: 'local-llm-playground',
    index: '03',
    title: 'Local LLM Playground',
    subtitle: 'Quantized Inference Client & Benchmark Suite',
    category: 'LLM & RAG',
    stack: ['Python', 'Ollama', 'REST APIs'],
    summary:
      'Python client for experimenting with local quantized LLMs featuring multi-turn memory, configurable system prompts, and throughput benchmarking.',
    highlights: [
      'Built a clean Python client for local LLMs supporting multi-turn conversation memory, system prompt overrides, and temperature tuning.',
      'Benchmarked quantized small language models including Llama 3.2 1B and Qwen 2.5 0.5B across end-to-end latency and tokens/sec.',
    ],
    githubUrl: 'https://github.com/KrishnaGithubAsus/Local_LLM_Playground',
    architectureNote: 'Structured REST benchmarking harness measuring time-to-first-token and generation throughput on consumer hardware.',
  },
  {
    id: 'ridewave',
    index: '04',
    title: 'RideWave',
    subtitle: 'Full-Stack Ride-Sharing Platform',
    category: 'Full-Stack',
    stack: ['Next.js', 'React', 'Supabase', 'PostgreSQL'],
    summary:
      'Production-scale ride-sharing web application (~12K lines of code) featuring real-time booking state, OTP authentication, interactive route maps, and role-based admin tooling.',
    highlights: [
      'Engineered a ~12K LOC full-stack mobility platform with live ride booking flows and real-time notifications.',
      'Built OTP verification flows, interactive route mapping, and a dedicated role-based administrative dashboard backed by Supabase and PostgreSQL.',
    ],
    githubUrl: 'https://github.com/KrishnaGithubAsus/Ride_wave',
    architectureNote: 'Event-driven PostgreSQL/Supabase subscriptions synchronized with Next.js client maps and RBAC admin views.',
  },
  {
    id: 'insurance-prediction',
    index: '05',
    title: 'Insurance Purchase Prediction',
    subtitle: 'End-to-End ML Inference Application',
    category: 'Machine Learning',
    stack: ['Python', 'FastAPI', 'Streamlit', 'Random Forest'],
    summary:
      'Supervised machine learning pipeline predicting insurance premium tiers from feature engineering through FastAPI model serving and interactive Streamlit UI.',
    highlights: [
      'Designed the complete ML lifecycle from exploratory feature engineering and Random Forest classification to low-latency FastAPI inference endpoints.',
      'Delivered an interactive Streamlit interface for real-time premium tier prediction and feature inspection.',
    ],
    githubUrl: 'https://github.com/KrishnaGithubAsus/ML_FastApi_proj',
    architectureNote: 'Decoupled Scikit-learn Random Forest model served behind typed FastAPI endpoints consumed by Streamlit.',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'iipem-2026',
    title:
      'Graph-Enhanced Agentic Retrieval-Augmented Generation for Reproducible Industrial Fault Diagnosis',
    venue: 'Accepted at IIPEM 2026',
    year: '2026',
    note: 'Combines knowledge-graph context with agentic RAG workflows to produce deterministic, reproducible diagnostic traces in industrial environments.',
  },
  {
    id: 'ieee-iciptm-2026',
    title: 'Skin Cancer Classification Using Machine Learning',
    venue: 'IEEE ICIPTM 2026',
    year: '2026',
    authors: 'H. Chauhan, D. Jain, K. Kumar, K. Sharma',
    doi: '10.1109/ICIPTM69057.2026.11465557',
    doiUrl: 'https://doi.org/10.1109/ICIPTM69057.2026.11465557',
    note: 'In-browser TensorFlow.js convolutional neural network classifying 7 dermatological lesion types at ~87% accuracy.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: '3rd Rank — ABES InsightML #2',
    context: 'Employee Burnout Score Prediction · College ML competition hosted on Kaggle',
  },
  {
    title: 'Top 20 Finalist — HackHaven 2.0 Hackathon',
    context: 'Led an engineering team to design and ship a working prototype in 24 hours',
  },
  {
    title: 'AWS Certified',
    context: 'Amazon Web Services',
    year: '2024',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'LLMs & Agents',
    items: [
      'Prompt Engineering',
      'Tool Calling',
      'Structured Outputs',
      'LangGraph',
      'RAG',
      'LLM Evals',
      'OpenAI',
      'Ollama',
    ],
  },
  {
    domain: 'Search & Ranking',
    items: [
      'Semantic Search',
      'Hybrid Search',
      'Embeddings',
      'Sentence Transformers',
      'pgvector',
      'Recommenders',
    ],
  },
  {
    domain: 'Machine Learning',
    items: [
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'XGBoost',
      'LightGBM',
      'TensorFlow',
      'Keras',
      'CNNs',
    ],
  },
  {
    domain: 'Languages',
    items: ['Python', 'C++', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    domain: 'Backend & Web',
    items: [
      'FastAPI',
      'REST APIs',
      'Pydantic',
      'Celery',
      'Redis',
      'Async Task Queues',
      'Next.js',
      'React',
    ],
  },
  {
    domain: 'Databases & Cloud',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Supabase',
      'SQLite',
      'Docker',
      'Docker Compose',
      'AWS (EC2, S3, Lambda)',
      'CI/CD (GitHub Actions)',
      'Git',
      'Linux',
    ],
  },
];
