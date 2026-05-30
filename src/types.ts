export interface Skill {
  name: string;
  category: string;
  percentage: number; // For premium visual meters
  iconName: string; // Dynamic icon rendering
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  imageSrc: string;
  projectUrl?: string; // Showcase link or concept preview
  githubUrl?: string;
  stats?: { label: string; value: string }[];
  isFeatured?: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  avatarUrl: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
  label: string;
}
