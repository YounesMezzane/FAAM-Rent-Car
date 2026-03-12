export type Language = 'en' | 'fr';

export interface Car {
  id: string;
  name: string;
  category: 'Economy' | 'SUV' | 'Luxury' | 'Automatic';
  pricePerDay: number;
  transmission: 'Automatic' | 'Manual' | 'Automatique' | 'Manuelle';
  seats: number;
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Essence' | 'Diesel' | 'Électrique';
  image: string;
  description: {
    en: string;
    fr: string;
  };
  engine: string;
}

export interface Translation {
  [key: string]: {
    en: string;
    fr: string;
  };
}
