import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  const contactInfo = [
    { icon: <Phone size={24} />, label: 'Phone', value: '+212 600 000 000' },
    { icon: <Mail size={24} />, label: 'Email', value: 'contact@faamrent.com' },
    { icon: <MapPin size={24} />, label: 'Location', value: 'Marrakech, Morocco' },
  ];

  return (
    <div className="bg-black text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">Get in Touch</span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">
            {t('nav_contact')}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="p-8 bg-neutral-900 border border-white/5 rounded-3xl space-y-4">
                  <div className="text-amber-500">{info.icon}</div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 mb-1">{info.label}</p>
                    <p className="text-lg font-bold">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-green-500/10 border border-green-500/20 rounded-3xl flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-green-500 p-3 rounded-2xl text-white">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl">WhatsApp Booking</h3>
                  <p className="text-neutral-400 text-sm">Instant response 24/7</p>
                </div>
              </div>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-green-500 text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-green-600 transition-colors"
              >
                {t('contact_whatsapp')}
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video rounded-3xl overflow-hidden border border-white/5 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108704.3094297123!2d-8.077894!3d31.634602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee405db12083%3A0x1635758445d7810f!2sMarrakesh!5e0!3m2!1sen!2sma!4v1710260000000!5m2!1sen!2sma"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <form className="bg-neutral-900 border border-white/5 p-10 rounded-3xl space-y-8 h-fit">
            <h2 className="text-3xl font-bold tracking-tight">Send us a Message</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('contact_form_name')}</label>
                <input
                  type="text"
                  required
                  className="w-full bg-black border border-white/10 rounded-xl py-4 px-4 outline-none focus:border-amber-500/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('contact_form_email')}</label>
                <input
                  type="email"
                  required
                  className="w-full bg-black border border-white/10 rounded-xl py-4 px-4 outline-none focus:border-amber-500/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">{t('contact_form_message')}</label>
                <textarea
                  rows={5}
                  required
                  className="w-full bg-black border border-white/10 rounded-xl py-4 px-4 outline-none focus:border-amber-500/50 transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-5 bg-amber-500 text-black font-bold uppercase tracking-widest text-sm rounded-2xl hover:bg-amber-600 transition-all flex items-center justify-center space-x-2"
              >
                <Send size={18} />
                <span>{t('contact_form_send')}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
