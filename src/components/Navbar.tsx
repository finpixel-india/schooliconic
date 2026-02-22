import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronDown } from 'lucide-react';
import { NAV_LINKS, SCHOOL_NAME } from '../lib/constants';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 py-2 bg-white/5 backdrop-blur-sm border-b border-white/5">
      <div className="px-4 md:px-6 flex justify-between items-center w-full">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-sky-500 p-2 rounded-lg text-white group-hover:bg-yellow-400 transition-colors duration-300">
            <GraduationCap size={28} />
          </div>
          <span className="font-bold text-xl md:text-2xl tracking-tight text-black group-hover:text-sky-600 transition-colors">
            {SCHOOL_NAME}
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.slice(0, 6).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium hover:text-sky-600 transition-colors relative group ${location.pathname === link.path ? 'text-sky-600' : 'text-gray-700'}`}
            >
              {link.name}
              <span className={`absolute bottom-[-4px] left-0 h-0.5 bg-yellow-400 transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          ))}

          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-sky-600 transition-colors">
              More <ChevronDown size={14} />
            </button>
            <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-lg rounded-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right border border-gray-100">
              {NAV_LINKS.slice(6).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-sky-50 hover:text-sky-600 transition-colors border-b border-gray-50 last:border-0"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/contact" className="bg-sky-500 hover:bg-yellow-400 text-white hover:text-black px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            Apply Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-gray-800 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${location.pathname === link.path ? 'bg-sky-50 text-sky-600' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="mt-2 bg-sky-500 text-white py-3 px-4 rounded-lg text-center font-semibold hover:bg-yellow-400 hover:text-black transition-colors">
                Apply for Admission
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
