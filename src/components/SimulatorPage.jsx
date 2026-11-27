import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ExternalLink,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  CAREERS,
  simulateConvalidation,
  UNIVERSITIES,
} from '../data/recalculaData';
import { FeedbackWidget } from './FeedbackWidget';

export function SimulatorPage({
  studentProfile,
  onUpdateProfile,
  approvedCourseIds,
  onToggleCourse,
  onSelectUpToCycle,
  targetUniId,
  targetCareerId,
  onChangeTarget,
  simulatedCareerIds,
  isPremiumDemo,
  onActivatePremiumDemo,
  onGoToCompare,
}) {
  const [showFreemiumNotice, setShowFreemiumNotice] = useState(false);

  const currentCareer = CAREERS.find((c) => c.id === studentProfile.currentCareerId) || CAREERS[0];
  const targetCareer = CAREERS.find((c) => c.id === targetCareerId) || CAREERS[1];

  const sim = simulateConvalidation({
    currentUniId: studentProfile.currentUniId,
    currentCareerId: studentProfile.currentCareerId,
    currentCycle: studentProfile.currentCycle,
    approvedCourseIds,
    targetUniId,
    targetCareerId,
  });

  const handleTargetCareerChange = (newCareerId) => {
    const alreadySimulated = simulatedCareerIds.includes(newCareerId);
    if (!isPremiumDemo && simulatedCareerIds.length >= 1 && !alreadySimulated) {
      setShowFreemiumNotice(true);
    }
    onChangeTarget({ careerId: newCareerId });
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            PASO 3 · SIMULADOR DE CONVALIDACIÓN
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
            Mira cuántos cursos rescatas hoy
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Marca los cursos que ya aprobaste en{' '}
            <strong className="text-neutral-800">{currentCareer.name}</strong> y elige tu carrera y universidad
            destino.
          </p>
        </div>

        <button
          type="button"
          onClick={onActivatePremiumDemo}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
            isPremiumDemo
              ? 'border-lime-600 bg-green-50 text-green-900'
              : 'border-neutral-300 bg-white text-neutral-600 hover:border-green-700'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-lime-600" />
          {isPremiumDemo ? 'Plan Premium Demo: Ilimitado' : 'Plan Gratis (1 carrera) · Activar Demo Premium'}
        </button>
      </div>

      {/* Freemium educational banner (US-05) — non-blocking for demo evaluation */}
      {showFreemiumNotice && !isPremiumDemo && (
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-lime-500 bg-green-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-green-800" />
            <p className="text-xs leading-relaxed text-green-900">
              <strong>Modelo Freemium:</strong> El plan gratuito permite simular 1 carrera destino. Con{' '}
              <strong>Recalcula Premium (S/ 19.90/mes)</strong> desbloqueas simulaciones ilimitadas, comparador de
              costos y reporte para padres. Para fines de prueba del prototipo, puedes activar el modo demo gratis.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onActivatePremiumDemo();
              setShowFreemiumNotice(false);
            }}
            className="shrink-0 rounded-md bg-lime-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-lime-600"
          >
            Desbloquear demo gratis
          </button>
        </div>
      )}

      {/* Target Selection Bar (VocaTest filter card style) */}
      <div className="mt-6 grid gap-4 rounded-xl border border-green-200 bg-green-50 p-5 sm:grid-cols-3">
        <div>
          <label htmlFor="sim-origin-uni" className="block text-xs font-semibold text-neutral-700">
            Universidad de origen
          </label>
          <select
            id="sim-origin-uni"
            value={studentProfile.currentUniId}
            onChange={(e) => onUpdateProfile({ currentUniId: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
          >
            {UNIVERSITIES.map((u) => (
              <option key={u.id} value={u.id}>
                {u.shortName} (Actual)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sim-target-uni" className="block text-xs font-semibold text-neutral-700">
            Universidad destino
          </label>
          <select
            id="sim-target-uni"
            value={targetUniId}
            onChange={(e) => onChangeTarget({ uniId: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
          >
            {UNIVERSITIES.map((u) => (
              <option key={u.id} value={u.id}>
                {u.shortName} {u.id === studentProfile.currentUniId ? '(Traslado interno)' : '(Traslado externo)'}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sim-target-career" className="block text-xs font-semibold text-neutral-700">
            Carrera destino
          </label>
          <select
            id="sim-target-career"
            value={targetCareerId}
            onChange={(e) => handleTargetCareerChange(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
          >
            {CAREERS.filter((c) => c.id !== studentProfile.currentCareerId).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dark Forest-Green Summary Banner (VocaTest /dashboard banner style) */}
      <div className="mt-6 rounded-xl border border-green-900 bg-green-900 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
              {sim.isInternal ? 'TRASLADO INTERNO' : 'TRASLADO EXTERNO'} · {sim.targetUni.name}
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white">
              Rumbo a {targetCareer.name}
            </h2>
          </div>
          <span className="rounded-full bg-lime-400/20 px-3 py-1 text-xs font-bold text-lime-400">
            Entrarías aprox. a {sim.estimatedEntryCycle}.º ciclo
          </span>
        </div>

        <div className="mt-5 grid gap-4 border-t border-green-800 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-green-200">Créditos rescatados</p>
            <p className="mt-1 text-3xl font-extrabold text-lime-400">
              {sim.estimatedRescuedCredits} / {sim.totalApprovedCredits}
            </p>
            <p className="mt-0.5 text-xs text-green-100">
              {sim.rescuePercentage}% de tu avance actual
            </p>
          </div>
          <div>
            <p className="text-xs text-green-200">Ciclos ahorrados</p>
            <p className="mt-1 text-3xl font-extrabold text-white">
              {sim.cyclesSaved} {sim.cyclesSaved === 1 ? 'ciclo' : 'ciclos'}
            </p>
            <p className="mt-0.5 text-xs text-green-100">
              No empiezas desde cero
            </p>
          </div>
          <div>
            <p className="text-xs text-green-200">Ahorro estimado en pensiones</p>
            <p className="mt-1 text-3xl font-extrabold text-lime-400">
              S/ {sim.savingsFromConvalidation.toLocaleString('es-PE')}
            </p>
            <p className="mt-0.5 text-xs text-green-100">
              Frente a iniciar la carrera desde 1.º ciclo
            </p>
          </div>
        </div>
      </div>

      {/* Two-Column Workspace matching VocaTest /dashboard (Left: Checklist, Right: Convalidation Breakdown) */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Left: Approved courses checkable list */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-neutral-900">Tus cursos aprobados</h3>
            <button
              type="button"
              onClick={() => onSelectUpToCycle(studentProfile.currentCycle)}
              className="text-xs font-semibold text-green-800 hover:text-lime-600"
            >
              Marcar hasta {studentProfile.currentCycle}.º ciclo
            </button>
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            {approvedCourseIds.length} de {currentCareer.malla.length} cursos seleccionados ({sim.totalApprovedCredits}{' '}
            créditos)
          </p>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-green-100">
            <div
              className="h-full rounded-full bg-lime-500"
              style={{
                width: `${Math.round((approvedCourseIds.length / currentCareer.malla.length) * 100)}%`,
              }}
            />
          </div>

          <div className="mt-4 max-h-[470px] space-y-2.5 overflow-y-auto pr-1">
            {currentCareer.malla.map((course) => {
              const checked = approvedCourseIds.includes(course.id);
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onToggleCourse(course.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left ${
                    checked
                      ? 'border-lime-500 bg-green-50'
                      : 'border-neutral-200 bg-white hover:border-green-300'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? 'border-lime-600 bg-lime-600 text-white'
                        : 'border-neutral-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <div className="flex-1">
                    <p className={`text-sm font-semibold ${checked ? 'text-green-900' : 'text-neutral-800'}`}>
                      {course.name}
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      Ciclo {course.cycle} · {course.credits} créditos
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Real-time convalidation breakdown */}
        <div>
          <h3 className="text-lg font-bold text-neutral-900">Resultado curso por curso</h3>
          <p className="mt-1 text-xs text-neutral-500">
            {sim.convalidables.length} convalidables directos · {sim.silabo.length} por evaluación de sílabo ·{' '}
            {sim.noConvalidables.length} no convalidables
          </p>

          <div className="mt-4 space-y-3">
            {sim.evaluated.length === 0 ? (
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-center text-sm text-neutral-500">
                Marca al menos un curso aprobado a la izquierda para calcular tu convalidación.
              </div>
            ) : (
              sim.evaluated.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-xl border p-4 ${
                    item.status === 'convalidable'
                      ? 'border-lime-500 bg-green-50'
                      : item.status === 'silabo'
                        ? 'border-green-200 bg-white'
                        : 'border-neutral-200 bg-neutral-50/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-neutral-900">{item.name}</p>
                      {item.targetMatch && (
                        <p className="mt-0.5 text-xs font-medium text-green-800">
                          → Equivale a: {item.targetMatch}
                        </p>
                      )}
                    </div>
                    {item.status === 'convalidable' && (
                      <span className="shrink-0 rounded-full bg-lime-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        ✓ Convalidable
                      </span>
                    )}
                    {item.status === 'silabo' && (
                      <span className="shrink-0 rounded-full bg-green-100 px-2.5 py-0.5 text-[11px] font-bold text-green-800">
                        ≈ Por sílabo
                      </span>
                    )}
                    {item.status === 'no_convalidable' && (
                      <span className="shrink-0 rounded-full bg-neutral-200 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-600">
                        No aplica
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-500">{item.reason}</p>
                </div>
              ))
            )}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={onGoToCompare}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-lime-500 px-5 py-3 text-sm font-semibold text-white hover:bg-lime-600"
            >
              Comparar "Cambiar vs. Continuar"
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Referential disclaimer (Risk Mitigation from Slide 39) */}
      <div className="mt-8 flex flex-col justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-800" />
          <p className="text-xs leading-relaxed text-neutral-600">
            <strong>Aviso importante (resultado referencial):</strong> La aprobación final de créditos convalidados
            corresponde a la oficina de admisión y traslados de cada universidad tras revisar tu constancia de notas y
            sílabos.
          </p>
        </div>
        <a
          href={sim.targetUni.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-green-800 hover:underline"
        >
          Proceso oficial {sim.targetUni.shortName}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <FeedbackWidget contextLabel="el simulador de convalidación" />
    </section>
  );
}
