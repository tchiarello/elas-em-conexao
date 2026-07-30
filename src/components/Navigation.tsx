import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isLinkActive = (href: string) => {
    return location.pathname === href;
  };

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-6 items-center">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            translate={link.translate}
            className={`text-base font-medium transition-colors ${
              isLinkActive(link.href)
                ? 'text-pink-600 border-b-2 border-pink-600 pb-0.5'
                : 'text-gray-600 hover:text-blue-600'
            }`}>
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mobile Hamburger Menu Button */}
      <button
        className="md:hidden flex flex-col gap-1.5 cursor-pointer"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu">
        <span
          className={`block w-6 h-0.5 bg-gray-600 transition-all ${
            isMenuOpen ? 'rotate-45 translate-y-2' : ''
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-gray-600 transition-all ${
            isMenuOpen ? 'opacity-0' : ''
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-gray-600 transition-all ${
            isMenuOpen ? '-rotate-45 -translate-y-2' : ''
          }`}
        />
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute h-screen top-full left-0 right-0 pb-4 border-t border-gray-200 bg-white backdrop-blur-sm">
          <div className="flex flex-col gap-4 pt-4 px-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-base font-medium transition-colors ${
                  isLinkActive(link.href)
                    ? 'text-pink-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
                onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
