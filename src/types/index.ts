export interface Project {
  id: string;
  title: string;
  description: {
    en: string;
    hi: string;
  };
  status: 'completed' | 'in-progress' | 'planned';
  tools: string[];
  image: string;
  github?: string;
  demo?: string;
}

export interface TimelineItem {
  year: string;
  title: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: {
    en: string;
    hi: string;
  };
  message: {
    en: string;
    hi: string;
  };
  avatar: string;
}

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'hi';