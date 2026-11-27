export type SocialNetwork = 'facebook' | 'instagram' | 'linkedin' | 'telegram' | 'twitter';

export interface SocialLink {
  label: string;
  network: SocialNetwork;
  href: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  socials: readonly SocialLink[];
}