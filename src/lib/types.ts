export interface Profile {
  id: string;
  full_name: string;
  title: string;
  bio: string;
  long_bio: string | null;
  avatar_url: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  social_links: Record<string, string>;
  stats: { label: string; value: string }[];
  available_for_work: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string | null;
  tags: string[];
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
  sort_order: number;
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
  icon: string;
  sort_order: number;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  type: 'work' | 'education';
  start_date: string;
  end_date: string | null;
  description: string | null;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  avatar_url: string | null;
  rating: number;
  sort_order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_url: string | null;
  tags: string[];
  published: boolean;
  published_at: string | null;
  reading_minutes: number;
  sort_order: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  category: string;
  sort_order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}
