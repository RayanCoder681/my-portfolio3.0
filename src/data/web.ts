import type { Project, SkillCategory, Experience, Publication, Stat, Certification, CommunityActivity } from '../types';
import { certifications as aiCertifications, communityActivities as aiCommunityActivities } from './index';

export const webPersonalInfo = {
    name: 'Rayan Diatsa',
    title: 'Développeur Web & Créateur orienté IA',
    tagline: 'Je conçois des interfaces web claires, vivantes et utiles.',
    bio: `Développeur web orienté produit, je travaille avec React, TypeScript et Tailwind pour créer des expériences propres et modernes. J'aime connecter un front soigné à une logique backend solide, avec le même souci de clarté que dans mes projets IA.`,
    location: 'Yaoundé, Cameroun',
    email: 'rayandiatsa@gmail.com',
    available: true,
    github: 'https://github.com/RayanCoder681',
    linkedin: 'https://linkedin.com/in/rayan-diatsa-0a539734a',
    scholar: 'https://scholar.google.com',
};

export const webStats: Stat[] = [
    { label: 'Projets réalisés', value: '4', suffix: '+', description: 'Applications web full-stack' },
    { label: "Années d'expérience", value: '1', suffix: '+', description: 'Frontend & Backend' },
    { label: 'Technologies', value: '10', suffix: '+', description: 'Outils pratiqués' },
];

export const webProjects: Project[] = [
    {
        id: 'web-portfolio',
        title: 'Interactive Portfolio',
        subtitle: 'Dual-track Developer & AI Portfolio',
        description: 'A dynamic, highly interactive portfolio exposing both Web Development and Machine Learning skills using modern React patterns.',
        longDescription: 'Created a complex dual-track app that switches smoothly between two entirely different personas (AI Engineer vs Web Developer) using context and Framer Motion. Engineered with React, TypeScript, and a premium Liquid Glass UI design using TailwindCSS.',
        tags: ['React', 'TypeScript', 'TailwindCSS'],
        category: 'web-development',
        metrics: [],
        technologies: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
        github: 'https://github.com/RayanCoder681/my-portfolio3.0',
        image: '/images/portfolio-preview.jpg',
        featured: true,
        year: 2026,
    },
    {
        id: 'offline-messenger',
        title: 'Messagerie Offline',
        subtitle: 'PWA Instant Messaging App',
        description: 'An offline-first instant messaging web application built with a modern tech stack.',
        longDescription: 'A sophisticated web application offering instant messaging capabilities even in low-connectivity environments. Uses PostgreSQL for reliable local/remote data persistence and HonoJS for the fast server logic.',
        tags: ['React', 'HonoJS', 'PostgreSQL'],
        category: 'web-development',
        metrics: [],
        technologies: ['React', 'TypeScript', 'PostgreSQL', 'HonoJS'],
        github: 'https://github.com/RayanCoder681',
        image: '/images/messenger-preview.jpg',
        featured: true,
        year: 2026,
    },
    {
        id: 'todo-app',
        title: 'Todo App',
        subtitle: 'Task Management with Firebase',
        description: 'A responsive and robust task management application integrating real-time database updates and authentication.',
        longDescription: 'A complete CRUD application featuring persistent cloud data storage and real-time syncing across devices. Implemented robust state management, user authentication flows, and a polished user interface.',
        tags: ['React', 'Firebase', 'TypeScript'],
        category: 'web-development',
        metrics: [],
        technologies: ['React', 'TypeScript', 'TailwindCSS', 'Firebase'],
        github: 'https://github.com/RayanCoder681/TodoReact-APP',
        image: '/images/todo-preview.jpg',
        featured: false,
        year: 2026,
    },
    {
        id: 'ecommerce-vitrine',
        title: 'Dynace — Site E-commerce',
        subtitle: 'Dynamic PHP Storefront',
        description: 'E-commerce showcase site with dynamic product displays.',
        longDescription: 'A robust web app providing a reliable e-commerce storefront. Designed responsive layouts and managed server-side logic and database queries using PHP and SQL.',
        tags: ['PHP', 'JavaScript', 'HTML', 'CSS'],
        category: 'web-development',
        metrics: [],
        technologies: ['PHP', 'JavaScript', 'HTML', 'CSS', 'SQL'],
        github: 'https://github.com/RayanCoder681/Dynace-site-Ecom',
        image: '/images/ecommerce-preview.jpg',
        featured: false,
        year: 2025,
    }
];

export const webSkillCategories: SkillCategory[] = [
    {
        title: 'Frontend Development',
        icon: 'layout',
        skills: [
            { name: 'React', level: 65, category: 'framework' },
            { name: 'TypeScript', level: 55, category: 'language' },
            { name: 'TailwindCSS', level: 70, category: 'tool' },
            { name: 'HTML5 / CSS3', level: 85, category: 'language' },
            { name: 'JavaScript', level: 75, category: 'language' },
        ],
    },
    {
        title: 'Backend & Database',
        icon: 'database',
        skills: [
            { name: 'Node.js', level: 50, category: 'tool' },
            { name: 'HonoJS', level: 60, category: 'framework' },
            { name: 'PostgreSQL', level: 50, category: 'tool' },
            { name: 'API REST', level: 65, category: 'concept' },
            { name: 'PHP', level: 45, category: 'language' },
        ],
    },
    {
        title: 'Soft Skills & Management',
        icon: 'users',
        skills: [
            { name: 'Project Management', level: 80, category: 'concept' },
            { name: 'Teamwork', level: 90, category: 'concept' },
            { name: 'Effective Communication', level: 85, category: 'concept' },
            { name: 'Critical Thinking', level: 85, category: 'concept' },
        ],
    }
];

export const webExperiences: Experience[] = [
    {
        id: 'web-exp1',
        company: 'Projets personnels',
        role: 'Développeur Web Full-Stack',
        period: '2025 — Présent',
        location: 'Yaoundé, Cameroun',
        type: 'research',
        description: "Conception et publication de plusieurs applications web, dont une messagerie offline-first et une vitrine e-commerce dynamique.",
        achievements: [
            "Conception d'un portfolio interactif double parcours (IA / Web) avec Framer Motion et React Context",
            "Développement d'un service de messagerie PWA avec HonoJS et PostgreSQL",
            "Création d'une vitrine e-commerce dynamique en PHP, HTML, CSS et SQL",
        ],
        stack: ['React', 'TypeScript', 'TailwindCSS', 'HonoJS', 'PostgreSQL', 'PHP'],
    }
];

export const webPublications: Publication[] = [];

export const webCertifications: Certification[] = aiCertifications.filter((c) =>
    ['dclic-devweb', 'devweb-intermediaire', 'devfest-yaounde-2026', 'cits-2026', 'anthropic-claude-code-101', 'datacamp-openai-api'].includes(c.id)
);

export const webCommunityActivities: CommunityActivity[] = aiCommunityActivities.filter((c) =>
    ['cits-2026', 'devfest-yaounde-2026', 'nasa-space-apps-2026'].includes(c.id)
);
