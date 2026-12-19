import { Target, Flame, CalendarCheck, HeartPulse } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionTitle from './SectionTitle';

const aboutImage =
  'https://images.pexels.com/photos/13219986/pexels-photo-13219986.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200';

const values: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Flame, title: 'Motivation', text: 'Dépassez vos limites et progressez chaque jour.' },
  { icon: CalendarCheck, title: 'Discipline', text: 'Construisez des habitudes solides et durables.' },
  { icon: HeartPulse, title: 'Bien-être', text: 'Prenez soin de votre corps et de votre esprit.' },
];

export default function About() {
  return (
    <section id="a-propos" className="scroll-mt-16 bg-neutral-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img
              src={aboutImage}
              alt="Sportive soulevant une barre de musculation dans une salle sombre"
              className="w-full rounded-2xl border border-neutral-800 object-cover shadow-2xl shadow-black/50"
              loading="lazy"
            />
            <div className="absolute -right-3 -bottom-6 hidden rounded-xl bg-red-600 px-6 py-4 shadow-lg shadow-red-600/30 sm:block">
              <p className="text-2xl font-extrabold text-white">100%</p>
              <p className="text-xs font-medium tracking-wide text-white/90 uppercase">Dédié à vos objectifs</p>
            </div>
          </div>

          <div>
            <SectionTitle
              kicker="À propos"
              title="Bienvenue chez Atlas Fit Studio"
              description="Atlas Fit Studio est un espace dédié au sport, à la santé et au bien-être à Marrakech. Notre objectif est de vous accompagner dans votre transformation physique et personnelle, quel que soit votre niveau."
            />

            <div className="mt-8 flex items-start gap-4 rounded-xl border border-neutral-800 bg-neutral-900 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-red-600/15 text-red-600">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">Notre mission</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                  Vous aider à atteindre vos objectifs grâce à un environnement motivant, un accompagnement
                  de qualité et une approche adaptée à chacun.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {values.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 transition-colors hover:border-red-600/60"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-red-600/15 text-red-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="mt-3 font-bold text-white">{title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
