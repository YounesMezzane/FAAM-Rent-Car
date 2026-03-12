import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CARS } from '../constants';
import CarCard from '../components/CarCard';
import { motion } from 'motion/react';

const Fleet: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'All';
  const [activeCategory, setActiveCategory] = useState(initialCat);

  const categories = ['All', 'Luxury', 'SUV', 'Economy', 'Automatic'];

  const filteredCars = useMemo(() => {
    if (activeCategory === 'All') return CARS;
    return CARS.filter(car => car.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-black pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mb-4 block">Our Fleet</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-12">
            {t('nav_fleet')}
          </h1>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${
                  activeCategory === cat
                    ? 'bg-amber-500 border-amber-500 text-black'
                    : 'bg-transparent border-white/10 text-white hover:border-white/30'
                }`}
              >
                {t(`category_${cat.toLowerCase()}`)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-20">
            <p className="text-neutral-500 text-xl font-light">No vehicles found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fleet;
