import { Car, Translation } from './types';

export const CARS: Car[] = [
  {
    id: '1',
    name: 'Range Rover Sport',
    category: 'Luxury',
    pricePerDay: 2500,
    transmission: 'Automatic',
    seats: 5,
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=1000',
    engine: '3.0L V6',
    description: {
      en: 'Experience the pinnacle of luxury and performance with the Range Rover Sport. Perfect for both city driving and off-road adventures.',
      fr: 'Découvrez le summum du luxe et de la performance avec le Range Rover Sport. Parfait pour la conduite en ville et les aventures tout-terrain.'
    }
  },
  {
    id: '2',
    name: 'Mercedes-Benz G-Class',
    category: 'Luxury',
    pricePerDay: 3500,
    transmission: 'Automatic',
    seats: 5,
    fuel: 'Petrol',
    image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=1000',
    engine: '4.0L V8 Biturbo',
    description: {
      en: 'The legendary G-Wagon combines iconic design with unparalleled luxury and power.',
      fr: 'Le légendaire G-Wagon allie un design iconique à un luxe et une puissance inégalés.'
    }
  },
  {
    id: '3',
    name: 'Porsche 911 Carrera',
    category: 'Luxury',
    pricePerDay: 4000,
    transmission: 'Automatic',
    seats: 2,
    fuel: 'Petrol',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000',
    engine: '3.0L Flat-6',
    description: {
      en: 'The quintessential sports car. Precision engineering meets timeless design.',
      fr: 'La voiture de sport par excellence. L\'ingénierie de précision rencontre un design intemporel.'
    }
  },
  {
    id: '4',
    name: 'Toyota Prado',
    category: 'SUV',
    pricePerDay: 1200,
    transmission: 'Automatic',
    seats: 7,
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000',
    engine: '2.8L Turbo Diesel',
    description: {
      en: 'Reliable, spacious, and capable. The Toyota Prado is the ideal choice for family trips across Morocco.',
      fr: 'Fiable, spacieux et performant. Le Toyota Prado est le choix idéal pour les voyages en famille à travers le Maroc.'
    }
  },
  {
    id: '5',
    name: 'Dacia Duster',
    category: 'SUV',
    pricePerDay: 450,
    transmission: 'Manual',
    seats: 5,
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000',
    engine: '1.5L dCi',
    description: {
      en: 'Robust and economical. The Dacia Duster is perfect for exploring Morocco on a budget.',
      fr: 'Robuste et économique. Le Dacia Duster est parfait pour explorer le Maroc avec un petit budget.'
    }
  },
  {
    id: '6',
    name: 'Volkswagen Golf 8',
    category: 'Automatic',
    pricePerDay: 700,
    transmission: 'Automatic',
    seats: 5,
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1000',
    engine: '2.0L TDI',
    description: {
      en: 'The modern classic. Comfortable, efficient, and packed with technology.',
      fr: 'Le classique moderne. Confortable, efficace et doté de technologies.'
    }
  },
  {
    id: '7',
    name: 'Renault Clio 5',
    category: 'Economy',
    pricePerDay: 350,
    transmission: 'Manual',
    seats: 5,
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1603811464303-99933061262d?auto=format&fit=crop&q=80&w=1000',
    engine: '1.5L Blue dCi',
    description: {
      en: 'The perfect city car. Stylish, compact, and very fuel-efficient for your urban trips.',
      fr: 'La citadine parfaite. Élégante, compacte et très économe en carburant pour vos trajets urbains.'
    }
  },
  {
    id: '8',
    name: 'Dacia Logan',
    category: 'Economy',
    pricePerDay: 300,
    transmission: 'Manual',
    seats: 5,
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000', // Placeholder
    engine: '1.5L dCi',
    description: {
      en: 'The most popular rental car in Morocco. Reliable, spacious trunk, and unbeatable value.',
      fr: 'La voiture de location la plus populaire au Maroc. Fiable, grand coffre et un rapport qualité-prix imbattable.'
    }
  },
  {
    id: '9',
    name: 'Dacia Sandero Stepway',
    category: 'Economy',
    pricePerDay: 350,
    transmission: 'Manual',
    seats: 5,
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000', // Placeholder
    engine: '1.5L dCi',
    description: {
      en: 'Modern look with a higher ground clearance. Ideal for both city and rural roads.',
      fr: 'Look moderne avec une garde au sol plus élevée. Idéal pour la ville et les routes rurales.'
    }
  }
];

export const TRANSLATIONS: Translation = {
  nav_home: { en: 'Home', fr: 'Accueil' },
  nav_fleet: { en: 'Fleet', fr: 'Flotte' },
  nav_about: { en: 'About', fr: 'À Propos' },
  nav_contact: { en: 'Contact', fr: 'Contact' },
  hero_title: { en: 'Drive Your Journey in Style', fr: 'Conduisez avec Style' },
  hero_subtitle: { en: 'Premium car rental service for those who demand the best.', fr: 'Service de location de voitures premium pour ceux qui exigent le meilleur.' },
  btn_book: { en: 'Book a Car', fr: 'Réserver' },
  btn_view_fleet: { en: 'View Fleet', fr: 'Voir la Flotte' },
  search_pickup: { en: 'Pick-up Location', fr: 'Lieu de départ' },
  search_pickup_date: { en: 'Pick-up Date', fr: 'Date de départ' },
  search_return_date: { en: 'Return Date', fr: 'Date de retour' },
  search_btn: { en: 'Search', fr: 'Rechercher' },
  featured_title: { en: 'Featured Vehicles', fr: 'Véhicules en Vedette' },
  why_choose_us: { en: 'Why Choose Us', fr: 'Pourquoi nous choisir' },
  reviews_title: { en: 'Customer Reviews', fr: 'Avis Clients' },
  insta_title: { en: 'Instagram Gallery', fr: 'Galerie Instagram' },
  category_all: { en: 'All', fr: 'Tout' },
  category_economy: { en: 'Economy', fr: 'Économique' },
  category_suv: { en: 'SUV', fr: 'SUV' },
  category_luxury: { en: 'Luxury', fr: 'Luxe' },
  category_automatic: { en: 'Automatic', fr: 'Automatique' },
  per_day: { en: '/ day', fr: '/ jour' },
  book_now: { en: 'Book Now', fr: 'Réserver' },
  spec_engine: { en: 'Engine', fr: 'Moteur' },
  spec_transmission: { en: 'Transmission', fr: 'Transmission' },
  spec_seats: { en: 'Seats', fr: 'Sièges' },
  spec_fuel: { en: 'Fuel', fr: 'Carburant' },
  reserve_now: { en: 'Reserve Now', fr: 'Réserver Maintenant' },
  about_text: { 
    en: 'FAAM Rent Car provides reliable and comfortable vehicles for travelers and residents looking for the best driving experience.',
    fr: 'FAAM Rent Car propose des véhicules fiables et confortables pour les voyageurs et les résidents à la recherche de la meilleure expérience de conduite.'
  },
  contact_whatsapp: { en: 'Book via WhatsApp', fr: 'Réserver via WhatsApp' },
  contact_form_name: { en: 'Name', fr: 'Nom' },
  contact_form_email: { en: 'Email', fr: 'Email' },
  contact_form_message: { en: 'Message', fr: 'Message' },
  contact_form_send: { en: 'Send Message', fr: 'Envoyer' },
  payment_delivery: { en: 'Pay on Delivery', fr: 'Payer à la livraison' },
  payment_online: { en: 'Online Payment', fr: 'Paiement en ligne' },
};
