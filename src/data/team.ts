import type { SocialLink, TeamMember } from '../types/team';

export const primaryNavigation = [
  { label: 'Home', href: '#top', isCurrent: true },
  { label: 'Services', href: '#about' }, 
  { label: 'About', href: '#about' },
  { label: 'Contacts', href: '#contacts' },
] as const;

const defaultMemberSocials: readonly SocialLink[] = [
  { label: 'Twitter', network: 'twitter', href: 'https://twitter.com/' },
  { label: 'Facebook', network: 'facebook', href: 'https://www.facebook.com/' },
  { label: 'Instagram', network: 'instagram', href: 'https://www.instagram.com/' },
];

export const teamMembers: readonly TeamMember[] = [
  {
    id: 'john-handson',
    name: 'John Handson',
    role: 'Lead designer',
    image: '/images/person-4.jpg',
    socials: defaultMemberSocials,
  },
  {
    id: 'alex-cutter',
    name: 'Alex Cutter',
    role: 'Developer',
    image: '/images/person-3.jpg',
    socials: defaultMemberSocials,
  },
  {
    id: 'elena-simpson',
    name: 'Elena Simpson',
    role: 'Artist',
    image: '/images/person-2.jpg',
    socials: defaultMemberSocials,
  },
  {
    id: 'lily-allen',
    name: 'Lily Allen',
    role: 'Graphic Designer',
    image: '/images/person-1.jpg',
    socials: defaultMemberSocials,
  },
];

export const socialLinks: readonly SocialLink[] = [
  { label: 'Twitter', network: 'twitter', href: 'https://twitter.com/' },
  { label: 'Facebook', network: 'facebook', href: 'https://www.facebook.com/' },
  { label: 'Instagram', network: 'instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', network: 'linkedin', href: 'https://www.linkedin.com/' },
  { label: 'Telegram', network: 'telegram', href: 'https://telegram.org/' },
];