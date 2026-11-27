import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, MapPin, Briefcase } from 'lucide-react';
import {
  AREAS,
  CAREERS,
  simulateConvalidation,
  UNIVERSITIES,
} from '../data/recalculaData';

export function ExploreCareersPage({
  studentProfile,
  approvedCourseIds,
  onSelectCareerToSimulate,
}) {
  const [selectedArea, setSelectedArea] = useState('all');
  const [selectedUni, setSelectedUni] = useState('all');
  const [maxBudget, setMaxBudget] = useState('all');
  const [expandedCareerId, setExpandedCareerId] = useState(null);

  const filteredCareers = CAREERS.filter((c) => c.id !== studentProfile.currentCareerId)
    .filter((c) => (selectedArea === 'all' ? true : c.area === selectedArea))
    .filter((c) => (selectedUni === 'all' ? true : c.universities.includes(selectedUni)))
    .filter((c) => {
      if (maxBudget === 'all') return true;
      const limit = Number(maxBudget);
      return c.universities.some((uId) => {
        const u = UNIVERSITIES.find((item) => item.id === uId);
        return u && u.monthlyPension <= limit;
      });
    })
    .map((career) => {
      const targetUniId =
        selectedUni !== 'all'
          ? selectedUni
          : career.universities.includes(studentProfile.currentUniId)
            ? studentProfile.currentUniId
            : career.universities[0];

      const sim = simulateConvalidation({
        currentUniId: studentProfile.currentUniId,
        currentCareerId: studentProfile.currentCareerId,
        currentCycle: studentProfile.currentCycle,
        approvedCourseIds,
        targetUniId,
        targetCareerId: career.id,
      });

      const matchingUnis = career.universities
        .map((id) => UNIVERSITIES.find((u) => u.id === id))
        .filter(Boolean);

      return { ...career, sim, matchingUnis, targetUniId };
    })
    .sort((a, b) => b.sim.rescuePercentage - a.sim.rescuePercentage);

  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
        PASO 2 · CARRERAS AFINES
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
        Explora carreras afines a tu avance
      </h1>
      <p className="mt-2 text-sm text-neutral-500">
        Filtra por área de interés, universidad privada en Lima y presupuesto mensual referencial. Todas muestran su
        malla inicial y tu porcentaje estimado de convalidación.
      </p>

      {/* Filter Bar — exact VocaTest green-50 / border-green-200 3-select bar */}
      <div className="mt-6 grid gap-4 rounded-xl border border-green-200 bg-green-50 p-5 sm:grid-cols-3">
        <div>
          <label htmlFor="filter-area" className="block text-xs font-semibold text-neutral-700">
            Área de interés
          </label>
          <select
            id="filter-area"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
          >
            <option value="all">Todas las áreas</option>
            {Object.values(AREAS).map((area) => (
              <option key={area.id} value={area.id}>
                {area.shortLabel}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-uni" className="block text-xs font-semibold text-neutral-700">
            Universidad en Lima (MVP)
          </label>
          <select
            id="filter-uni"
            value={selectedUni}
            onChange={(e) => setSelectedUni(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
          >
            <option value="all">Las 5 universidades privadas</option>
            {UNIVERSITIES.map((u) => (
              <option key={u.id} value={u.id}>
                {u.shortName} · S/ {u.monthlyPension.toLocaleString('es-PE')}/mes
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-budget" className="block text-xs font-semibold text-neutral-700">
            Pensión mensual referencial
          </label>
          <select
            id="filter-budget"
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
          >
            <option value="all">Sin límite de pensión</option>
            <option value="1000">Hasta S/ 1,000 / mes</option>
            <option value="1950">Hasta S/ 1,950 / mes</option>
            <option value="2500">Hasta S/ 2,500 / mes</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-neutral-700">
        {filteredCareers.length}{' '}
        {filteredCareers.length === 1 ? 'carrera afín encontrada' : 'carreras afines encontradas'}
      </p>

      {/* Stacked Career Cards matching VocaTest /unis layout */}
      <div className="mt-4 grid gap-4">
        {filteredCareers.map((career) => {
          const isExpanded = expandedCareerId === career.id;
          const minPension = Math.min(...career.matchingUnis.map((u) => u.monthlyPension));
          const maxPension = Math.max(...career.matchingUnis.map((u) => u.monthlyPension));

          return (
            <div key={career.id} className="rounded-xl border border-neutral-200 bg-white p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-neutral-900">{career.name}</h2>
                    {career.sim.rescuePercentage >= 60 ? (
                      <span className="rounded-full bg-green-700 px-2.5 py-0.5 text-xs font-semibold text-white">
                        Alta convalidación (~{career.sim.rescuePercentage}%)
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                        Convalidación referencial (~{career.sim.rescuePercentage}%)
                      </span>
                    )}
                    <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600">
                      {AREAS[career.area]?.shortLabel}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-green-700" />
                      {career.matchingUnis.map((u) => u.shortName).join(', ')} · S/{' '}
                      {minPension.toLocaleString('es-PE')} – S/ {maxPension.toLocaleString('es-PE')}/mes
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5 text-green-700" />
                      {career.durationCycles} ciclos · Ingreso ref. {career.salaryRange}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                    {career.description}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    <strong className="text-neutral-700">Salida laboral:</strong> {career.salidaLaboral}
                  </p>
                </div>

                <div className="flex shrink-0 flex-row gap-2 sm:flex-col sm:items-end">
                  <button
                    type="button"
                    onClick={() => onSelectCareerToSimulate(career.id, career.targetUniId)}
                    className="rounded-md border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-900 hover:border-lime-600 hover:bg-lime-500 hover:text-white"
                  >
                    Simular
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedCareerId(isExpanded ? null : career.id)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-green-800 hover:bg-green-50"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {isExpanded ? 'Ocultar malla' : 'Ver malla (1.º–4.º)'}
                    {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 border-t border-neutral-200 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-green-800">
                    Malla referencial — Primeros 4 ciclos ({career.name})
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {career.malla.map((course) => (
                      <div
                        key={course.id}
                        className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2"
                      >
                        <p className="text-xs font-semibold text-neutral-800">{course.name}</p>
                        <p className="mt-0.5 text-[11px] text-neutral-500">
                          Ciclo {course.cycle} · {course.credits} créditos
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
