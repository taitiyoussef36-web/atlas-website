import { ShoppingBag } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { products } from '../data/content';

export default function Products() {
  return (
    <section id="produits" className="scroll-mt-16 bg-neutral-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          kicker="Nos produits"
          title="Nos produits"
          description="Découvrez notre sélection d'accessoires pour accompagner vos entraînements."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition-all duration-300 hover:-translate-y-1 hover:border-red-600/60 hover:shadow-xl hover:shadow-red-600/10"
            >
              <div className="aspect-square overflow-hidden bg-neutral-900">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-white">{product.name}</h3>
                  <span className="shrink-0 rounded-md bg-red-600 px-2.5 py-1 text-sm font-extrabold text-white">
                    {product.price} DH
                  </span>
                </div>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-neutral-400">{product.text}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border-2 border-red-600 px-4 py-2.5 text-sm font-bold text-red-600 transition-all hover:bg-red-600 hover:text-white"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Nous contacter
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-neutral-500">
          Produits disponibles à l'accueil du club. Contactez-nous pour plus d'informations.
        </p>
      </div>
    </section>
  );
}
