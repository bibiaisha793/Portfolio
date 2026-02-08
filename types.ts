
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  imageUrl: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'Programming' | 'Web' | 'Backend' | 'Database' | 'Core CS';
}

export interface NavItem {
  label: string;
  href: string;
}
