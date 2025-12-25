
export interface Product {
  id: string;
  name: string;
  category: 'Active' | 'Passive' | 'System';
  description: string;
  image: string;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  location: string;
  year: string;
  status: 'Completed' | 'Ongoing';
  image: string;
  scope: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  image: string;
  bio: string;
  level: number; // 0 for CEO, 1 for Head, 2 for Manager
}
