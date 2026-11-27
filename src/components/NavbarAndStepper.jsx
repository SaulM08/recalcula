import { Check, User } from 'lucide-react';
import { RecalculaMonogram, SparkleIcon } from './BrandArt';

export function Navbar({ route, onNavigate, isPremiumDemo }) {
  const navBtnClass = (active) =>
    `rounded-md px-3 py-1.5 text-sm font-medium ${
      active
        ? 'bg-green-100 text-green-900'
        : 'bg-neutral-100 text-neutral-700 hover:bg-green-100 hover:text-green-900'
    }`;

  return (
    <header className="no-print sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="Ir al inicio de Recalcula"
          className="flex items-center gap-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700/40"
        >
          <RecalculaMonogram className="h-11 w-11" />
          <span className="hidden text-lg font-extrabold tracking-tight sm:inline">
            <span className="text-lime-600">Recal</span>
            <span className="text-green-900">cula</span>
          </span>
        </button>

        <nav className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2" aria-label="Navegación principal">
          <button
            type="button"
            onClick={() => onNavigate('test')}
            className={navBtnClass(route === 'test' || route === 'resultados')}
          >
            Test
          </button>
          <button
            type="button"
            onClick={() => onNavigate('carreras')}
            className={navBtnClass(route === 'carreras')}
          >
            Carreras
          </button>
          <button
            type="button"
            onClick={() => onNavigate('simulador')}
            className={navBtnClass(route === 'simulador')}
          >
            Simulador
          </button>
          <button
            type="button"
            onClick={() => onNavigate('comparar')}
            className={`inline-flex items-center gap-1.5 rounded-full border py-1.5 pl-2.5 pr-3 text-sm font-medium ${
              route === 'comparar'
                ? 'border-green-700 bg-green-50 text-green-900'
                : 'border-green-700/40 bg-white text-green-800 hover:border-green-700 hover:bg-green-50'
            }`}
          >
            <SparkleIcon className="h-4 w-4 text-lime-600" />
            <span>Comparar</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('perfil')}
            aria-label="Mi perfil, testimonios y plan"
            title={isPremiumDemo ? 'Perfil · Modo Premium Demo activo' : 'Mi perfil y reportes'}
            className={`ml-0.5 flex h-9 w-9 items-center justify-center rounded-full ${
              route === 'perfil'
                ? 'bg-green-900 text-lime-400'
                : 'bg-green-100 text-green-900 hover:bg-green-200'
            }`}
          >
            <User className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </nav>
      </div>
    </header>
  );
}

export function ProgressStepper({ route, completedSteps, onNavigate }) {
  if (route === 'home') return null;

  const steps = [
    { id: 'test', num: 1, label: 'Test de reorientación', target: completedSteps.test ? 'resultados' : 'test' },
    { id: 'carreras', num: 2, label: 'Carreras afines', target: 'carreras' },
    { id: 'simulador', num: 3, label: 'Convalidación', target: 'simulador' },
    { id: 'comparar', num: 4, label: 'Cambiar vs. continuar', target: 'comparar' },
  ];

  const isActive = (stepId) => {
    if (stepId === 'test') return route === 'test' || route === 'resultados';
    return route === stepId;
  };

  return (
    <div className="no-print border-b border-neutral-100 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:gap-x-6">
        {steps.map((step, idx) => {
          const done = Boolean(completedSteps[step.id]);
          const active = isActive(step.id);

          return (
            <div key={step.id} className="flex items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => onNavigate(step.target)}
                className="group flex items-center gap-2 text-left text-xs sm:text-sm"
              >
                {done ? (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-600 text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                ) : (
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                      active
                        ? 'border-lime-600 bg-green-50 text-green-900'
                        : 'border-neutral-300 text-neutral-400 group-hover:border-green-700/40 group-hover:text-neutral-700'
                    }`}
                  >
                    {step.num}
                  </span>
                )}
                <span
                  className={
                    done || active
                      ? 'font-semibold text-neutral-900'
                      : 'font-medium text-neutral-400 group-hover:text-neutral-700'
                  }
                >
                  {step.label}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <span className="hidden h-px w-6 bg-neutral-300 md:block lg:w-10" aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Footer({ onNavigate }) {
  return (
    <footer className="no-print mt-16 border-t border-green-100 bg-green-50 py-8 text-center text-xs text-green-700">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
        <p>Recalcula · Reorientación vocacional universitaria · Lima, Perú</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('perfil')}
            className="underline-offset-2 hover:underline"
          >
            Testimonios
          </button>
          <button
            type="button"
            onClick={() => onNavigate('perfil')}
            className="underline-offset-2 hover:underline"
          >
            Planes Freemium &amp; B2B
          </button>
          <span className="text-green-800/70">Prototipo MVP · Resultados referenciales</span>
        </div>
      </div>
    </footer>
  );
}
