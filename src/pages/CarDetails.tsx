import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CARS } from '../constants';
import { Users, Fuel, Gauge, Zap, CheckCircle2, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

const CarDetails: React.FC = () => {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const car = CARS.find(c => c.id === id);

  if (!car) {
    return <div className="pt-40 text-center text-white">Car not found</div>;
  }

  const specs = [
    { icon: <Zap size={20} />, label: t('spec_engine'), value: car.engine },
    { icon: <Gauge size={20} />, label: t('spec_transmission'), value: car.transmission },
    { icon: <Users size={20} />, label: t('spec_seats'), value: `${car.seats} ${t('spec_seats')}` },
    { icon: <Fuel size={20} />, label: t('spec_fuel'), value: car.fuel },
  ];

  return (
    <div className="bg-black text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-neutral-400 hover:text-white transition-colors mb-12 uppercase text-xs font-bold tracking-widest"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Fleet
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-[16/10] rounded-3xl overflow-hidden border border-white/5"
            >
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-white/5 opacity-60 hover:opacity-100 cursor-pointer transition-opacity">
                  <img
                    src={`https://picsum.photos/seed/${car.id}${i}/600/600`}
                    alt={`${car.name} view ${i}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info & Booking */}
          <div className="space-y-12">
            <div>
              <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">
                {t(`category_${car.category.toLowerCase()}`)}
              </span>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-none">
                {car.name}
              </h1>
              <p className="text-neutral-400 text-lg font-light leading-relaxed max-w-xl">
                {car.description[language]}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {specs.map((spec, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="text-amber-500 mt-1">{spec.icon}</div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 mb-1">{spec.label}</p>
                    <p className="text-white font-medium">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-neutral-900 border border-white/5 p-8 rounded-3xl space-y-8">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-neutral-500 mb-1">Total Price</p>
                  <p className="text-4xl font-black text-white">{car.pricePerDay} MAD <span className="text-sm font-normal text-neutral-500 uppercase tracking-tighter">{t('per_day')}</span></p>
                </div>
                <div className="text-right">
                  <p className="text-green-500 flex items-center text-xs font-bold uppercase tracking-widest">
                    <CheckCircle2 size={14} className="mr-1" />
                    Available Now
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => navigate('/booking', { state: { carId: car.id } })}
                  className="w-full py-5 bg-amber-500 text-black font-bold uppercase tracking-widest text-sm rounded-2xl hover:bg-amber-600 transition-all"
                >
                  {t('reserve_now')}
                </button>
                <p className="text-center text-[10px] text-neutral-500 uppercase tracking-widest">
                  No credit card required for reservation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
