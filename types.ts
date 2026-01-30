
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

export interface Industry {
  id: string;
  name: string;
  challenges: string;
  solutions: string;
  value: string;
  icon: string;
  image: string;
}

export interface Capability {
  label: string;
  value: string;
  description: string;
}
