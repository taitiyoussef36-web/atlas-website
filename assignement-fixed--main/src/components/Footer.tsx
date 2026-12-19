import { MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';
import { contactInfo } from '../data/content';

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#services', label: 'Nos services' },
  { href: '#produits', label: 'Nos produits' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#accueil" className="flex items-center gap-2.5" aria-label="Atlas Fit Studio — retour à l'accueil">
              <Logo className="h-10 w-10" />
              <span className="text-base font-bold tracking-[0.2em] text-white uppercase">
                Atlas <span className="text-red-600">Fit</span> Studio
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
              Votre espace fitness à Marrakech : musculation, fitness et coaching sportif dans un environnement
              motivant, avec un accompagnement adapté à vos objectifs.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.25em] text-red-600 uppercase">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-neutral-400 transition-colors hover:text-red-600">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.25em] text-red-600 uppercase">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-red-600" />
                {contactInfo.address}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-red-600" />
                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-red-600">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-red-600" />
                <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-red-600">
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-6 text-center">
          <p className="text-xs text-neutral-500">© 2026 Atlas Fit Studio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
