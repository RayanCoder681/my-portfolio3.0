import type { Project, SkillCategory, Experience, Publication, Stat, Certification, CommunityActivity } from '../types';

export const personalInfo = {
  name: 'Rayan Diatsa',
  title: 'AI Engineer & Web Developer Student',
  tagline: 'Construire des systèmes intelligents, du concept au produit, avec curiosité et rigueur.',
  bio: `Étudiant ingénieur passionné par l'IA et le développement web, je construis mon parcours à la croisée de la recherche, du code "from scratch" et des applications concrètes. J'aime comprendre les modèles en profondeur — des mathématiques à l'implémentation — puis les transformer en expériences utiles et bien conçues.`,
  location: 'Yaoundé, Cameroun',
  email: 'rayandiatsa@gmail.com',
  available: true,
  github: 'https://github.com/RayanCoder681',
  linkedin: 'https://linkedin.com/in/rayan-diatsa-0a539734a',
  scholar: 'https://scholar.google.com',
};

export const CERTIFICATIONS_DRIVE_URL = 'https://drive.google.com/drive/folders/1kORgFqbQaflCOUhAYkX9rMkRKST3f94J';

export const stats: Stat[] = [
  { label: 'Projets construits', value: '7', suffix: '+', description: 'ML, web et expériences techniques' },
  { label: 'Algorithmes from scratch', value: '3', suffix: '', description: 'Régression, KNN, logistique' },
  { label: "Années d'apprentissage", value: '2', suffix: '+', description: 'En IA, data et dev' },
  { label: 'Technologies pratiquées', value: '12', suffix: '+', description: 'Outils, frameworks et langages' },
];

export const projects: Project[] = [
  // {
  //   id: 'neural-llm-fine-tuning',
  //   title: 'LLaMA Fine-Tuning Framework',
  //   subtitle: 'Production-grade LLM fine-tuning with LoRA & QLoRA',
  //   description: 'End-to-end framework for fine-tuning large language models using PEFT techniques. Achieves 4x memory reduction with QLoRA while maintaining 98% of base model performance.',
  //   longDescription: `A comprehensive framework designed to simplify the fine-tuning of open-source LLMs for domain-specific tasks. 
  //   The system integrates LoRA and QLoRA adapters, automatic mixed precision training, gradient checkpointing, 
  //   and a streamlined evaluation pipeline. Deployed at scale serving 10k+ daily inference requests.`,
  //   tags: ['LLM', 'LoRA', 'Fine-tuning', 'NLP', 'Transformers'],
  //   category: 'nlp',
  //   metrics: [
  //     { label: 'Memory reduction', value: '4×' },
  //     { label: 'Perplexity improvement', value: '34%' },
  //     { label: 'Training speed', value: '2.8×' },
  //   ],
  //   technologies: ['Python', 'PyTorch', 'HuggingFace', 'PEFT', 'bitsandbytes', 'WandB', 'FastAPI'],
  //   github: 'https://github.com',
  //   demo: 'https://demo.example.com',
  //   image: 'llm',
  //   featured: true,
  //   year: 2024,
  // },
  // {
  //   id: 'vision-transformer-med',
  //   title: 'MedViT — Medical Image Segmentation',
  //   subtitle: 'Vision Transformer for tumor detection & segmentation',
  //   description: 'Custom ViT architecture for medical imaging achieving state-of-the-art results on BraTS 2023 benchmark. Dice score of 0.924 on brain tumor segmentation.',
  //   longDescription: `MedViT is a specialized Vision Transformer for 3D medical image analysis. 
  //   The model incorporates multi-scale feature extraction, attention-based skip connections, 
  //   and a novel data augmentation strategy for limited medical datasets. 
  //   Validated on BraTS 2023, LiTS, and KiTS23 benchmarks.`,
  //   tags: ['Computer Vision', 'ViT', 'Medical AI', 'Segmentation', 'Deep Learning'],
  //   category: 'computer-vision',
  //   metrics: [
  //     { label: 'Dice Score', value: '0.924' },
  //     { label: 'Sensitivity', value: '96.2%' },
  //     { label: 'Inference time', value: '120ms' },
  //   ],
  //   technologies: ['Python', 'PyTorch', 'MONAI', 'SimpleITK', 'NumPy', 'TensorBoard'],
  //   github: 'https://github.com',
  //   paper: 'https://arxiv.org',
  //   image: 'medvit',
  //   featured: true,
  //   year: 2024,
  // },
  // {
  //   id: 'mlops-platform',
  //   title: 'NeuralFlow MLOps Platform',
  //   subtitle: 'End-to-end ML lifecycle management system',
  //   description: 'Internal MLOps platform handling model versioning, A/B testing, drift detection, and automated retraining pipelines for 50+ production models.',
  //   longDescription: `NeuralFlow is a production MLOps platform built to handle the full lifecycle of ML models. 
  //   Features include feature store integration, model registry, real-time monitoring with drift detection, 
  //   shadow deployment, and automated retraining triggers via Airflow DAGs.`,
  //   tags: ['MLOps', 'Kubernetes', 'Feature Store', 'Monitoring', 'CI/CD'],
  //   category: 'mlops',
  //   metrics: [
  //     { label: 'Models managed', value: '50+' },
  //     { label: 'Deployment time', value: '−85%' },
  //     { label: 'MTTR', value: '<5min' },
  //   ],
  //   technologies: ['Python', 'FastAPI', 'Airflow', 'MLflow', 'Kubernetes', 'Prometheus', 'Grafana', 'Redis', 'PostgreSQL'],
  //   github: 'https://github.com',
  //   image: 'mlops',
  //   featured: true,
  //   year: 2023,
  // },
  // {
  //   id: 'graph-neural-recommender',
  //   title: 'Graph Neural Recommender System',
  //   subtitle: 'GNN-based collaborative filtering at scale',
  //   description: 'Production recommender system using Graph Neural Networks for a 10M+ user platform, achieving 28% improvement in CTR over matrix factorization baseline.',
  //   longDescription: `A graph-based recommendation engine that models user-item interactions as a heterogeneous graph. 
  //   Using GraphSAGE with attention mechanisms, the system captures high-order connectivity patterns. 
  //   Deployed with Faiss for approximate nearest-neighbor search, serving real-time recommendations at <50ms latency.`,
  //   tags: ['GNN', 'Recommender Systems', 'Graph ML', 'PyTorch Geometric'],
  //   category: 'deep-learning',
  //   metrics: [
  //     { label: 'CTR improvement', value: '+28%' },
  //     { label: 'Latency p99', value: '48ms' },
  //     { label: 'Users', value: '10M+' },
  //   ],
  //   technologies: ['Python', 'PyG', 'Faiss', 'Redis', 'Spark', 'Kafka'],
  //   github: 'https://github.com',
  //   image: 'gnn',
  //   featured: false,
  //   year: 2023,
  // },
  // {
  //   id: 'rl-trading',
  //   title: 'RL Portfolio Optimization',
  //   subtitle: 'Deep Reinforcement Learning for algorithmic trading',
  //   description: 'PPO + Transformer-based RL agent for multi-asset portfolio optimization. Outperforms S&P 500 benchmark by 18.4% annualized return in backtesting.',
  //   longDescription: `A deep RL agent using Proximal Policy Optimization with a Transformer-based policy network 
  //   for portfolio management. The state space encodes technical indicators, order book data, and macro features. 
  //   Trained on 20 years of historical data across 500+ assets.`,
  //   tags: ['Reinforcement Learning', 'FinTech', 'PPO', 'Time Series', 'Transformers'],
  //   category: 'reinforcement-learning',
  //   metrics: [
  //     { label: 'Annual return', value: '+18.4%' },
  //     { label: 'Sharpe ratio', value: '1.84' },
  //     { label: 'Max drawdown', value: '−12%' },
  //   ],
  //   technologies: ['Python', 'PyTorch', 'Stable-Baselines3', 'Ray RLlib', 'Pandas', 'QuantLib'],
  //   github: 'https://github.com',
  //   image: 'rl',
  //   featured: false,
  //   year: 2022,
  // },
  {
    id: 'codveda-ml-internship-projects',
    title: 'Codveda ML Internship — 9 Notebooks',
    subtitle: 'End-to-End Pipelines (3 Levels)',
    description: 'Portfolio of 9 machine learning notebooks completed during my Codveda Technologies internship (ID: CV/A1/84806): preprocessing, supervised/unsupervised learning, and neural networks.',
    longDescription: `Completed across 3 progressive levels during my Machine Learning Internship at Codveda Technologies (August–September 2026):
• Level 1 (Fundamentals): reusable leak-free preprocessing pipelines (Iris, missing values, encoding, scaling), linear regression (OLS, R², MSE), and KNN classifier with systematic K comparison.
• Level 2 (Core Models): logistic regression (odds, precision/recall, ROC), pruned decision trees (visualization, F1), and K-Means clustering (elbow method, cluster interpretation).
• Level 3 (Advanced Methods): Random Forest (hyperparameter tuning, cross-validation, feature importances), SVM (linear vs. RBF kernels, decision boundaries, AUC), and feedforward neural networks (train/val loss curves).`,
    tags: ['Machine Learning', 'Scikit-learn', 'EDA', 'Internship'],
    category: 'machine-learning',
    metrics: [
      { label: 'Notebooks', value: '9' },
      { label: 'Niveaux', value: '3' },
      { label: 'Datasets', value: '4' },
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'TensorFlow'],
    github: 'https://github.com/RayanCoder681/ml-intern-projects',
    image: '/certifications/thumbs/stage-ml-codveda.jpg',
    featured: true,
    year: 2026,
  },
  {
    id: 'linear-regression-scratch',
    title: 'Linear Regression from Scratch',
    subtitle: 'OLS & Gradient Descent Implementation',
    description: 'NumPy-based implementation of Linear Regression using Ordinary Least Squares and Gradient Descent. Includes convergence analysis and real-time visualization.',
    longDescription: `A pedagogical implementation of Linear Regression fundamentals. 
    It features a comparative study between the closed-form solution (OLS) and the iterative optimization 
    (Gradient Descent). The project includes automated hyperparameter tuning for the learning rate, 
    L1/L2 regularization options, and interactive Matplotlib visualizations showing the loss landscape.`,
    tags: ['Machine Learning', 'NumPy', 'Optimization', 'Scratch'],
    category: 'machine-learning',
    metrics: [
      { label: 'MSE', value: '0.024' },
      { label: 'R² Score', value: '0.98' },
      { label: 'Convergence', value: '<50 epochs' },
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Calculus'],
    github: 'https://github.com/RayanCoder681/ML_From_Scratch/tree/main/Regression',
    image: '/images/Linear_regress.jpg',
    featured: true,
    year: 2026,
  },
  {
    id: 'knn-from-scratch',
    title: 'KNN from Scratch',
    subtitle: 'K-Nearest Neighbors Algorithm',
    description: 'A pure NumPy implementation of the K-Nearest Neighbors algorithm with support for multiple distance metrics and automated K-value optimization.',
    longDescription: `An end-to-end implementation of the K-Nearest Neighbors (KNN) algorithm without using high-level ML libraries. 
    Key features include supporting Euclidean, Manhattan, and Minkowski distance metrics, a built-in cross-validation 
    module for selecting the optimal 'k', and high-performance vectorized operations using NumPy for efficient 
    inference on large datasets. Tested on Iris and MNIST-subset datasets.`,
    tags: ['Machine Learning', 'NumPy', 'Algorithms', 'Scratch'],
    category: 'machine-learning',
    metrics: [
      { label: 'Accuracy', value: '98.2%' },
      { label: 'K-Optimal', value: '5' },
      { label: 'Metrics', value: 'Euclidean' },
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Seaborn'],
    github: 'https://github.com/RayanCoder681/ML_From_Scratch/tree/main/Learn_KNN',
    image: '/images/knn.jpg',
    featured: false,
    year: 2026,
  },
  {
    id: 'logistic-regression-scratch',
    title: 'Logistic Regression from Scratch',
    subtitle: 'Gradient Descent Implementation',
    description: 'A pure NumPy implementation of Logistic Regression for binary classification. Developed as part of a deep dive into fundamental ML optimization.',
    longDescription: `An end-to-end implementation of Logistic Regression using NumPy. It features a robust gradient descent optimizer, Z-score normalization, and a comprehensive evaluation suite including accuracy, precision, recall, and F1-score. Created a synthetic dataset of university admissions to validate the model, achieving 83% accuracy and providing clear weight interpretability.`,
    tags: ['Machine Learning', 'NumPy', 'Optimization', 'Scratch'],
    category: 'machine-learning',
    metrics: [
      { label: 'Accuracy', value: '83%' },
      { label: 'F1-Score', value: '0.84' },
      { label: 'Convergence', value: '1000 epochs' },
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/RayanCoder681/ML_From_Scratch/tree/main/Regression%20Logistic',
    image: '/images/Linear_regress.jpg',
    featured: true,
    year: 2026,
  },
  // {
  //   id: 'multimodal-rag',
  //   title: 'Multimodal RAG Pipeline',
  //   subtitle: 'Retrieval-Augmented Generation with vision + text',
  //   description: 'RAG system combining CLIP embeddings and LLM for cross-modal retrieval over 2M+ document/image pairs. Powers an enterprise knowledge base serving 5k+ daily queries.',
  //   longDescription: `A production multimodal RAG pipeline that handles both text and image queries. 
  //   Uses CLIP for joint embedding, ChromaDB for vector storage, and a fine-tuned LLaMA model for generation. 
  //   Implements hybrid dense/sparse retrieval with re-ranking via cross-encoders.`,
  //   tags: ['RAG', 'Multimodal', 'CLIP', 'LLM', 'Vector DB', 'NLP'],
  //   category: 'nlp',
  //   metrics: [
  //     { label: 'Retrieval accuracy', value: '91.3%' },
  //     { label: 'Response time', value: '1.2s' },
  //     { label: 'Documents indexed', value: '2M+' },
  //   ],
  //   technologies: ['Python', 'LangChain', 'CLIP', 'ChromaDB', 'FastAPI', 'Docker'],
  //   github: 'https://github.com',
  //   demo: 'https://demo.example.com',
  //   image: 'rag',
  //   featured: false,
  //   year: 2024,
  // },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Deep Learning',
    icon: 'brain',
    skills: [
      { name: 'PyTorch', level: 10, category: 'framework' },
      { name: 'TensorFlow / Keras', level: 10, category: 'framework' },
      { name: 'JAX / Flax', level: 2, category: 'framework' },
      { name: 'Transformers (HuggingFace)', level: 2, category: 'framework' },
      { name: 'CNNs / ViT / DETR', level: 2, category: 'concept' },
      { name: 'LLMs / Fine-tuning', level: 2, category: 'concept' },
    ],
  },
  {
    title: 'Data Science & ML',
    icon: 'bar-chart',
    skills: [
      { name: 'Scikit-learn', level: 50, category: 'framework' },
      { name: 'XGBoost / LightGBM', level: 2, category: 'framework' },
      { name: 'Pandas / Polars', level: 80, category: 'tool' },
      { name: 'Statistical Modeling', level: 80, category: 'concept' },
      { name: 'Feature Engineering', level: 10, category: 'concept' },
      { name: 'Time Series Analysis', level: 2, category: 'concept' },
    ],
  },
  {
    title: 'MLOps & Infrastructure',
    icon: 'settings',
    skills: [
      { name: 'MLflow / DVC', level: 2, category: 'tool' },
      { name: 'Kubernetes / Docker', level: 2, category: 'tool' },
      { name: 'Apache Airflow', level: 2, category: 'tool' },
      { name: 'Prometheus / Grafana', level: 2, category: 'tool' },
      { name: 'CI/CD (GitHub Actions)', level: 2, category: 'tool' },
      { name: 'Model Serving (Triton)', level: 2, category: 'tool' },
    ],
  },
  {
    title: 'Programming',
    icon: 'code',
    skills: [
      { name: 'Python', level: 70, category: 'language' },
      { name: 'SQL / NoSQL', level: 15, category: 'language' },
      { name: 'HTML / CSS', level: 98, category: 'language' },
      { name: 'JavaScript', level: 40, category: 'language' },
      { name: 'TypeScript', level: 30, category: 'language' },
      { name: 'Bash / Linux', level: 10, category: 'language' },
    ],
  },
  {
    title: 'Cloud & Data Platforms',
    icon: 'cloud',
    skills: [
      { name: 'AWS (SageMaker, S3, EC2)', level: 2, category: 'cloud' },
      { name: 'GCP (Vertex AI, BigQuery)', level: 2, category: 'cloud' },
      { name: 'Azure ML', level: 2, category: 'cloud' },
      { name: 'Apache Spark / Databricks', level: 2, category: 'tool' },
      { name: 'Kafka / Flink', level: 2, category: 'tool' },
      { name: 'dbt / Airflow', level: 2, category: 'tool' },
    ],
  },
  {
    title: 'NLP & Vision Specializations',
    icon: 'eye',
    skills: [
      { name: 'RAG / Vector DBs', level: 10, category: 'concept' },
      { name: 'RLHF / Alignment', level: 2, category: 'concept' },
      { name: 'Object Detection / YOLO', level: 2, category: 'concept' },
      { name: 'Image Segmentation', level: 40, category: 'concept' },
      { name: 'Graph Neural Networks', level: 40, category: 'concept' },
      { name: 'Diffusion Models', level: 10, category: 'concept' },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: 'codveda-ml-intern',
    company: 'Codveda Technologies',
    role: 'Stagiaire Machine Learning (Remote)',
    period: 'Août 2026 — Sept 2026',
    location: 'À distance · ID: CV/A1/84806',
    type: 'internship',
    description:
      "Stage pratique en Machine Learning (certificat délivré le 10 septembre 2026) couvrant le prétraitement des données, l'analyse exploratoire (EDA) et le développement de modèles supervisés, non supervisés et de réseaux de neurones à travers 9 notebooks progressifs.",
    achievements: [
      'Niveau 1 — Fondamentaux : pipelines de prétraitement sans fuite de données (Iris), régression linéaire (R², MSE) et KNN avec comparaison systématique de K',
      'Niveau 2 — Modèles classiques : régression logistique (odds, précision/rappel, ROC), arbres de décision élagués (F1) et clustering K-Means (méthode du coude)',
      'Niveau 3 — Méthodes avancées : Random Forest (tuning, validation croisée, importances), SVM (noyaux linéaire vs RBF, AUC) et réseau de neurones (courbes de perte train/val)',
    ],
    stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'TensorFlow'],
  },
  {
    id: 'exp1',
    company: 'Projets personnels',
    role: 'Étudiant Machine Learning & Deep Learning',
    period: 'Fév 2026 — Présent',
    location: 'Yaoundé, Cameroun',
    type: 'research',
    description: "Apprentissage approfondi et implémentation from scratch d'un neurone artificiel jusqu'au perceptron multicouche.",
    achievements: [
      'Implémenter et démontrer les différentes formules mathématiques du neurone artificiel',
      'Implémenter et démontrer les mécanismes du perceptron',
      'Implémenter et démontrer le fonctionnement du perceptron multicouche (MLP)',
    ],
    stack: ['Python', 'Algèbre linéaire', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
  },
  {
    id: 'exp2',
    company: 'Projets personnels',
    role: 'Étudiant Machine Learning',
    period: 'Jan 2026 — Fév 2026',
    location: 'Yaoundé, Cameroun',
    type: 'research',
    description: 'Apprentissage et réécriture from scratch des principaux algorithmes de Machine Learning en Python pur et NumPy.',
    achievements: [
      'Implémenter la régression linéaire par la méthode des moindres carrés (OLS) et descente de gradient',
      'Implémenter la régression logistique avec descente de gradient et normalisation Z-score',
      'Implémenter la rétropropagation sur un premier réseau de neurones',
    ],
    stack: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
  },
  // {
  //   id: 'exp3',
  //   company: 'Criteo AI Lab',
  //   role: 'Data Scientist — RecSys',
  //   period: 'Jun 2020 — Feb 2022',
  //   location: 'Paris, France',
  //   type: 'full-time',
  //   description: 'Built and maintained large-scale recommendation systems serving billions of daily ad impressions.',
  //   achievements: [
  //     'Redesigned CTR prediction model with GNN achieving +15% CTR lift across major campaigns',
  //     'Deployed real-time feature pipeline on Kafka + Flink processing 500k events/second',
  //     'Led A/B testing framework reducing experiment cycle time from 2 weeks to 3 days',
  //     'Mentored 3 junior data scientists; established ML best practices documentation',
  //   ],
  //   stack: ['Python', 'PyTorch', 'Spark', 'Kafka', 'Flink', 'Hive', 'Airflow'],
  // },
  // {
  //   id: 'exp4',
  //   company: 'INRIA',
  //   role: 'Research Intern — Machine Learning',
  //   period: 'Feb 2020 — May 2020',
  //   location: 'Sophia Antipolis, France',
  //   type: 'internship',
  //   description: 'Research on federated learning and differential privacy for healthcare data.',
  //   achievements: [
  //     'Implemented FL algorithm with DP guarantees (ε=1.0) across 10 hospital nodes',
  //     'Achieved 94% of centralized baseline accuracy while preserving patient privacy',
  //     'Co-authored workshop paper at ICLR 2020 on privacy-preserving medical AI',
  //   ],
  //   stack: ['Python', 'TensorFlow-Federated', 'PySyft', 'NumPy'],
  // },
];

export const publications: Publication[] = [
  {
    id: 'data-leakage-preprocessing',
    title: 'Le Piège Silencieux du Machine Learning : Éviter le "Data Leakage" lors du Prétraitement',
    authors: ['Rayan Diatsa'],
    venue: 'Portfolio Blog',
    year: 2026,
    type: 'article',
    abstract: 'Pourquoi un modèle affichant 98% d\'accuracy en entraînement peut-il s\'effondrer en production ? Découvrez comment une erreur subtile de normalisation peut fausser vos résultats.',
    content: `## Introduction
Imaginez la situation : vous venez de terminer la modélisation de votre jeu de données. Vos métriques d'évaluation sont exceptionnelles, votre modèle affiche une précision (accuracy) de 98%. Vous le déployez en production, confiant... et c'est la catastrophe. Les prédictions sur les nouvelles données sont très mauvaises.

Que s'est-il passé ? Vous avez probablement été victime de **Data Leakage** (ou fuite de données). Dans cet article, nous allons explorer comment cette erreur subtile s'immisce dans une phase apparemment inoffensive : le prétraitement des données (preprocessing).

---

## Qu'est-ce que le Data Leakage en Prétraitement ?
Le principe fondamental du Machine Learning est que le jeu de test (Test Set) doit simuler des données futures, totalement inconnues du modèle. Le Data Leakage se produit lorsque des éléments ou la structure mathématique de ce jeu de test "fuitent" dans le jeu d'entraînement (Train Set) pendant le développement du modèle.

L'une des façons les plus courantes — et les plus vicieuses — de créer une telle fuite, est d'appliquer des transformations statistiques (comme la normalisation, la standardisation, ou l'imputation de valeurs manquantes) sur l'ensemble du jeu de données, **avant** de procéder à la séparation Train/Test.

---

## L'Erreur Classique (À éviter)
Prenons l'exemple de la standardisation (Z-score normalization), que j'ai eu l'occasion de coder de zéro dans un récent projet de Régression Logistique. La formule implique de soustraire la moyenne globale de la variable, puis de la diviser par son écart-type.

Voici l'approche erronée que l'on observe souvent :

\`\`\`python
# ERREUR CLASSIQUE : Normaliser AVANT de séparer
# La moyenne et l'écart-type sont calculés sur CHAQUE ligne, y compris les futures données de test !
X_normalized = (X - X.mean()) / X.std()

# Le modèle va s'entraîner sur des données qui "connaissent" déjà les statistiques globales...
X_train, X_test, y_train, y_test = train_test_split(X_normalized, y, test_size=0.2)
\`\`\`

**Pourquoi est-ce mauvais ?** Parce que la moyenne (et l'écart-type) que vous avez utilisée pour transformer votre \`X_train\` a été influencée par les valeurs de votre \`X_test\`. Votre modèle a secrètement "vu" une information mathématique sur les données de test à l'avance. Son évaluation sera alors facticement optimiste.

---

## La Bonne Pratique : Respecter la Chronologie des Données
La règle d'or en Data Science est stricte : **Séparer d'abord, Transformer ensuite.**

Les paramètres de prétraitement (la moyenne \`mean\` et l'écart-type \`std\`) doivent être "appris" uniquement sur les données d'entraînement. Ces mêmes paramètres sont ensuite appliqués aux données d'entraînement ET aux données de test.

Voici la bonne approche, tirée de l'implémentation *From Scratch* de mon algorithme :

\`\`\`python
# BONNE PRATIQUE : Séparer d'abord
# 1. On sépare les données D'ABORD
X_train, X_test, y_train, y_test = train_test_split_manual(X, y, test_size=0.2)

# 2. On calcule les paramètres UNIQUEMENT sur X_train
mean_train = np.mean(X_train, axis=0)
std_train = np.std(X_train, axis=0)

# 3. On applique la transformation au Train ET au Test, en utilisant UNIQUEMENT mean_train et std_train
X_train_norm = (X_train - mean_train) / std_train
X_test_norm = (X_test - mean_train) / std_train
\`\`\`

Même si le \`X_test\` a sa propre moyenne mathématique dans l'absolu, nous l'ignorons volontairement. Nous le traitons exactement de la même manière qu'une nouvelle donnée isolée arrivant dans l'algorithme une fois en production.

---

## Conclusion
Dans un pipeline de Machine Learning, l'hygiène de la donnée est tout aussi vitale que le choix de l'algorithme. Gérer le prétraitement après la séparation de vos données garantit que vos métriques d'évaluation reflètent la performance réalisée par votre modèle face à la réalité.

Avoir conscience de l'étanchéité absolue qui doit exister entre votre Train et votre Test n'est pas qu'un détail d'implémentation, c'est la marque d'une véritable maturité scientifique en Data Science.

> **Conseil bonus :** Si vous utilisez scikit-learn, le module \`Pipeline\` est conçu exactement pour éviter ce type de fuite en enchaînant les transformations proprement sur vos folds de données !`,
    tags: ['Machine Learning', 'Data Preprocessing', 'Best Practices', 'Python'],
  },
  {
    id: 'logistic-regression-from-scratch',
    title: 'Épisode 3 : Régression Logistique From Scratch — Quand la Droite Apprend à Dire Oui ou Non',
    authors: ['Rayan Diatsa'],
    venue: 'Portfolio Blog',
    year: 2026,
    type: 'article',
    abstract: 'Après la Régression Linéaire et le KNN, j\'ai codé une Régression Logistique entièrement from scratch. Retour sur la sigmoïde, la descente de gradient, et les pièges rencontrés en chemin.',
    content: `## Introduction
Après avoir implémenté la **Régression Linéaire** (Épisode 1) et le **KNN** (Épisode 2), il était temps de franchir un cap : passer de la **régression** (prédire un nombre) à la **classification** (prédire une catégorie).

La **Régression Logistique** est le pont parfait entre ces deux mondes. Malgré son nom trompeur, ce n'est pas un algorithme de régression — c'est un classifieur binaire. Et sous son apparente simplicité se cache une mécanique élégante que j'ai voulu comprendre en profondeur en la codant de zéro.

---

## Le Cœur de l'Algorithme : La Fonction Sigmoïde

En régression linéaire, la sortie est un nombre réel quelconque : \`ŷ = X·w + b\`. Mais pour la classification, on a besoin d'une **probabilité** entre 0 et 1.

C'est le rôle de la **sigmoïde** :

\`\`\`python
def model(X, w, b):
    Z = X.dot(w) + b
    A = 1 / (1 + np.exp(-Z))
    return A
\`\`\`

Cette fonction "écrase" n'importe quelle valeur réelle dans l'intervalle [0, 1]. Si le résultat est ≥ 0.5, on prédit la classe 1, sinon la classe 0.

---

## Le Coût : Binary Cross-Entropy (Log-Loss)

Comment savoir si notre modèle se trompe ? On ne peut pas utiliser le MSE (Mean Squared Error) de la régression linéaire — la surface serait non-convexe et la descente de gradient resterait bloquée dans des minimums locaux.

On utilise plutôt le **Log-Loss** :

\`\`\`python
def log_loss(y, A):
    m = len(y)
    epsilon = 1e-15
    A = np.clip(A, epsilon, 1 - epsilon)
    J = -1 / m * np.sum(y * np.log(A) + (1 - y) * np.log(1 - A))
    return J
\`\`\`

**L'intuition :**
- Si \`y=1\` et le modèle prédit \`A≈1\` → \`log(1) = 0\` → coût faible (bonne prédiction)
- Si \`y=1\` et le modèle prédit \`A≈0\` → \`log(0) → -∞\` → coût élevé (forte pénalité)

Le \`np.clip\` est crucial : sans lui, \`log(0)\` produit \`-inf\` et fait exploser tout le calcul. Un piège classique !

---

## La Descente de Gradient : Apprendre Pas à Pas

Le modèle s'améliore en ajustant ses poids \`w\` et son biais \`b\` à chaque itération :

\`\`\`python
def gradients(X, A, y):
    m = len(y)
    dw = 1 / m * X.T.dot(A - y)    # Direction du changement pour w
    db = 1 / m * np.sum(A - y)      # Direction du changement pour b
    return (dw, db)

def update(w, b, dw, db, learning_rate):
    w = w - learning_rate * dw
    b = b - learning_rate * db
    return (w, b)
\`\`\`

**Ce que j'ai appris :** Le \`learning_rate\` est vraiment un exercice d'équilibre :
- **Trop petit** (0.0001) → le modèle converge, mais il faut 100k itérations
- **Trop grand** (10.0) → la loss oscille et ne descend jamais
- **Le bon compromis** (0.01 à 0.1 après normalisation) → convergence en ~1000 itérations

---

## Le Pipeline Complet

L'ensemble s'orchestre dans une fonction maîtresse qui enchaîne les étapes à chaque itération :

\`\`\`python
for i in range(n_iter):
    A_train = model(X_train, w, b)       # 1. Forward Pass
    loss = log_loss(y_train, A_train)     # 2. Calcul du coût
    dw, db = gradients(X_train, A_train, y_train)  # 3. Backward Pass
    w, b = update(w, b, dw, db, lr)      # 4. Mise à jour
\`\`\`

C'est exactement la même boucle que pour un réseau de neurones — la Régression Logistique n'est rien d'autre qu'un **neurone artificiel unique** !

---

## Les Pièges Rencontrés

**1. La normalisation est obligatoire**
Sans normalisation Z-Score, les features avec des valeurs très différentes (âge: 20-80, revenu: 10000-100000) déséquilibrent complètement les gradients. Le modèle converge en 50 itérations avec normalisation, vs. ne converge pas du tout sans.

**2. Le reshape des labels**
Les labels \`y\` doivent avoir le shape \`(m, 1)\` et non \`(m,)\`. Sinon, le broadcasting NumPy crée des matrices géantes silencieusement au lieu de vecteurs — et la loss affiche des valeurs absurdes sans qu'aucune erreur ne soit levée.

**3. Le log(0) silencieux**
Sans le \`np.clip(A, epsilon, 1-epsilon)\`, une prédiction parfaite de 0 ou 1 provoque \`log(0) = -inf\`, qui se propage dans toute la chaîne de calcul.

---

## Conclusion

La Régression Logistique est bien plus qu'un simple classificateur — c'est la **porte d'entrée vers le Deep Learning**. En la codant from scratch, on comprend que chaque réseau de neurones n'est qu'un empilement de ces mêmes briques : sigmoïde, coût, gradient, mise à jour.

Le prochain épisode ? Coder un **arbre de décision** from scratch, pour découvrir une approche radicalement différente de la classification.`,
    tags: ['Machine Learning', 'Logistic Regression', 'Gradient Descent', 'Python', 'From Scratch'],
  },
  // {
  //   id: 'pub1',
  //   title: 'Efficient Long-Context Transformers via Hierarchical Sparse Attention',
  //   authors: ['Alex Chen', 'Maria Santos', 'Yuki Tanaka', 'David Kim'],
  //   venue: 'NeurIPS 2023',
  //   year: 2023,
  //   type: 'conference',
  //   abstract: 'We propose HierSparse, a hierarchical sparse attention mechanism that reduces the computational complexity of self-attention from O(n²) to O(n log n) while maintaining full expressiveness for long-context tasks. Evaluated across 7 benchmarks, HierSparse matches full attention performance with 4× speed improvement at 16k context length.',
  //   arxiv: 'https://arxiv.org/abs/2312.xxxxx',
  //   citations: 127,
  //   tags: ['Transformers', 'Attention', 'Efficiency', 'LLM'],
  // },
  // {
  //   id: 'pub2',
  //   title: 'MedViT-3D: Vision Transformers for Volumetric Medical Image Segmentation',
  //   authors: ['Alex Chen', 'Sophie Dubois', 'Ahmed Hassan'],
  //   venue: 'Medical Image Analysis',
  //   year: 2023,
  //   type: 'journal',
  //   abstract: 'We introduce MedViT-3D, a pure Vision Transformer architecture for 3D medical image segmentation. Our approach uses 3D window attention with shifted partitioning, achieving state-of-the-art results on BraTS 2023, LiTS, and KiTS23 benchmarks without CNN priors.',
  //   doi: '10.1016/j.media.2023.xxxxx',
  //   arxiv: 'https://arxiv.org/abs/2308.xxxxx',
  //   citations: 89,
  //   tags: ['Medical AI', 'ViT', 'Segmentation', 'Computer Vision'],
  // },
  // {
  //   id: 'pub3',
  //   title: 'Privacy-Preserving Federated Learning for Clinical NLP with Differential Privacy',
  //   authors: ['Alex Chen', 'Isabelle Moreau', 'Thomas Weber'],
  //   venue: 'ICLR 2021 Workshop on Healthcare AI',
  //   year: 2021,
  //   type: 'workshop',
  //   abstract: 'We present a federated learning framework for clinical text classification that provides (ε, δ)-differential privacy guarantees. Across 10 hospital nodes, our approach achieves 94% of centralized accuracy with ε=1.0, enabling privacy-preserving medical AI at scale.',
  //   arxiv: 'https://arxiv.org/abs/2104.xxxxx',
  //   citations: 43,
  //   tags: ['Federated Learning', 'Differential Privacy', 'NLP', 'Healthcare'],
  // },
  {
    id: 'encoding-paradigms-categorical-data',
    title: 'Encoding Paradigms: Label vs One-Hot — Choisir la Bonne Représentation pour vos Données Catégorielles',
    authors: ['Rayan Diatsa'],
    venue: 'ML Blog',
    year: 2026,
    type: 'article',
    abstract: 'Une exploration profonde des méthodes d\'encodage des variables catégorielles. Comprendre quand utiliser le Label Encoding pour les données ordinales et le One-Hot Encoding pour les données nominales, tout en évitant les pièges de la multicolinéarité et de la dimensionnalité.',
    content: `
# Encoding Paradigms: Label vs One-Hot — Choisir la Bonne Représentation pour vos Données Catégorielles

### Introduction
Les algorithmes de Machine Learning sont des moteurs mathématiques. Ils ne comprennent pas le texte, les couleurs ou les catégories sociales ; ils ne comprennent que les nombres. Pourtant, le monde réel est rempli de données non numériques. Comment transformer un "Rouge", "Vert", "Bleu" en quelque chose qu'un modèle peut digérer sans introduire de biais mathématiques ? C'est le rôle de l'**Encoding**.

Dans cet article, nous allons décortiquer les deux paradigmes les plus fondamentaux : le **Label Encoding** et le **One-Hot Encoding**.

---

### 1. Label Encoding : L'Ordre Compte
Le Label Encoding consiste à assigner un entier unique à chaque catégorie. Par exemple : \`[Petit, Moyen, Grand]\` devient \`[0, 1, 2]\`.

**Quand l'utiliser ?**
Uniquement pour les données **ordinales**, c'est-à-dire là où il existe un ordre logique ou une hiérarchie. L'algorithme pourra interpréter que \`2 > 1\`, ce qui fait sens pour une taille ou un niveau d'étude.

**Le Risque : La Hiérarchie Fantôme**
Si vous appliquez le Label Encoding à des données **nominales** (ex: pays de naissance : France=0, Canada=1, Japon=2), le modèle croira que le Japon est "plus grand" ou "plus important" que la France. Cela crée un biais mathématique qui n'existe pas dans la réalité.

---

### 2. One-Hot Encoding : L'Égalité par la Dimension
Le One-Hot Encoding crée une nouvelle colonne pour chaque catégorie. Chaque colonne contient un \`1\` si la donnée appartient à la catégorie, et \`0\` sinon.

**Quand l'utiliser ?**
Pour les données **nominales** sans ordre intrinsèque. Chaque catégorie est traitée sur un pied d'égalité mathématique.

**Le Piège : La Multicolinéarité (Dummy Variable Trap)**
Si vous avez deux catégories (Homme/Femme), créer deux colonnes est redondant. Si \`Homme=0\`, alors \`Femme\` est forcément \`1\`. Cette dépendance linéaire peut perturber certains modèles comme la Régression Linéaire ou Logistique.

*Solution :* En utilisant \`drop_first=True\` dans pandas, vous supprimez une colonne redondante.

---

### Implémentation Pratique (Python)

Voici comment gérer ces paradigmes avec élégance :

\`\`\`python
import pandas as pd
from sklearn.preprocessing import LabelEncoder, OneHotEncoder

# Dataset d'exemple
data = {
    'Taille': ['Petit', 'Grand', 'Moyen', 'Petit'], # Ordinal
    'Couleur': ['Rouge', 'Bleu', 'Vert', 'Rouge']   # Nominal
}
df = pd.DataFrame(data)

# 1. Label Encoding pour 'Taille'
# Note: Idéalement, utilisez un mapping manuel pour contrôler l'ordre
mapping = {'Petit': 0, 'Moyen': 1, 'Grand': 2}
df['Taille_Encoded'] = df['Taille'].map(mapping)

# 2. One-Hot Encoding pour 'Couleur'
df_ohe = pd.get_dummies(df['Couleur'], prefix='Color', drop_first=True)
df = pd.concat([df, df_ohe], axis=1)

print(df.drop(['Taille', 'Couleur'], axis=1))
\`\`\`

### Conclusion
L'encodage n'est pas qu'une simple étape technique de formatage. C'est un choix de design qui définit comment votre modèle perçoit les relations entre les données. Un mauvais choix d'encoding peut transformer un excellent dataset en un modèle biaisé ou inefficace.
`,
    tags: ['Machine Learning', 'Data Preprocessing', 'Categorical Data', 'Python'],
  },
];

// Les fichiers référencés par `thumbnail` et `document` vivent dans public/certifications/
// et sont donc adressés par un chemin absolu depuis la racine du site.
export const certifications: Certification[] = [
  {
    id: 'datacamp-openai-api',
    title: 'Working with the OpenAI API',
    category: 'formation',
    issuer: 'DataCamp',
    platform: 'DataCamp',
    duration: '3 h',
    issueDate: '2026-12-15',
    description:
      "Formation pratique sur l'utilisation de l'API OpenAI en Python : requêtes sécurisées, gestion des tokens et limites de débit, modèles multimodaux (texte, chat, images, embeddings, audio) et contrôle des sorties (rôles système/utilisateur, température).",
    skills: ['OpenAI API', 'Python', 'Prompt Engineering', 'Tokens & Context', 'LLM Integration'],
    credentialId: '50,396,503',
    thumbnail: '/certifications/thumbs/work-with-openai-api.jpg',
    document: { type: 'pdf', url: '/certifications/work-with-openai-api.pdf' },
    featured: true,
  },
  {
    id: 'devfest-yaounde-2026',
    title: 'DevFest Yaoundé 2026 — Participant',
    category: 'participation',
    issuer: 'Google Developer Groups (GDG) Yaoundé',
    issueDate: '2026-11-21',
    description:
      "Participation à l'édition 2026 du DevFest Yaoundé (20–21 novembre 2026), grand rendez-vous annuel de la communauté GDG au Cameroun : conférences, ateliers pratiques et échanges autour de l'IA, de Gemini, du Web, d'Android et du Cloud.",
    skills: ['Communauté tech', 'Web', 'Cloud', 'IA / Gemini', 'Networking'],
    credentialId: 'DFY26-0QM8-7EN4',
    credentialUrl: 'https://gdgyaounde.com/',
    thumbnail: '/certifications/thumbs/devfest-yaounde-2026.jpg',
    document: { type: 'pdf', url: '/certifications/devfest-yaounde-2026.pdf' },
    featured: true,
  },
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA Space Apps Challenge 2026 — Galactic Problem Solver',
    category: 'competition',
    issuer: 'NASA International Space Apps Challenge',
    issueDate: '2026-11-15',
    description:
      "Certificat Galactic Problem Solver décerné pour la participation au hackathon international NASA Space Apps Challenge (14–15 novembre 2026, thème : \"The Next Frontier\"), axé sur la résolution de défis terrestres et spatiaux avec des données ouvertes.",
    skills: ['Problem Solving', 'Data Analysis', 'Innovation', 'Team Collaboration', 'Prototyping'],
    credentialUrl: 'https://www.spaceappschallenge.org/2026/',
    sources: [{ label: 'NASA Space Apps 2026', url: 'https://www.spaceappschallenge.org/2026/' }],
    thumbnail: '/certifications/nasa-space-apps-2026.jpg',
    document: { type: 'image', url: '/certifications/nasa-space-apps-2026.jpg' },
    featured: true,
  },
  {
    id: 'cits-2026',
    title: 'Cameroon International Tech Summit 2026 — Participant',
    category: 'participation',
    issuer: 'Mountain Hub · GIZ · PNUD Cameroun',
    issueDate: '2026-10-26',
    description:
      "Certificat de participation au Cameroon International Tech Summit 2026 (15–17 octobre 2026, Palais des Congrès de Yaoundé, thème : \"The Bold Agenda\"), plateforme nationale réunissant les acteurs de l'écosystème technologique et entrepreneurial camerounais.",
    skills: ['Networking', 'Innovation', 'Entrepreneuriat', 'Écosystème tech', 'Communication'],
    credentialUrl: 'https://citscm.com/',
    sources: [
      { label: 'Site officiel CITS', url: 'https://citscm.com/' },
      {
        label: 'Article PNUD Cameroun',
        url: 'https://www.undp.org/cameroon/blog/cits-2026-turning-cameroons-digital-potential-opportunities-youth-and-development',
      },
    ],
    thumbnail: '/certifications/thumbs/cits-2026.jpg',
    document: { type: 'pdf', url: '/certifications/cits-2026.pdf' },
  },
  {
    id: 'stage-ml-codveda',
    title: 'Machine Learning Internship — Codveda Technologies',
    category: 'certification',
    issuer: 'Codveda Technologies',
    platform: 'Codveda Technologies',
    duration: 'Août – Sept 2026',
    issueDate: '2026-09-10',
    description:
      "Certificat de fin de stage en Machine Learning chez Codveda Technologies (période : août–septembre 2026). Travaux réalisés sur 9 notebooks (3 niveaux) : prétraitement de données, analyse exploratoire (EDA), régression linéaire/logistique, KNN, arbres de décision, K-Means, Random Forest, SVM et réseaux de neurones.",
    skills: [
      'Data Preprocessing',
      'Exploratory Data Analysis',
      'Model Development',
      'Scikit-learn',
      'Supervised & Unsupervised ML',
      'Neural Networks',
    ],
    credentialId: 'CV/A1/84806',
    credentialUrl: 'https://github.com/RayanCoder681/ml-intern-projects',
    sources: [
      { label: 'Dépôt des 9 notebooks', url: 'https://github.com/RayanCoder681/ml-intern-projects' },
      { label: 'Site Codveda', url: 'https://www.codveda.com' },
    ],
    thumbnail: '/certifications/thumbs/stage-ml-codveda.jpg',
    document: { type: 'pdf', url: '/certifications/stage-ml-codveda.pdf' },
    featured: true,
  },
  {
    id: 'devweb-intermediaire',
    title: 'Développement Web — Niveau Intermédiaire',
    category: 'formation',
    issuer: 'D-CLIC · OIF',
    platform: 'D-CLIC Francophonie',
    duration: '60 h',
    issueDate: '2026-09-30',
    description:
      "Formation tutorée de 60 h à distance (août–septembre 2026) dans le cadre du programme D-CLIC de l'Organisation internationale de la Francophonie : HTML5 avancé, CSS3 responsive, DOM JavaScript, PHP moderne (MVC, validation, sécurité), application CRUD complète, Git/GitHub et déploiement.",
    skills: ['HTML5', 'CSS3 Responsive', 'JavaScript DOM', 'PHP / MVC', 'CRUD', 'Git / GitHub'],
    credentialId: 'NQHPV5Ad6w',
    credentialUrl: 'https://dclicfrancophonie.org/',
    thumbnail: '/certifications/thumbs/devweb-intermediaire.jpg',
    document: { type: 'pdf', url: '/certifications/devweb-intermediaire.pdf' },
  },
  {
    id: 'icsc-2026',
    title: 'International Computer Science Competition 2026 — Qualification',
    category: 'competition',
    issuer: 'ICSC',
    issueDate: '2026-07-20',
    description:
      "Certificat de participation au tour de qualification de l'International Computer Science Competition (ICSC) 2026, compétition internationale extrascolaire d'informatique pour lycéens et étudiants.",
    skills: ['Algorithmique', 'Computer Science', 'Problem Solving', 'Raisonnement formel'],
    credentialId: 'QR-2026-1038063EDF19',
    credentialUrl: 'https://icscompetition.org/verify',
    sources: [{ label: 'Vérifier (ICSC)', url: 'https://icscompetition.org/verify' }],
    thumbnail: '/certifications/thumbs/icsc-2026.jpg',
    document: { type: 'pdf', url: '/certifications/icsc-2026.pdf' },
  },
  {
    id: 'dclic-devweb',
    title: 'Développement Web — Niveau Débutant',
    category: 'formation',
    issuer: 'D-CLIC · OIF',
    platform: 'D-CLIC Francophonie',
    duration: '60 h',
    issueDate: '2026-07-17',
    description:
      "Formation tutorée de 60 h à distance (mai–juillet 2026) dans le cadre du programme D-CLIC de l'OIF : historique et protocoles du web, écoconception numérique, bases solides en HTML5, mise en forme CSS3 et interactions JavaScript.",
    skills: ['Protocoles Web', 'HTML5', 'CSS3', 'JavaScript', 'Numérique responsable'],
    credentialId: 'HZbkCmFhjK',
    credentialUrl: 'https://dclicfrancophonie.org/',
    thumbnail: '/certifications/thumbs/devweb-dclic.jpg',
    document: { type: 'pdf', url: '/certifications/devweb-dclic.pdf' },
  },
  {
    id: 'anthropic-claude-code-101',
    title: 'Claude Code 101',
    category: 'formation',
    issuer: 'Anthropic',
    platform: 'Anthropic Academy',
    issueDate: '2026-06-05',
    description:
      "Formation officielle Anthropic Academy sur Claude Code : boucle agentique (explorer → planifier → coder → commiter), gestion du contexte (/compact, /clear), mémoire de projet via CLAUDE.md, serveurs MCP et hooks.",
    skills: ['Claude Code', 'AI Coding Agents', 'Agentic Workflows', 'MCP', 'Software Engineering'],
    thumbnail: '/certifications/thumbs/anthropic-claude-code-101.jpg',
    document: { type: 'pdf', url: '/certifications/anthropic-claude-code-101.pdf' },
  },
  {
    id: 'anthropic-claude-skills',
    title: 'Introduction to Agent Skills',
    category: 'formation',
    issuer: 'Anthropic',
    platform: 'Anthropic Academy',
    issueDate: '2026-06-05',
    description:
      "Formation Anthropic Academy consacrée aux Skills réutilisables (instructions, scripts et ressources Markdown) permettant de personnaliser le comportement des agents et de standardiser des workflows techniques.",
    skills: ['Agent Skills', 'Reusable Instructions', 'Agent Customization', 'Workflow Automation'],
    thumbnail: '/certifications/thumbs/anthropic-claude-skills.jpg',
    document: { type: 'pdf', url: '/certifications/anthropic-claude-skills.pdf' },
  },
  {
    id: 'anthropic-claude-subagents',
    title: 'Introduction to Subagents',
    category: 'formation',
    issuer: 'Anthropic',
    platform: 'Anthropic Academy',
    issueDate: '2026-06-05',
    description:
      "Formation Anthropic Academy sur la délégation à des sous-agents spécialisés disposant d'une fenêtre de contexte isolée pour paralléliser les recherches, débogages et tâches complexes.",
    skills: ['Subagents', 'Task Delegation', 'Multi-Agent Systems', 'Context Isolation'],
    thumbnail: '/certifications/thumbs/anthropic-claude-subagents.jpg',
    document: { type: 'pdf', url: '/certifications/anthropic-claude-subagents.pdf' },
  },
  {
    id: 'yango-mobility-hackathon-2026',
    title: 'Yaoundé Mobility Prediction Hackathon — Participant',
    category: 'competition',
    issuer: 'Yango Cameroun · Zindi',
    issueDate: '2026-04-18',
    description:
      "Participation (équipe Team RayanVolt) au premier hackathon Yango × Zindi au Cameroun : prédiction des durées de trajets en taxi à Yaoundé à partir de données réelles de courses et de météo.",
    skills: ['Data Science', 'Machine Learning', 'Feature Engineering', 'Python', 'Teamwork'],
    thumbnail: '/certifications/yango-mobility-hackathon-2026.png',
    document: { type: 'image', url: '/certifications/yango-mobility-hackathon-2026.png' },
  },
  {
    id: 'coursera-intro-generative-ai',
    title: 'Start Writing Prompts like a Pro',
    category: 'formation',
    issuer: 'Google',
    platform: 'Coursera',
    module: 'Google Prompting Essentials — Cours 1',
    duration: '2 h',
    issueDate: '2026-04-08',
    description:
      "Premier cours de la spécialisation Google Prompting Essentials sur Coursera : méthode structurée en 5 étapes (Tâche, Contexte, Références, Évaluer, Itérer), prompting multimodal et usage responsable des LLM.",
    skills: ['Prompt Engineering', 'AI Literacy', 'Multimodal Prompts', 'Responsible AI'],
    credentialId: '6QTMPD7UFA9T',
    credentialUrl: 'https://coursera.org/verify/6QTMPD7UFA9T',
    sources: [{ label: 'Vérifier (Coursera)', url: 'https://coursera.org/verify/6QTMPD7UFA9T' }],
    thumbnail: '/certifications/thumbs/coursera-intro-generative-ai.jpg',
    document: { type: 'pdf', url: '/certifications/coursera-intro-generative-ai.pdf' },
  },
  {
    id: 'ml-training-session-aicell',
    title: 'Session de formation Machine Learning — Participant',
    category: 'participation',
    issuer: 'AI Cell ENSPY · École Nationale Supérieure Polytechnique de Yaoundé',
    issueDate: '2026-03-21',
    description:
      "Participation à la session de formation au Machine Learning organisée par la cellule IA de l'ENSPY (certificat signé par James Assiene, Founder Emeritus & Research Engineer chez Google DeepMind, et Balbino Tchoutzine, AI Cell Lead).",
    skills: ['Machine Learning', 'Fondamentaux IA', 'Apprentissage collectif', 'Communauté ENSPY'],
    thumbnail: '/certifications/thumbs/ml-training-session.jpg',
    document: { type: 'pdf', url: '/certifications/ml-training-session.pdf' },
  },
  {
    id: 'udemy-numpy',
    title: 'NumPy, SciPy, Matplotlib & Pandas A-Z: Machine Learning',
    category: 'formation',
    issuer: 'Sara Academy',
    platform: 'Udemy',
    duration: '6,5 h',
    issueDate: '2026-02-18',
    description:
      "Formation pratique sur l'écosystème scientifique Python indispensable au Machine Learning : calcul vectoriel avec NumPy, analyse avec Pandas, calcul scientifique avec SciPy et visualisation avec Matplotlib.",
    skills: ['NumPy', 'SciPy', 'Pandas', 'Matplotlib', 'Python'],
    credentialId: 'UC-7ef6ac4f-a532-4602-aa03-464e96d68b6f',
    credentialUrl: 'https://ude.my/UC-7ef6ac4f-a532-4602-aa03-464e96d68b6f',
    thumbnail: '/certifications/udemy-numpy.jpg',
    document: { type: 'image', url: '/certifications/udemy-numpy.jpg' },
  },
  {
    id: 'udemy-gen-ai',
    title: 'Google Cloud GenAI Leader Certification: Complete Training',
    category: 'formation',
    issuer: 'Luxmi Narayan',
    platform: 'Udemy',
    duration: '1,5 h',
    issueDate: '2026-01-19',
    description:
      "Formation préparatoire autour des fondamentaux de l'IA générative sur Google Cloud : concepts clés des modèles génératifs, cas d'usage métier et gouvernance responsable.",
    skills: ['Generative AI', 'Google Cloud', 'AI Strategy', 'Applied AI'],
    credentialId: 'UC-6db9f1ca-bba8-4f03-b9d2-64acd9e204f4',
    credentialUrl: 'https://ude.my/UC-6db9f1ca-bba8-4f03-b9d2-64acd9e204f4',
    thumbnail: '/certifications/udemy-gen-ai.jpg',
    document: { type: 'image', url: '/certifications/udemy-gen-ai.jpg' },
  },
];

export const communityActivities: CommunityActivity[] = [
  {
    id: 'devfest-yaounde-2026',
    title: 'DevFest Yaoundé 2026',
    organization: 'Google Developer Groups (GDG) Yaoundé',
    role: 'Participant',
    type: 'event',
    period: '20–21 Novembre 2026',
    certificateDate: '21 Novembre 2026',
    location: 'Yaoundé, Cameroun',
    description:
      "Participation au DevFest Yaoundé, plus grand événement annuel de la communauté GDG dans la capitale camerounaise : conférences techniques, ateliers pratiques et échanges autour de l'IA, de Gemini, du web, d'Android et du cloud.",
    highlights: [
      'Conférences et ateliers autour de Gemini, du web et du cloud',
      'Rencontres avec la communauté développeur de Yaoundé',
      'Certificat de participation officiel (ID : DFY26-0QM8-7EN4)',
    ],
    image: '/certifications/thumbs/devfest-yaounde-2026.jpg',
    gallery: ['/certifications/thumbs/devfest-yaounde-2026.jpg', '/images/community/conference.svg'],
    link: 'https://gdgyaounde.com/',
    featured: true,
  },
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA Space Apps Challenge 2026',
    organization: 'NASA',
    role: 'Galactic Problem Solver',
    type: 'hackathon',
    period: '14–15 Novembre 2026',
    location: 'Yaoundé / En ligne',
    description:
      "Participation au hackathon international NASA Space Apps Challenge (thème : \"The Next Frontier\"). Un défi collaboratif visant à concevoir des solutions aux enjeux terrestres et spatiaux à partir des données ouvertes de la NASA.",
    highlights: [
      'Résolution de défis scientifiques et technologiques en équipe',
      'Exploitation de données ouvertes et prototypage rapide',
      'Certificat officiel Galactic Problem Solver',
    ],
    image: '/certifications/nasa-space-apps-2026.jpg',
    gallery: ['/certifications/nasa-space-apps-2026.jpg', '/images/community/hackathon.svg'],
    link: 'https://www.spaceappschallenge.org/2026/',
    sources: [{ label: 'NASA Space Apps 2026', url: 'https://www.spaceappschallenge.org/2026/' }],
    featured: true,
  },
  {
    id: 'cits-2026',
    title: 'Cameroon International Tech Summit (CITS) 2026',
    organization: 'Mountain Hub · GIZ · PNUD Cameroun',
    role: 'Participant',
    type: 'event',
    period: '15–17 Octobre 2026',
    certificateDate: '26 Octobre 2026',
    location: 'Palais des Congrès, Yaoundé, Cameroun',
    description:
      "Participation au Cameroon International Tech Summit (thème : \"The Bold Agenda\"), une plateforme nationale réunissant les acteurs de l'écosystème technologique et entrepreneurial autour de l'innovation et du développement numérique du Cameroun.",
    highlights: [
      'Rencontres avec des professionnels et innovateurs tech',
      'Découverte de projets innovants et du National Innovation Bootcamp',
      "Échanges avec des équipes d'innovation venues des 10 régions du Cameroun",
    ],
    image: '/certifications/thumbs/cits-2026.jpg',
    gallery: ['/certifications/thumbs/cits-2026.jpg', '/images/community/conference.svg'],
    link: 'https://citscm.com/',
    sources: [
      { label: 'Site officiel CITS', url: 'https://citscm.com/' },
      {
        label: 'Article PNUD Cameroun',
        url: 'https://www.undp.org/cameroon/blog/cits-2026-turning-cameroons-digital-potential-opportunities-youth-and-development',
      },
    ],
    featured: true,
  },
  {
    id: 'yango-mobility-hackathon-2026',
    title: 'Yaoundé Mobility Prediction Hackathon',
    organization: 'Yango Cameroun · Zindi',
    role: 'Participant · Team RayanVolt',
    type: 'competition',
    period: '18 Avril 2026',
    location: 'Yaoundé, Cameroun',
    description:
      "Premier hackathon Yango × Zindi organisé au Cameroun, réunissant plus de 300 passionnés de data science pour prédire les durées de trajets en taxi à Yaoundé à partir de données de courses et de météo.",
    highlights: [
      'Modélisation ML appliquée à la mobilité urbaine locale',
      'Manipulation de données réelles de trajets et de météo',
      'Immersion en conditions de compétition sur Zindi',
    ],
    image: '/certifications/yango-mobility-hackathon-2026.png',
    gallery: ['/certifications/yango-mobility-hackathon-2026.png', '/images/community/competition.svg'],
  },
  {
    id: 'ai-cell-ml-training',
    title: 'Session de formation Machine Learning — AI Cell ENSPY',
    organization: 'AI Cell ENSPY',
    role: 'Participant',
    type: 'volunteering',
    period: '21 Mars 2026',
    location: 'ENSPY, Yaoundé, Cameroun',
    description:
      "Participation à la session de formation au Machine Learning organisée par la cellule IA de l'École Nationale Supérieure Polytechnique de Yaoundé, dans une dynamique d'apprentissage collectif entre étudiants passionnés d'IA.",
    highlights: [
      'Consolidation des fondamentaux du Machine Learning',
      'Échanges techniques au sein de la cellule IA de l’ENSPY',
      'Attestation signée par James Assiene (Google DeepMind) et Balbino Tchoutzine',
    ],
    image: '/certifications/thumbs/ml-training-session.jpg',
    gallery: ['/certifications/thumbs/ml-training-session.jpg', '/images/community/volunteering.svg'],
  },
];
