import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CARS } from '../constants';
import { Calendar, MapPin, User, Mail, Phone, CreditCard, Truck } from 'lucide-react';

const Booking: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const initialCarId = location.state?.carId || CARS[0].id;
  
  const [formData, setFormData] = useState({
    carId: initialCarId,
    pickupLocation: '',
    pickupDate: '',
    returnDate: '',
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'delivery'
  });

  const selectedCar = CARS.find(c => c.id === formData.carId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Reservation submitted! We will contact you shortly.');
  };

  return (
    <div className="bg-black text-white pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-16">{t('btn_book')}</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-2 space-y-12">
            <section className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tight border-b border-white/10 pb-4">1. Rental Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('search_pickup')}</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={18} />
                    <input
                      type="text"
                      required
                      className="w-full bg-neutral-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-amber-500/50 transition-colors"
                      placeholder="Marrakech Airport..."
                      value={formData.pickupLocation}
                      onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Select Vehicle</label>
                  <select
                    className="w-full bg-neutral-900 border border-white/5 rounded-xl py-4 px-4 outline-none focus:border-amber-500/50 transition-colors appearance-none"
                    value={formData.carId}
                    onChange={(e) => setFormData({ ...formData, carId: e.target.value })}
                  >
                    {CARS.map(car => (
                      <option key={car.id} value={car.id}>{car.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('search_pickup_date')}</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-neutral-900 border border-white/5 rounded-xl py-4 px-4 outline-none focus:border-amber-500/50 transition-colors [color-scheme:dark]"
                    value={formData.pickupDate}
                    onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('search_return_date')}</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-neutral-900 border border-white/5 rounded-xl py-4 px-4 outline-none focus:border-amber-500/50 transition-colors [color-scheme:dark]"
                    value={formData.returnDate}
                    onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                  />
                </div>
              </div>
            </section>

            <section className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tight border-b border-white/10 pb-4">2. Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('contact_form_name')}</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={18} />
                    <input
                      type="text"
                      required
                      className="w-full bg-neutral-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-amber-500/50 transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('contact_form_email')}</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={18} />
                    <input
                      type="email"
                      required
                      className="w-full bg-neutral-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-amber-500/50 transition-colors"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={18} />
                    <input
                      type="tel"
                      required
                      className="w-full bg-neutral-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-amber-500/50 transition-colors"
                      placeholder="+212..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tight border-b border-white/10 pb-4">3. Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'delivery' })}
                  className={`flex items-center p-6 rounded-2xl border transition-all ${
                    formData.paymentMethod === 'delivery' ? 'bg-amber-500/10 border-amber-500' : 'bg-neutral-900 border-white/5'
                  }`}
                >
                  <Truck className="text-amber-500 mr-4" size={24} />
                  <div className="text-left">
                    <p className="font-bold">{t('payment_delivery')}</p>
                    <p className="text-xs text-neutral-500">Pay when you receive the car</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'online' })}
                  className={`flex items-center p-6 rounded-2xl border transition-all ${
                    formData.paymentMethod === 'online' ? 'bg-amber-500/10 border-amber-500' : 'bg-neutral-900 border-white/5'
                  }`}
                >
                  <CreditCard className="text-amber-500 mr-4" size={24} />
                  <div className="text-left">
                    <p className="font-bold">{t('payment_online')}</p>
                    <p className="text-xs text-neutral-500">Secure online payment</p>
                  </div>
                </button>
              </div>
            </section>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-1">
            <div className="bg-neutral-900 border border-white/5 p-8 rounded-3xl sticky top-32 space-y-8">
              <h3 className="text-xl font-bold tracking-tight">Booking Summary</h3>
              
              {selectedCar && (
                <div className="flex items-center space-x-4 pb-6 border-b border-white/5">
                  <img src={selectedCar.image} alt={selectedCar.name} className="w-20 h-20 object-cover rounded-xl" />
                  <div>
                    <p className="font-bold">{selectedCar.name}</p>
                    <p className="text-xs text-amber-500 font-bold uppercase tracking-widest">{selectedCar.pricePerDay} MAD / day</p>
                  </div>
                </div>
              )}

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Rental Duration</span>
                  <span className="text-white">-- days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Base Price</span>
                  <span className="text-white">-- MAD</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-white/5">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-lg font-bold text-amber-500">-- MAD</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-amber-500 text-black font-bold uppercase tracking-widest text-sm rounded-2xl hover:bg-amber-600 transition-all"
              >
                Confirm Reservation
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;
