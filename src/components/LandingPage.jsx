import { ArrowRight, Compass, CheckCircle2 } from 'lucide-react';
import { RecalculaWordmark, InfoCircleIcon, PillarIllustration } from './BrandArt';
import { TESTIMONIALS } from '../data/recalculaData';

export function LandingPage({ onNavigate, onOpenTestimonials }) {
  const pillars = [
    {
      id: 'test',
      title: 'Reorientarte',
      description:
        'Test vocacional diseñado para universitarios: identifica si tu duda es por la carrera o por adaptación al ciclo.',
      variant: 'test',
      route: 'test',
    },
    {
      id: 'explore',
      title: 'Explorar afines',
      description:
        'Descubre carreras relacionadas a la tuya con mallas reales, salida laboral y pensiones en 5 universidades de Lima.',
      variant: 'explore',
      route: 'carreras',
    },
    {
      id: 'simulator',
      title: 'Simular convalidación',
      description:
        'Marca los cursos que ya aprobaste y estima cuántos se convalidan y cuántos ciclos ahorras sin empezar de cero.',
      variant: 'simulator',
      route: 'simulador',
    },
    {
      id: 'compare',
      title: 'Comparar costos',
      description:
        'Evalúa "Cambiar vs. Continuar" con pensiones, ciclos extra, fecha de egreso y un reporte claro para tus padres.',
      variant: 'compare',
      route: 'comparar',
    },
  ];

  return (
    <div>
      {/* Hero section modeled closely on VocaTest's hero */}
      <section
        className="relative border-b border-neutral-200 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(226, 236, 220, 0.84), rgba(244, 248, 241, 0.92)), url('./hero-bg.jpg')`,
        }}
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:py-28">
          <RecalculaWordmark className="h-16 sm:h-24" />
          <p className="mt-4 max-w-2xl text-xl font-normal text-neutral-700 sm:text-2xl">
            Recalcula tu ruta universitaria sin empezar de cero
          </p>
          <p className="mt-3 max-w-xl text-sm text-neutral-600">
            Para universitarios de 1.º a 4.º ciclo en Lima que dudan de su carrera. Como un GPS: no te regresa al punto
            de partida, te muestra el mejor camino desde donde ya estás.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('test')}
              className="rounded-md bg-lime-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-lime-600"
            >
              Iniciar Test!
            </button>
            <button
              type="button"
              onClick={() => onNavigate('simulador')}
              className="rounded-md border border-green-300 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 hover:bg-green-50"
            >
              Simular convalidación
            </button>
          </div>
        </div>
      </section>

      {/* Main Value Props section — mirrors VocaTest "En vocatest tu puedes..." */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="text-lg font-bold text-neutral-900">En Recalcula tú puedes...</h2>
          <p className="text-xs text-neutral-500">
            4 pilares del MVP · Acceso gratis para empezar
          </p>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onNavigate(pillar.route)}
              className="group flex flex-col text-left focus:outline-none"
            >
              <div className="flex items-center gap-2.5">
                <InfoCircleIcon />
                <h3 className="text-base font-bold text-neutral-900 group-hover:underline">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-2 min-h-[60px] text-sm leading-relaxed text-neutral-500">
                {pillar.description}
              </p>
              <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-neutral-200 bg-green-50 group-hover:border-lime-500">
                <PillarIllustration variant={pillar.variant} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Real context banner (sourced from Recalcula_Trabajo02 PDF) */}
      <section className="border-y border-neutral-200 bg-green-50/70">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-green-800">
                ¿Por qué existe Recalcula?
              </p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-neutral-900">
                Dudar en los primeros ciclos es más común de lo que parece
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 sm:self-auto">
              <Compass className="h-3.5 w-3.5" />
              Datos reales del Perú (2026)
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-green-200 bg-white p-5">
              <p className="text-3xl font-extrabold tracking-tight text-green-900">19.2%</p>
              <p className="mt-1.5 text-sm text-neutral-600">
                tasa de interrupción de estudios en universidades privadas del Perú (más del cuádruple que en públicas).
              </p>
            </div>
            <div className="rounded-xl border border-green-200 bg-white p-5">
              <p className="text-3xl font-extrabold tracking-tight text-lime-600">20 – 30%</p>
              <p className="mt-1.5 text-sm text-neutral-600">
                de universitarios peruanos abandona o cambia de carrera durante su primer año por falta de orientación.
              </p>
            </div>
            <div className="rounded-xl border border-green-200 bg-white p-5">
              <p className="text-3xl font-extrabold tracking-tight text-green-900">5 universidades</p>
              <p className="mt-1.5 text-sm text-neutral-600">
                privadas de Lima integradas en el MVP (ULima, UPC, USIL, UPN y UTP) para simular convalidaciones reales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Peer Testimonials preview (US-07) */}
      <section className="mx-auto max-w-5xl px-4 pt-14">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Comunidad de pares
            </p>
            <h2 className="mt-1 text-xl font-bold text-neutral-900">
              Estudiantes que ya recalcularon su ruta
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenTestimonials}
            className="inline-flex items-center gap-1 text-sm font-semibold text-green-800 hover:text-lime-600"
          >
            Ver todas las historias
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <div key={t.id} className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-900 text-xs font-extrabold text-lime-400">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-neutral-900">
                      {t.name}, {t.age}
                    </p>
                    <p className="text-xs text-neutral-500">{t.university}</p>
                  </div>
                </div>
                <p className="mt-3 rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-900">
                  {t.fromCareer} → {t.toCareer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">“{t.quote}”</p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-lime-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{t.cyclesSaved}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
