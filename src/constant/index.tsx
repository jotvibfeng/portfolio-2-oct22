import {
  Briefcase,
  FileText,
  Globe,
  Home,
  Layers,
  Mail,
  MessageCircle,
  Palette,
  Rocket,
  Settings,
  Smartphone,
  User,
  type LucideIcon,
} from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import type { IconType } from 'react-icons';

type ExperienceType = {
  title: string;
  institution: string;
  startDate: string;
  endDate: string;
  description: string;
};

type LinksType = {
  label: string;
  link: string;
  icon: LucideIcon;
};

type SocialLinksType = Omit<LinksType, 'icon'> & {
  icon: IconType;
};

export const education: ExperienceType[] = [
  {
    title: 'High Professional Degree Frontend Development',
    institution: 'Noroff School of Technology and Digital Media',
    startDate: '2012-10-20',
    endDate: '2022-10-20',
    description:
      'Studied Frontend Development at Noroff. Learned to be prepared for real-world projects. We focused on practical skills and hands-on experience. Learning code languages HTML, CSS, JavaScript, React, and other modern frontend technologies. Also dampened in UX/UI design and backend development.',
  },
];

export const navLinks: LinksType[] = [
  { label: 'Home', link: '#hero', icon: Home },
  {
    label: 'Projects',
    link: '#projects',
    icon: Briefcase,
  },
  { label: 'About', link: '#about', icon: User },
  {
    label: 'Services',
    link: '#services',
    icon: Settings,
  },
  { label: 'Resume', link: '#resume', icon: FileText },
  {
    label: 'Reviews',
    link: '#testimonials',
    icon: MessageCircle,
  },
  { label: 'Contact', link: '#contact', icon: Mail },
];

const socialLinks: SocialLinksType[] = [
  {
    icon: FaFacebookF,
    label: 'Facebook',
    link: '/#',
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    link: '/#',
  },
  {
    icon: FaXTwitter,
    label: 'Twitter',
    link: '/#',
  },
  {
    icon: FaYoutube,
    label: 'Youtube',
    link: '/#',
  },
];
