import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav_home'), path: '/' },
    { name: t('nav_fleet'), path: '/fleet' },
    { name: t('nav_about'), path: '/about' },
    { name: t('nav_contact'), path: '/contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-black/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
          FAAM<span className="text-amber-500">RENT</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium uppercase tracking-widest transition-colors hover:text-amber-500',
                location.pathname === link.path ? 'text-amber-500' : 'text-white/80'
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="flex items-center space-x-2 border-l border-white/20 pl-6">
            <button
              onClick={() => setLanguage('en')}
              className={cn(
                'text-xs font-bold transition-colors',
                language === 'en' ? 'text-amber-500' : 'text-white/50 hover:text-white'
              )}
            >
              EN
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => setLanguage('fr')}
              className={cn(
                'text-xs font-bold transition-colors',
                language === 'fr' ? 'text-amber-500' : 'text-white/50 hover:text-white'
              )}
            >
              FR
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[72px] bg-black z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-light uppercase tracking-[0.2em] text-white hover:text-amber-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 pt-8 border-t border-white/10 w-1/2 justify-center">
              <button
                onClick={() => { setLanguage('en'); setIsOpen(false); }}
                className={cn('text-lg font-bold', language === 'en' ? 'text-amber-500' : 'text-white/50')}
              >
                ENGLISH
              </button>
              <button
                onClick={() => { setLanguage('fr'); setIsOpen(false); }}
                className={cn('text-lg font-bold', language === 'fr' ? 'text-amber-500' : 'text-white/50')}
              >
                FRANÇAIS
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
