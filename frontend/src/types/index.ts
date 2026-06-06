export interface Project {
  _id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  category: string;
  githubLink?: string;
  liveLink?: string;
  images: string[];
  thumbnail?: string;
  tags: string[];
  featured: boolean;
  status: 'completed' | 'in-progress' | 'planned';
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  _id: string;
  name: string;
  category: 'Programming Languages' | 'Web Development' | 'Backend' | 'Database' | 'AI/ML' | 'Tools' | 'Core Subjects' | 'Other';
  proficiency: number;
  icon?: string;
  color: string;
  order: number;
}

export interface Certification {
  _id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  category: 'Course' | 'Internship' | 'Hackathon' | 'AI' | 'Programming' | 'Achievement' | 'Other';
  description?: string;
  featured: boolean;
  order: number;
}

export interface Message {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  isReplied: boolean;
  createdAt: string;
}

export interface SocialLink {
  _id: string;
  platform: string;
  url: string;
  icon: string;
  order: number;
  isActive: boolean;
}

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  bio?: string;
  location: string;
  title: string;
  resumeUrl?: string;
  cgpa: string;
  college: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}
