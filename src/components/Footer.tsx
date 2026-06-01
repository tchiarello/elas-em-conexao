import InstagramIcon from '@mui/icons-material/Instagram';
import { FOOTER_LINKS } from '../constants';
import logo from '../assets/logo-vertical-bg-transparent.svg';
// import logo from '../assets/logo-bg-transparent.svg';

export default function Footer() {
  return (
    <footer className="bg-gray-50 pt-8 pb-8">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="flex flex-col gap-6">
            <div>
              <img src={logo} alt="Logo" className="w-[150px] h-auto mb-4" />
              <p className="text-gray-700 text-sm leading-relaxed max-w-[200px]">
                {FOOTER_LINKS.branding.description}
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/grupomulheresdobrasilberlim/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700">
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-6">
              CONTATO
            </h4>
            <div className="flex flex-col gap-3 mb-8">
              <a
                href={`mailto:${FOOTER_LINKS.contact.email}`}
                className="text-gray-700 text-sm hover:text-pink-600">
                {FOOTER_LINKS.contact.email}
              </a>
              <p className="text-gray-700 text-sm">
                {FOOTER_LINKS.contact.location}
              </p>
            </div>
            <button className="bg-pink-600 text-white px-12 py-3 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-pink-700 transition-colors">
              {FOOTER_LINKS.contact.contactButtonText}
            </button>
          </div>
        </div>
        <div className="border-t border-gray-300 pt-6">
          <p className="text-center text-gray-700 text-sm">
            {FOOTER_LINKS.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
