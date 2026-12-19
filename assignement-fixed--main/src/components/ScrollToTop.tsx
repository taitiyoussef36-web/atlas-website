import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Retour en haut de page"
      className="fixed right-5 bottom-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-red-600 text-white shadow-lg shadow-black/40 transition-colors hover:bg-red-700"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
