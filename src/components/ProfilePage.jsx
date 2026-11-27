import { useState } from 'react';
import {
  Award,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Lock,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  AREAS,
  CAREERS,
  TESTIMONIALS,
  UNIVERSITIES,
} from '../data/recalculaData';

export function ProfilePage({
  initialTab = 'ruta',
  studentProfile,
  onUpdateProfile,
  completedSteps,
  reportGenerated,
  isPremiumDemo,
  onTogglePremiumDemo,
  onNavigate,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [testimonialArea, setTestimonialArea] = useState('all');

  const currentUni = UNIVERSITIES.find((u) => u.id === studentProfile.currentUniId) || UNIVERSITIES[0];
  const currentCareer = CAREERS.find((c) => c.id === studentProfile.currentCareerId) || CAREERS[0];

  const stepsDoneCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPct = Math.round((stepsDoneCount / 4) * 100);

  const initials = studentProfile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const milestones = [
    {
      id: 'm1',
      title: 'Primer paso',
      desc: 'Completaste tu test de reorientación universitaria',
      unlocked: Boolean(completedSteps.test),
    },
    {
      id: 'm2',
      title: 'Mapa abierto',
      desc: 'Exploraste carreras afines con sus mallas reales',
      unlocked: Boolean(completedSteps.carreras),
    },
    {
      id: 'm3',
      title: 'Sin empezar de cero',
      desc: 'Simulaste la convalidación de tus cursos aprobados',
      unlocked: Boolean(completedSteps.simulador),
    },
    {
      id: 'm4',
      title: 'Decisión con datos',
      desc: 'Comparaste costos y fechas en Cambiar vs. Continuar',
      unlocked: Boolean(completedSteps.comparar),
    },
    {
      id: 'm5',
      title: 'Conversación en familia',
      desc: 'Generaste el reporte resumen para tus padres',
      unlocked: Boolean(reportGenerated),
    },
    {
      id: 'm6',
      title: 'Ruta en marcha',
      desc: 'Activa tu plan Premium para asesoría grupal mensual',
      unlocked: Boolean(isPremiumDemo),
    },
  ];

  const unlockedCount = milestones.filter((m) => m.unlocked).length;

  const filteredTestimonials =
    testimonialArea === 'all'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.area === testimonialArea);

  const tabClass = (id) =>
    `px-4 py-2.5 text-sm font-semibold ${
      activeTab === id
        ? 'rounded-t-md border-b-2 border-lime-600 bg-green-50 text-green-900'
        : 'text-neutral-500 hover:text-neutral-900'
    }`;

  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      {/* User Summary Card — exact VocaTest /perfil green-50 header */}
      <div className="rounded-xl border border-green-200 bg-green-50 p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-green-900 text-2xl font-extrabold text-lime-400">
              {initials || 'LZ'}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
                {studentProfile.name}
              </h1>
              <p className="text-sm font-semibold text-green-800">
                {currentCareer.name} · {studentProfile.currentCycle}.º ciclo
              </p>
              <p className="text-xs text-neutral-500">{currentUni.name}</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-green-200 bg-white px-4 py-2 text-xs font-bold text-green-900 sm:self-auto">
            <Compass className="h-4 w-4 text-lime-600" />
            {isPremiumDemo ? 'Plan Premium Demo' : 'Plan Gratis (Freemium)'}
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="uppercase tracking-wide text-neutral-600">
              PROGRESO DE REORIENTACIÓN
            </span>
            <span className="text-neutral-700">
              {stepsDoneCount}/4 pilares · {progressPct}%
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-lime-500"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Underline Tabs matching VocaTest /perfil */}
      <div className="mt-6 flex flex-wrap gap-1 border-b border-neutral-200">
        <button type="button" onClick={() => setActiveTab('ruta')} className={tabClass('ruta')}>
          Mi Ruta y Perfil
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('testimonios')}
          className={tabClass('testimonios')}
        >
          Testimonios ({TESTIMONIALS.length})
        </button>
        <button type="button" onClick={() => setActiveTab('planes')} className={tabClass('planes')}>
          Planes y Panel B2B
        </button>
      </div>

      {/* TAB 1: MI RUTA & PERFIL */}
      {activeTab === 'ruta' && (
        <div className="mt-6 space-y-8">
          {/* Dark Green Status Banner (like VocaTest Level card) */}
          <div className="rounded-xl border border-green-900 bg-green-900 p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
              ESTADO DE TU DECISIÓN
            </p>
            <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-3xl font-extrabold tracking-tight text-white">
                {stepsDoneCount === 4 ? '¡Ruta lista para decidir!' : `Etapa ${Math.max(1, stepsDoneCount)} de 4`}
              </p>
              <p className="text-sm font-bold text-lime-400">
                {unlockedCount} / {milestones.length} hitos logrados
              </p>
            </div>
            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-green-800">
              <div
                className="h-full rounded-full bg-lime-400"
                style={{ width: `${Math.round((unlockedCount / milestones.length) * 100)}%` }}
              />
            </div>
            <p className="mt-3 text-xs text-green-100">
              Completa el test, explora carreras afines, simula tus convalidaciones y genera el reporte para conversar
              con tus padres con tranquilidad.
            </p>
          </div>

          {/* Editable Student Profile */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="text-base font-bold text-neutral-900">Personaliza tu perfil universitario</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Por defecto cargamos el perfil persona del proyecto (Liz, 2.º ciclo de Ingeniería Industrial), pero puedes
              editarlo para probar cualquier caso.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prof-name" className="block text-xs font-semibold text-neutral-700">
                  Nombre
                </label>
                <input
                  id="prof-name"
                  type="text"
                  value={studentProfile.name}
                  onChange={(e) => onUpdateProfile({ name: e.target.value })}
                  className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-cycle" className="block text-xs font-semibold text-neutral-700">
                  Ciclo actual
                </label>
                <select
                  id="prof-cycle"
                  value={studentProfile.currentCycle}
                  onChange={(e) => onUpdateProfile({ currentCycle: Number(e.target.value) })}
                  className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
                >
                  {[1, 2, 3, 4].map((c) => (
                    <option key={c} value={c}>
                      {c}.º ciclo
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="prof-uni" className="block text-xs font-semibold text-neutral-700">
                  Universidad actual
                </label>
                <select
                  id="prof-uni"
                  value={studentProfile.currentUniId}
                  onChange={(e) => onUpdateProfile({ currentUniId: e.target.value })}
                  className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
                >
                  {UNIVERSITIES.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="prof-career" className="block text-xs font-semibold text-neutral-700">
                  Carrera actual
                </label>
                <select
                  id="prof-career"
                  value={studentProfile.currentCareerId}
                  onChange={(e) => onUpdateProfile({ currentCareerId: e.target.value })}
                  className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
                >
                  {CAREERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Milestones Grid (mirroring VocaTest Logros grid) */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-neutral-900">Hitos de tu reorientación</h2>
              <span className="text-xs font-medium text-neutral-500">
                {unlockedCount}/{milestones.length} desbloqueados
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {milestones.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-3 rounded-xl border p-4 ${
                    m.unlocked
                      ? 'border-lime-500 bg-green-50'
                      : 'border-neutral-200 bg-white opacity-65'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      m.unlocked ? 'bg-lime-500 text-white' : 'bg-neutral-100 text-neutral-400'
                    }`}
                  >
                    {m.unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-neutral-900">{m.title}</p>
                    <p className="mt-0.5 text-xs text-neutral-600">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TESTIMONIOS (US-07) */}
      {activeTab === 'testimonios' && (
        <div className="mt-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-neutral-900">
                Testimonios de universitarios que recalcularon
              </h2>
              <p className="mt-0.5 text-xs text-neutral-500">
                Historias reales de cambios de carrera en universidades privadas de Lima (US-07).
              </p>
            </div>
            <select
              value={testimonialArea}
              onChange={(e) => setTestimonialArea(e.target.value)}
              aria-label="Filtrar testimonios por área"
              className="rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 focus:border-lime-600 focus:outline-none"
            >
              <option value="all">Todas las áreas</option>
              {Object.values(AREAS).map((a) => (
                <option key={a.id} value={a.id}>
                  {a.shortLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {filteredTestimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-900 text-xs font-extrabold text-lime-400">
                        {t.initials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-neutral-900">
                          {t.name}, {t.age} años
                        </p>
                        <p className="text-xs text-neutral-500">{t.university}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-[11px] font-semibold text-green-800">
                      {t.transferType}
                    </span>
                  </div>

                  <p className="mt-3 rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-900">
                    {t.fromCareer} → {t.toCareer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">“{t.quote}”</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1 font-semibold text-lime-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t.cyclesSaved}
                  </span>
                  {t.coursesSaved > 0 && (
                    <span className="text-neutral-500">{t.coursesSaved} cursos convalidados</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PLANES FREEMIUM / PREMIUM / B2B (Slide 13 + US-11 preview) */}
      {activeTab === 'planes' && (
        <div className="mt-6 space-y-8">
          <div>
            <h2 className="text-lg font-bold text-neutral-900">Modelo de negocio Recalcula</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Acceso gratuito para explorar, plan Premium accesible financiado por padres y licencias B2B para retención
              universitaria.
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {/* Gratis */}
              <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    Freemium
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-neutral-900">Gratis</h3>
                  <p className="text-xs text-neutral-500">S/ 0 · Para empezar hoy</p>
                  <ul className="mt-4 space-y-2 text-xs text-neutral-700">
                    {[
                      'Test de reorientación básico',
                      'Explorador de carreras afines',
                      'Testimonios de estudiantes',
                      'Simulación de convalidación para 1 carrera',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('test')}
                  className="mt-5 w-full rounded-md border border-green-300 bg-white py-2 text-xs font-semibold text-green-900 hover:bg-green-50"
                >
                  Usar plan gratis
                </button>
              </div>

              {/* Premium */}
              <div className="flex flex-col justify-between rounded-xl border border-lime-500 bg-green-50 p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-800">
                      Recomendado · Padres
                    </p>
                    <Sparkles className="h-4 w-4 text-lime-600" />
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-green-900">S/ 19.90 / mes</h3>
                  <p className="text-xs text-green-800">Promedio de uso: 4 meses durante el traslado</p>
                  <ul className="mt-4 space-y-2 text-xs text-green-900">
                    {[
                      'Simulador de convalidación sin límites',
                      'Comparador "Cambiar vs. Continuar" con costos',
                      'Reporte resumen imprimible para padres',
                      'Sesión grupal mensual con orientador vocacional',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-700" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={onTogglePremiumDemo}
                  className="mt-5 w-full rounded-md bg-lime-500 py-2 text-xs font-semibold text-white hover:bg-lime-600"
                >
                  {isPremiumDemo ? 'Modo Premium Demo activo ✓' : 'Activar Demo Premium (gratis)'}
                </button>
              </div>

              {/* Universidades B2B */}
              <div className="flex flex-col justify-between rounded-xl border border-green-900 bg-green-900 p-5 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-lime-400">
                    Institucional (B2B)
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-white">S/ 18,000 / año</h3>
                  <p className="text-xs text-green-200">Licencia anual por universidad</p>
                  <ul className="mt-4 space-y-2 text-xs text-green-100">
                    {[
                      'Licencia para oficina de Bienestar y Tutoría',
                      'Panel agregado de alerta temprana de dudas',
                      'Fomenta traslados internos vs. deserción total',
                      'Piloto gratuito por un ciclo académico',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#panel-b2b-preview"
                  className="mt-5 block w-full rounded-md border border-green-700 bg-green-800 py-2 text-center text-xs font-semibold text-white hover:bg-green-700"
                >
                  Ver vista previa Panel B2B ↓
                </a>
              </div>
            </div>
          </div>

          {/* Bonus B2B University Wellbeing Preview (US-11 — Aporte adicional para rúbrica) */}
          <div id="panel-b2b-preview" className="rounded-xl border border-neutral-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-green-800" />
                <h3 className="text-base font-bold text-neutral-900">
                  Vista previa: Panel de Bienestar Universitario (B2B · US-11)
                </h3>
              </div>
              <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                Datos agregados y anónimos · Ciclo 2026-2
              </span>
            </div>
            <p className="mt-1 text-xs text-neutral-500">
              Aporte futuro del roadmap: permite a las universidades detectar ciclos críticos y retener alumnos mediante
              traslados internos en lugar de perderlos por deserción.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                <p className="text-xs font-medium text-green-800">Estudiantes evaluados</p>
                <p className="mt-1 text-2xl font-extrabold text-green-900">412</p>
                <p className="mt-0.5 text-[11px] text-neutral-500">1.º a 4.º ciclo activos</p>
              </div>
              <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                <p className="text-xs font-medium text-green-800">Riesgo vocacional detectado</p>
                <p className="mt-1 text-2xl font-extrabold text-green-900">24%</p>
                <p className="mt-0.5 text-[11px] text-neutral-500">Concentrado en 2.º ciclo</p>
              </div>
              <div className="rounded-lg border border-lime-500 bg-green-50 p-4">
                <p className="text-xs font-medium text-green-800">Retenidos por traslado interno</p>
                <p className="mt-1 text-2xl font-extrabold text-lime-700">68%</p>
                <p className="mt-0.5 text-[11px] text-neutral-500">
                  <Users className="mr-1 inline h-3 w-3" />
                  Permanecieron en la universidad
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
