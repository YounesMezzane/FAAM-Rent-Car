import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Car } from '../types';
import { Users, Fuel, Gauge, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const { t, language } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-500"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-amber-500 border border-amber-500/20">
          {t(`category_${car.category.toLowerCase()}`)}
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-white tracking-tight">{car.name}</h3>
          <div className="text-right">
            <span className="text-amber-500 font-bold text-lg">{car.pricePerDay} MAD</span>
            <span className="text-neutral-500 text-xs block uppercase tracking-tighter">{t('per_day')}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/5">
          <div className="flex flex-col items-center space-y-1">
            <Users size={14} className="text-neutral-500" />
            <span className="text-[10px] text-neutral-400 uppercase font-medium">{car.seats} {t('spec_seats')}</span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <Gauge size={14} className="text-neutral-500" />
            <span className="text-[10px] text-neutral-400 uppercase font-medium">{car.transmission}</span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <Fuel size={14} className="text-neutral-500" />
            <span className="text-[10px] text-neutral-400 uppercase font-medium">{car.fuel}</span>
          </div>
        </div>

        <Link
          to={`/car/${car.id}`}
          className="flex items-center justify-center w-full py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-amber-500 transition-colors group/btn"
        >
          {t('book_now')}
          <ArrowRight size={14} className="ml-2 transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default CarCard;
