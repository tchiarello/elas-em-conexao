import { NavLink } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/', isActive: true, translate: 'no' },
  { label: 'Edições Anteriores', href: '/previous-editions', translate: 'yes' },
  { label: 'Sobre Nós', href: '/about-us', translate: 'yes' },
];

export const email = 'revistaelasemconexao@gmail.com';

const currentYear = new Date().getFullYear();
export const FOOTER_LINKS = {
  contact: {
    email,
    location: 'Berlim, Alemanha',
    contactButtonText: 'Fale Conosco',
  },
  branding: {
    title: 'Elas em Conexão',
    description: 'Conectando mulheres. Fortalecendo trajetórias.',
  },
  copyright: `© ${currentYear} Grupo Mulheres do Brasil - Núcleo Berlim. Todos os direitos reservados.`,
};
