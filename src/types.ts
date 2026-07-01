export interface Project {
  id: string;
  name: string;
  category: string;
  year: string;
  description: string;
  mockupType: 'cafe' | 'realestate' | 'gym' | 'dental' | 'dairy' | 'salon' | 'ecommerce';
  themeColor: string;
  tagline: string;
  client: string;
  services: string[];
  features: string[];
}

export interface ParticleConfig {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  speed: number;
}
