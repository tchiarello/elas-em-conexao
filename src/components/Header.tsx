import Navigation from './Navigation';
import logo from '../assets/logo-bg-transparent.svg';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm px-8 py-4">
      <nav className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            style={{ maxWidth: '250px', height: 'auto' }}
          />
        </div>
        <Navigation />
      </nav>
    </header>
  );
}
