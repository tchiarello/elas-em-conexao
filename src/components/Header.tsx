import { NAV_LINKS } from '../constants';
import logo from '../assets/logo-transparent.png';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-8 py-4">
        <div className="flex items-center">
          <img src={logo} alt='Logo' style={{ maxWidth: '3ou vai s00px', height: 'auto' }} />

        </div>

        <div className="flex gap-6 items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-base font-medium transition-colors ${
                link.isActive
                  ? 'text-pink-600 border-b-2 border-pink-600 pb-0.5'
                  : 'text-gray-600 hover:text-blue-900'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
