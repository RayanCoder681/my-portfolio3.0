export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: 'deep-learning' | 'nlp' | 'computer-vision' | 'mlops' | 'data-science' | 'reinforcement-learning' | 'machine-learning' | 'web-development';
  metrics: { label: string; value: string }[];
  technologies: string[];
  github?: string;
  demo?: string;
  paper?: string;
  image: string;
  featured: boolean;
  year: number;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'framework' | 'language' | 'tool' | 'cloud' | 'concept';
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: 'full-time' | 'contract' | 'internship' | 'research';
  description: string;
  achievements: string[];
  stack: string[];
  logo?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: 'journal' | 'conference' | 'preprint' | 'workshop' | 'article';
  abstract: string;
  content?: string;
  doi?: string;
  arxiv?: string;
  citations?: number;
  tags: string[];
}

export interface SourceLink {
  label: string;
  url: string;
}

export interface Certification {
  id: string;
  title: string;
  category?: 'formation' | 'participation' | 'competition' | 'certification';
  issuer: string;
  platform?: string;
  module?: string;
  duration?: string;
  instructors?: string[];
  issueDate: string; // ISO 'YYYY-MM' ou 'YYYY-MM-DD'
  expiryDate?: string;
  description: string;
  skills: string[];
  credentialId?: string;
  credentialUrl?: string;
  sources?: SourceLink[];
  /** Vignette affichée sur la carte : badge, logo ou screenshot. */
  thumbnail?: string;
  /** Document officiel ouvert dans la modale. */
  document?: {
    type: 'pdf' | 'image';
    url: string;
  };
  featured?: boolean;
}

export interface CommunityActivity {
  id: string;
  title: string;
  organization: string;
  role: string;
  type: 'event' | 'competition' | 'hackathon' | 'volunteering' | 'club' | 'conference';
  period: string;
  certificateDate?: string;
  location: string;
  description: string;
  highlights: string[];
  image: string;
  gallery?: string[];
  link?: string;
  sources?: SourceLink[];
  featured?: boolean;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
  description?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
