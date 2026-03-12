import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="text-3xl font-bold tracking-tighter">
            FAAM<span className="text-amber-500">RENT</span>
          </Link>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
            {t('about_text')}
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-neutral-400 hover:text-amber-500 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-neutral-400 hover:text-amber-500 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-neutral-400 hover:text-amber-500 transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-amber-500">Quick Links</h4>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li><Link to="/" className="hover:text-white transition-colors">{t('nav_home')}</Link></li>
            <li><Link to="/fleet" className="hover:text-white transition-colors">{t('nav_fleet')}</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">{t('nav_about')}</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">{t('nav_contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-amber-500">Categories</h4>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li><Link to="/fleet?cat=Luxury" className="hover:text-white transition-colors">{t('category_luxury')}</Link></li>
            <li><Link to="/fleet?cat=SUV" className="hover:text-white transition-colors">{t('category_suv')}</Link></li>
            <li><Link to="/fleet?cat=Economy" className="hover:text-white transition-colors">{t('category_economy')}</Link></li>
            <li><Link to="/fleet?cat=Automatic" className="hover:text-white transition-colors">{t('category_automatic')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-amber-500">Contact Us</h4>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li className="flex items-center space-x-3">
              <Phone size={16} className="text-amber-500" />
              <span>+212 600 000 000</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={16} className="text-amber-500" />
              <span>contact@faamrent.com</span>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin size={16} className="text-amber-500 mt-1" />
              <span>Marrakech, Morocco</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 tracking-widest uppercase">
        <p>© 2026 FAAM RENT CAR. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
