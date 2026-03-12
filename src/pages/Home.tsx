import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CARS } from '../constants';
import SearchForm from '../components/SearchForm';
import CarCard from '../components/CarCard';
import { motion } from 'motion/react';
import { Shield, Clock, Award, Star } from 'lucide-react';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const featuredCars = CARS.slice(0, 3);

  const stats = [
    { icon: <Shield size={32} />, title: { en: 'Secure Booking', fr: 'Réservation Sécurisée' }, desc: { en: 'Safe and reliable payments', fr: 'Paiements sûrs et fiables' } },
    { icon: <Clock size={32} />, title: { en: '24/7 Support', fr: 'Support 24/7' }, desc: { en: 'We are here to help anytime', fr: 'Nous sommes là pour vous aider' } },
    { icon: <Award size={32} />, title: { en: 'Premium Fleet', fr: 'Flotte Premium' }, desc: { en: 'Only the best vehicles', fr: 'Seulement les meilleurs véhicules' } },
  ];

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-500 font-bold uppercase tracking-[0.4em] text-xs mb-6 block"
          >
            Luxury Car Rental Morocco
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none"
          >
            {t('hero_title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-neutral-300 mb-12 max-w-2xl mx-auto font-light"
          >
            {t('hero_subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/fleet"
              className="px-10 py-4 bg-amber-500 text-black font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-amber-600 transition-all w-full md:w-auto"
            >
              {t('btn_book')}
            </Link>
            <Link
              to="/fleet"
              className="px-10 py-4 bg-white/10 backdrop-blur-md text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-white/20 transition-all border border-white/10 w-full md:w-auto"
            >
              {t('btn_view_fleet')}
            </Link>
          </motion.div>
        </div>

        {/* Search Form Overlay */}
        <div className="absolute bottom-12 left-0 right-0 px-6 z-20 hidden lg:block">
          <SearchForm />
        </div>
      </section>

      {/* Featured Fleet */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mb-4 block">Our Collection</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">{t('featured_title')}</h2>
          </div>
          <Link to="/fleet" className="text-amber-500 font-bold uppercase tracking-widest text-xs hover:underline decoration-2 underline-offset-8">
            {t('btn_view_fleet')} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-neutral-950 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mb-4 block">Excellence</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">{t('why_choose_us')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center space-y-6 p-10 bg-neutral-900 rounded-3xl border border-white/5 hover:border-amber-500/20 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-500/10 text-amber-500 rounded-2xl mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-2xl font-bold tracking-tight">{language === 'en' ? stat.title.en : stat.title.fr}</h3>
                <p className="text-neutral-400 font-light leading-relaxed">
                  {language === 'en' ? stat.desc.en : stat.desc.fr}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">{t('insta_title')}</h2>
            <a href="#" className="text-neutral-400 hover:text-white transition-colors">@faamrentcar</a>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-1">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="aspect-square overflow-hidden group relative">
              <img
                src={`https://picsum.photos/seed/car${i}/800/800`}
                alt="Instagram"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Star className="text-white fill-white" size={24} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
