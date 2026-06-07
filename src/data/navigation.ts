import type { NavItem } from '@/lib/types';

export const MAIN_NAV: NavItem[] = [
  { label: 'Explore My Birth Flower', href: '/en/generator' },
  { label: 'Flower Library', href: '/en/flowers' },
  { label: 'Inspiration & Stories', href: '/en/stories', comingSoon: true },
  { label: 'Gift Inspiration', href: '/en/gifts', comingSoon: true },
];

export const FOOTER_LINKS = {
  explore: [
    { label: 'Flower Generator', href: '/en/generator' },
    { label: 'Flower Library', href: '/en/flowers' },
    { label: 'January Birth Flower', href: '/en/flowers/january' },
    { label: 'February Birth Flower', href: '/en/flowers/february' },
    { label: 'March Birth Flower', href: '/en/flowers/march' },
  ],
  company: [
    { label: 'About', href: '/en/about' },
    { label: 'Privacy Policy', href: '/en/privacy' },
    { label: 'Terms of Service', href: '/en/terms' },
  ],
};
