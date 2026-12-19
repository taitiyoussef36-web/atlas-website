import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#services', label: 'Nos services' },
  { href: '#produits', label: 'Nos produits' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onJoin }: { onJoin: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-neutral-950/95 shadow-lg shadow-black/40 backdrop-blur' : 'bg-neutral-950/60 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Navigation principale">
        <a href="#accueil" className="flex items-center gap-2.5" aria-label="Atlas Fit Studio — retour à l'accueil">
          <Logo className="h-9 w-9" />
          <span className="text-sm font-bold tracking-[0.2em] text-white uppercase">
            Atlas <span className="text-red-600">Fit</span> Studio
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-neutral-300 transition-colors hover:text-red-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onJoin}
          className="hidden rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30 lg:inline-block"
        >
          Rejoignez-nous
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-neutral-800 bg-neutral-950/98 lg:hidden">
          <ul className="space-y-1 px-4 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 font-medium text-neutral-200 transition-colors hover:bg-white/10 hover:text-red-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onJoin();
                }}
                className="block w-full rounded-lg bg-red-600 px-3 py-3 text-center font-bold text-white transition-colors hover:bg-red-700"
              >
                Rejoignez-nous
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
