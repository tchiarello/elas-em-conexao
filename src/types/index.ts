export interface Edition {
  id: string;
  number: number;
  title: string;
  description: string;
  image: string;
  slug: string;
}

export interface NavLink {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface HeroContent {
  edition: string;
  editionNumber: string;
  title: string;
  description: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  coverImage: string;
}
