import { Link } from 'react-router-dom';
import { SCHOOL_NAME, ADDRESS, PHONE_NUMBER, EMAIL_ADDRESS, NAV_LINKS } from '../lib/constants';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <span className="text-sky-500">{SCHOOL_NAME}</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering students to achieve excellence through holistic education, modern facilities, and dedicated mentorship.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-yellow-400 pl-3">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-yellow-400 transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-sky-500 pl-3">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-sky-500 mt-1 shrink-0" size={18} />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-sky-500 shrink-0" size={18} />
                <a href={`tel:${PHONE_NUMBER}`} className="hover:text-white transition-colors">{PHONE_NUMBER}</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-sky-500 shrink-0" size={18} />
                <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:text-white transition-colors">{EMAIL_ADDRESS}</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-white pl-3">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe to get latest news and updates.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full bg-gray-900 border border-gray-800 rounded px-4 py-3 text-white focus:outline-none focus:border-sky-500 transition-colors"
              />
              <button className="w-full bg-sky-500 hover:bg-yellow-400 text-white hover:text-black font-semibold py-3 rounded transition-all duration-300">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {SCHOOL_NAME}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/disclosure" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/disclosure" className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
