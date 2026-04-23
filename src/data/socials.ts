import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaLinkedinIn,
  FaGithub,
} from 'react-icons/fa';

export interface SocialLink {
  name: string;
  icon: React.ElementType;
  url: string;
  color: string;
  hoverColor: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Facebook',
    icon: FaFacebook,
    url: 'https://facebook.com/codedev',
    color: 'text-blue-500',
    hoverColor: 'hover:bg-blue-500',
  },
  {
    name: 'Instagram',
    icon: FaInstagram,
    url: 'https://instagram.com/codedev',
    color: 'text-pink-500',
    hoverColor: 'hover:bg-pink-500',
  },
  {
    name: 'TikTok',
    icon: FaTiktok,
    url: 'https://tiktok.com/@codedev',
    color: 'text-white',
    hoverColor: 'hover:bg-gray-800',
  },
  {
    name: 'WhatsApp',
    icon: FaWhatsapp,
    url: 'https://wa.me/1234567890',
    color: 'text-green-500',
    hoverColor: 'hover:bg-green-500',
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedinIn,
    url: 'https://linkedin.com/company/codedev',
    color: 'text-blue-400',
    hoverColor: 'hover:bg-blue-600',
  },
  {
    name: 'GitHub',
    icon: FaGithub,
    url: 'https://github.com/codedev',
    color: 'text-gray-300',
    hoverColor: 'hover:bg-gray-700',
  },
];
