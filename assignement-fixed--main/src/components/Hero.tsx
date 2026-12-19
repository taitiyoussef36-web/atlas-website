import { ArrowRight } from 'lucide-react';
import { highlights } from '../data/content';

const heroImage =
  'https://images.pexels.com/photos/30191517/pexels-photo-30191517.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920';

export default function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-screen items-center overflow-hidden">
      <img
        src={heroImage}
        alt="Athlète s'entraînant intensément avec des kettlebells dans une salle de sport sombre"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-24 pb-16 sm:px-6">
        <p className="mb-4 inline-block rounded border border-red-600 px-3 py-1 text-xs font-bold tracking-[0.25em] text-red-600 uppercase">
          Atlas Fit Studio · Marrakech
        </p>
        <h1 className="max-w-3xl text-4xl leading-[1.1] font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
          Dépassez vos limites.
          <span className="block text-red-600">Forgez votre force.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
          Bienvenue chez Atlas Fit Studio, votre espace fitness à Marrakech. Découvrez un environnement
          motivant, des équipements modernes et un accompagnement adapté à vos objectifs.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#services"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-7 py-3.5 font-bold text-white transition-all hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30"
          >
            Découvrir nos services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg border-2 border-white px-7 py-3.5 font-bold text-white transition-colors hover:bg-white hover:text-neutral-950"
          >
            Nous contacter
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-black/60 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          {highlights.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 py-4 sm:justify-center sm:py-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-red-600/15 text-red-600">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-white">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
