// Project Showcase Types
export interface ProjectShowcaseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  projectUrl: string;
  featured?: boolean;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

// Sanity Project Document
export interface SanityProject {
  _id: string;
  _type: 'project';
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: {
    current: string;
  };
  description: string;
  content?: string;
  image: {
    asset: {
      _id: string;
      url: string;
    };
    alt?: string;
  };
  technologies: string[];
  projectUrl: string;
  featured: boolean;
  order: number;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
}

// Database Configuration
export interface DatabaseConfig {
  id: string;
  name: string;
  type: 'postgresql' | 'mongodb' | 'dynamodb' | 'redis';
  icon: string;
  features: string[];
  description: string;
  link?: string;
}

// Showcase Project Props
export interface ProjectShowcaseProps {
  projects: ProjectShowcaseItem[];
  loading?: boolean;
  error?: string;
}

// Database Section Props
export interface DatabaseSectionProps {
  databases?: DatabaseConfig[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// User Profile (if needed for authentication)
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  role?: string;
  createdAt: string;
}
