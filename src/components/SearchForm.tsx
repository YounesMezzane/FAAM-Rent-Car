import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Calendar, MapPin, Search } from 'lucide-react';

const SearchForm: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    location: '',
    pickupDate: '',
    returnDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/fleet');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-black/40 backdrop-blur-xl border border-white/10 p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-5xl mx-auto shadow-2xl"
    >
      <div className="flex-1 flex items-center px-6 py-3 md:py-0 border-b md:border-b-0 md:border-r border-white/10">
        <MapPin size={20} className="text-amber-500 mr-4 shrink-0" />
        <div className="flex flex-col w-full">
          <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 mb-1">{t('search_pickup')}</label>
          <input
            type="text"
            placeholder="Marrakech Airport, Casablanca..."
            className="bg-transparent text-white text-sm outline-none placeholder:text-neutral-600 w-full"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
        </div>
      </div>

      <div className="flex-1 flex items-center px-6 py-3 md:py-0 border-b md:border-b-0 md:border-r border-white/10">
        <Calendar size={20} className="text-amber-500 mr-4 shrink-0" />
        <div className="flex flex-col w-full">
          <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 mb-1">{t('search_pickup_date')}</label>
          <input
            type="date"
            className="bg-transparent text-white text-sm outline-none [color-scheme:dark] w-full"
            value={formData.pickupDate}
            onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
          />
        </div>
      </div>

      <div className="flex-1 flex items-center px-6 py-3 md:py-0">
        <Calendar size={20} className="text-amber-500 mr-4 shrink-0" />
        <div className="flex flex-col w-full">
          <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 mb-1">{t('search_return_date')}</label>
          <input
            type="date"
            className="bg-transparent text-white text-sm outline-none [color-scheme:dark] w-full"
            value={formData.returnDate}
            onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
          />
        </div>
      </div>

      <button
        type="submit"
        className="bg-amber-500 hover:bg-amber-600 text-black font-bold uppercase tracking-widest text-xs px-10 py-4 md:py-5 rounded-xl md:rounded-full transition-all flex items-center justify-center gap-2"
      >
        <Search size={18} />
        {t('search_btn')}
      </button>
    </form>
  );
};

export default SearchForm;
