import { Phone, MapPin } from 'lucide-react';
import { GYM_INFO, PHONE_NUMBER, WHATSAPP_URL } from '../utils/constants';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Tagline */}
          <div>
            <h3 className="text-2xl font-bold mb-3 text-blue-400">FITFOX STUDIO</h3>
            <p className="text-slate-400 leading-relaxed">
              Transform your body, build your strength. Premium fitness studio in Kurnool with expert trainers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#transformations" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Transformations
                </a>
              </li>
              <li>
                <a href="#plans" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Plans
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#trainers" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Trainers
                </a>
              </li>
              <li>
                <a href="#timings" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Timings
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Contact</h4>
            <div className="space-y-3">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Phone size={18} />
                <span>{PHONE_NUMBER}</span>
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin size={18} className="flex-shrink-0 mt-1" />
                <span>{GYM_INFO.address}</span>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
              >
                Chat on WhatsApp →
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} {GYM_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
