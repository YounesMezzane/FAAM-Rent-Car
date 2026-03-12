import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { Award, Users, Shield, MapPin } from 'lucide-react';

const About: React.FC = () => {
  const { t, language } = useLanguage();

  const values = [
    { icon: <Award size={32} />, title: { en: 'Quality', fr: 'Qualité' }, desc: { en: 'We maintain our fleet to the highest standards.', fr: 'Nous entretenons notre flotte selon les normes les plus élevées.' } },
    { icon: <Users size={32} />, title: { en: 'Service', fr: 'Service' }, desc: { en: 'Customer satisfaction is our top priority.', fr: 'La satisfaction du client est notre priorité absolue.' } },
    { icon: <Shield size={32} />, title: { en: 'Trust', fr: 'Confiance' }, desc: { en: 'Transparent pricing and reliable vehicles.', fr: 'Prix transparents et véhicules fiables.' } },
    { icon: <MapPin size={32} />, title: { en: 'Presence', fr: 'Présence' }, desc: { en: 'Available across all major cities in Morocco.', fr: 'Disponible dans toutes les grandes villes du Maroc.' } },
  ];

  return (
    <div className="bg-black text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">
              FAAM RENT CAR
            </h1>
            <p className="text-xl text-neutral-400 font-light leading-relaxed mb-8">
              {t('about_text')}
            </p>
            <p className="text-neutral-500 leading-relaxed">
              Founded in Marrakech, FAAM Rent Car has grown to become a leading name in premium vehicle rentals. We believe that every journey should be an experience, which is why we offer a meticulously curated fleet of luxury and economy vehicles to suit every need.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-3xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000"
              alt="Luxury Car"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay"></div>
          </motion.div>
        </section>

        <section className="mb-32">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, idx) => (
              <div key={idx} className="p-10 bg-neutral-900 border border-white/5 rounded-3xl space-y-6 hover:border-amber-500/30 transition-colors">
                <div className="text-amber-500">{v.icon}</div>
                <h3 className="text-xl font-bold tracking-tight">{language === 'en' ? v.title.en : v.title.fr}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{language === 'en' ? v.desc.en : v.desc.fr}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
