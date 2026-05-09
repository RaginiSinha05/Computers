export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  icon: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  address: string;
  phones: string[];
  email: string;
  instagram: string;
  tagline: string;
  authorized: string;
}
