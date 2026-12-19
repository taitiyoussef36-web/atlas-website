import { ArrowRight } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { services } from '../data/content';

export default function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-neutral-900 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          kicker="Nos services"
          title="Nos services"
          description="Tout ce dont vous avez besoin pour atteindre vos objectifs."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 transition-all duration-300 hover:-translate-y-1 hover:border-red-600/60 hover:shadow-xl hover:shadow-red-600/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-lg bg-red-600 text-white shadow-lg shadow-black/40">
                  <service.icon className="h-5 w-5" />
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <span className="mt-2 mb-3 block h-0.5 w-10 bg-red-600 transition-all duration-300 group-hover:w-20" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-neutral-400">{service.text}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-red-600 transition-colors hover:text-red-500"
                >
                  Commencer maintenant
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
