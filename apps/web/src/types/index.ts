export interface Edition {
  id: string;
  title: string;
  number: number;
  description: string;
  image: string;
  year: number;
  period: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
  isActive?: boolean;
  translate?: 'yes' | 'no';
}

export interface HeroContent {
  edition: string;
  editionNumber: string;
  title: string;
  description: string;
  year: number;
  primaryButtonText: string;
  secondaryButtonText: string;
  coverImage: string;
  url: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}
