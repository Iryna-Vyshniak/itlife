import type { SocialLink, TeamMember } from '../types/team';

export const primaryNavigation = [
  { label: 'Home', href: '#top',  isCurrent: true },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contacts', href: '#contacts' },
] as const;

export const teamMembers: readonly TeamMember[] = [
  { id: 'john-hanson', name: 'John Hanson', role: 'Lead designer', image: '/images/person-4.jpg' },
  { id: 'alex-cutter', name: 'Alex Cutter', role: 'Developer', image: '/images/person-3.png' },
  { id: 'elena-simpson', name: 'Elena Simpson', role: 'Artist', image: '/images/person-2.png' },
  { id: 'lily-allen', name: 'Lily Allen', role: 'Graphic designer', image: '/images/person-1.png' },
];

export const socialLinks: readonly SocialLink[] = [
  { label: 'Twitter', network: 'twitter', href: 'https://twitter.com/' },
  { label: 'Facebook', network: 'facebook', href: 'https://www.facebook.com/' },
  { label: 'Instagram', network: 'instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', network: 'linkedin', href: 'https://www.linkedin.com/' },
  { label: 'Telegram', network: 'telegram', href: 'https://telegram.org/' },
];
