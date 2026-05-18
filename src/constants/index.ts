import {  NavLink  } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/', isActive: true },
  { label: 'Edições Anteriores', href: '/editions' },
  { label: 'Sobre Nós', href: '/about' },
];


const currentYear = new Date().getFullYear();
export const FOOTER_LINKS = {
  sitemap: [
    { label: 'Home', href: '/' },
    { label: 'Edições Anteriores', href: '/editions' },
    { label: 'Sobre Nós', href: '/about' },
  ],
  contact: {
    email: 'berlim@grupomulheresdobrasil.org.br',
    location: 'Berlim, Alemanha',
    contactButtonText: 'Fale Conosco',
  },
  branding: {
    title: 'Elas em Conexão',
    description:
      'Conectando mulheres. Fortalecendo trajetórias.',
  },
  copyright:
    `© ${currentYear} Grupo Mulheres do Brasil - Núcleo Berlim. Todos os direitos reservados.`,
};
