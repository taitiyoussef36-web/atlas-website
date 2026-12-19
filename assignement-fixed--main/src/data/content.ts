import { Dumbbell, Flame, UserCheck, Zap, CalendarCheck, HeartPulse, MapPin, Phone, Mail, ChevronRight, Menu, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Icon = LucideIcon;

export const icons = { Dumbbell, Flame, UserCheck, Zap, CalendarCheck, HeartPulse, MapPin, Phone, Mail, ChevronRight, Menu, X };

export interface Highlight { icon: Icon; label: string; }

export const highlights: Highlight[] = [
  { icon: Dumbbell, label: 'Équipements modernes' },
  { icon: UserCheck, label: 'Coaching personnalisé' },
  { icon: HeartPulse, label: 'Bien-être et performance' },
];

export interface Value { icon: Icon; title: string; text: string; }

export const values: Value[] = [
  { icon: Flame, title: 'Motivation', text: 'Dépassez vos limites et progressez chaque jour.' },
  { icon: CalendarCheck, title: 'Discipline', text: 'Construisez des habitudes solides et durables.' },
  { icon: HeartPulse, title: 'Bien-être', text: 'Prenez soin de votre corps et de votre esprit.' },
];

export interface Service { icon: Icon; title: string; text: string; image: string; alt: string; }

export const services: Service[] = [
  {
    icon: Dumbbell,
    title: 'Musculation',
    text: 'Développez votre force et votre masse musculaire grâce à nos équipements modernes et à un espace adapté à tous les niveaux.',
    image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Barre de musculation dans une salle de sport au éclairage tamisé',
  },
  {
    icon: Flame,
    title: 'Fitness',
    text: 'Améliorez votre endurance, votre condition physique et votre énergie grâce à des entraînements dynamiques et motivants.',
    image: 'https://images.pexels.com/photos/136404/pexels-photo-136404.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Sportive effectuant un exercice de pressing des jambes sur machine',
  },
  {
    icon: UserCheck,
    title: 'Coaching sportif',
    text: 'Bénéficiez d\'un accompagnement personnalisé et de conseils adaptés pour progresser efficacement et atteindre vos objectifs.',
    image: 'https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Coach sportif guidant un adhérent lors d\'un entraînement en salle',
  },
];

export interface Product { name: string; price: number; text: string; image: string; alt: string; }

export const products: Product[] = [
  {
    name: 'Gourde sportive',
    price: 80,
    text: 'Restez hydraté pendant vos séances d\'entraînement.',
    image: 'https://images.pexels.com/photos/6699075/pexels-photo-6699075.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Sportif tenant une gourde d\'eau pendant une pause d\'entraînement',
  },
  {
    name: 'Sac de sport',
    price: 180,
    text: 'Transportez facilement vos affaires et équipements de sport.',
    image: 'https://images.pexels.com/photos/4162589/pexels-photo-4162589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Sac de sport porté dans un vestiaire avant la séance',
  },
  {
    name: 'T-shirt de sport',
    price: 120,
    text: 'Un vêtement confortable pour vos entraînements quotidiens.',
    image: 'https://images.pexels.com/photos/10350348/pexels-photo-10350348.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Athlète portant un t-shirt de sport dans un studio sombre',
  },
  {
    name: 'Corde à sauter',
    price: 60,
    text: 'Améliorez votre endurance et votre coordination.',
    image: 'https://images.pexels.com/photos/8032761/pexels-photo-8032761.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Corde à sauter posée sur un tapis de sport',
  },
];

export const contactInfo = {
  address: 'Marrakech, Maroc',
  phone: '+212 6 00 00 00 00',
  email: 'contact@atlasfitstudio.ma',
};
