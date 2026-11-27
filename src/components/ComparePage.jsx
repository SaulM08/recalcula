import { useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Printer,
  SlidersHorizontal,
  X,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import {
  simulateConvalidation,
  TRANSFER_PLAN_STEPS,
} from '../data/recalculaData';
import { FeedbackWidget } from './FeedbackWidget';

export function ComparePage({
  studentProfile,
  approvedCourseIds,
  targetUniId,
  targetCareerId,
  planCheckedIds,
  onTogglePlanStep,
  onNavigate,
  onReportGenerated,
}) {
  const baseSim = simulateConvalidation({
    currentUniId: studentProfile.currentUniId,
    currentCareerId: studentProfile.currentCareerId,
    currentCycle: studentProfile.currentCycle,
    approvedCourseIds,
    targetUniId,
    targetCareerId,
  });

  const [customCurrentPension, setCustomCurrentPension] = useState(
    baseSim.currentUni.monthlyPension
  );
  const [customTargetPension, setCustomTargetPension] = useState(
    baseSim.targetUni.monthlyPension
  );
  const [showParentReport, setShowParentReport] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const currentCostPerCycle = customCurrentPension * 5;
  const targetCostPerCycle = customTargetPension * 5;
  const totalContinue = baseSim.remainingCyclesCurrent * currentCostPerCycle;
  const totalSwitch =
    baseSim.remainingCyclesTarget * targetCostPerCycle + baseSim.transferFee;
  const totalFromZero =
    baseSim.targetCareer.durationCycles * targetCostPerCycle + baseSim.transferFee;
  const savingsConval = Math.max(0, totalFromZero - totalSwitch);
  const diffCost = totalSwitch - totalContinue;

  const maxTotal = Math.max(totalContinue, totalSwitch, 1);
  const planPct = Math.round((planCheckedIds.length / TRANSFER_PLAN_STEPS.length) * 100);

  const handleOpenReport = () => {
    setShowParentReport(true);
    onReportGenerated?.();
  };

  const handleCopyWhatsApp = async () => {
    const text = [
      `Resumen Recalcula — Conversación en familia (${studentProfile.name})`,
      `• Situación actual: ${baseSim.currentCareer.name} (${studentProfile.currentCycle}.º ciclo · ${baseSim.currentUni.shortName})`,
      `• Opción evaluada: ${baseSim.targetCareer.name} (${baseSim.targetUni.shortName} · ${baseSim.isInternal ? 'Traslado interno' : 'Traslado externo'})`,
      `• Cursos rescatables: ${baseSim.convalidables.length} directos + ${baseSim.silabo.length} por sílabo (~${baseSim.estimatedRescuedCredits} créditos / ${baseSim.cyclesSaved} ciclos ahorrados)`,
      `• Ahorro gracias a convalidación: S/ ${savingsConval.toLocaleString('es-PE')}`,
      `• Continuar: ${baseSim.remainingCyclesCurrent} ciclos restantes · Egreso ${baseSim.gradTermContinue} · S/ ${totalContinue.toLocaleString('es-PE')}`,
      `• Cambiar hoy: ${baseSim.remainingCyclesTarget} ciclos restantes (${baseSim.extraCycles >= 0 ? `+${baseSim.extraCycles}` : baseSim.extraCycles} extra) · Egreso ${baseSim.gradTermSwitch} · S/ ${totalSwitch.toLocaleString('es-PE')}`,
      `Nota: Montos y convalidaciones referenciales sujetos a confirmación oficial de la universidad.`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2600);
    } catch {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2600);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
        PASO 4 · COMPARADOR "CAMBIAR VS. CONTINUAR"
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
        Rumbo a {baseSim.targetCareer.name}
      </h1>
      <p className="mt-1 text-sm text-neutral-500">
        Compara con números reales el costo total, los ciclos adicionales y la fecha estimada de egreso antes de
        decidir.
      </p>

      {/* Dark Green Banner (VocaTest /dashboard banner style) */}
      <div className="mt-6 rounded-xl border border-green-900 bg-green-900 p-6 text-white">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
              {baseSim.isInternal ? 'Traslado Interno' : 'Traslado Externo'} · {baseSim.targetUni.name}
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-white">
              {baseSim.currentCareer.name} → {baseSim.targetCareer.name}
            </h2>
            <p className="mt-1 text-sm text-green-100">
              Rescatas ~{baseSim.estimatedRescuedCredits} créditos ({baseSim.cyclesSaved} ciclos ahorrados) · Ahorras{' '}
              <strong className="text-lime-400">S/ {savingsConval.toLocaleString('es-PE')}</strong> vs. empezar desde
              cero.
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenReport}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-lime-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-lime-600"
          >
            <FileText className="h-4 w-4" />
            Reporte para padres
          </button>
        </div>
      </div>

      {/* Adjustable Pension Inputs */}
      <div className="no-print mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-green-800">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Ajusta tus pensiones mensuales reales (5 cuotas por ciclo)
        </div>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pension-actual" className="block text-xs font-medium text-neutral-700">
              Pensión mensual actual ({baseSim.currentUni.shortName}) — S/
            </label>
            <input
              id="pension-actual"
              type="number"
              min={300}
              max={6000}
              step={50}
              value={customCurrentPension}
              onChange={(e) => setCustomCurrentPension(Math.max(300, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm font-semibold text-neutral-900 focus:border-lime-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="pension-destino" className="block text-xs font-medium text-neutral-700">
              Pensión mensual destino ({baseSim.targetUni.shortName}) — S/
            </label>
            <input
              id="pension-destino"
              type="number"
              min={300}
              max={6000}
              step={50}
              value={customTargetPension}
              onChange={(e) => setCustomTargetPension(Math.max(300, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm font-semibold text-neutral-900 focus:border-lime-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Option A: Continuar */}
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Opción A · Continuar
            </span>
            <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-semibold text-neutral-700">
              {baseSim.currentUni.shortName}
            </span>
          </div>
          <h3 className="mt-1.5 text-lg font-bold text-neutral-900">{baseSim.currentCareer.name}</h3>

          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between border-b border-neutral-100 pb-2">
              <dt className="text-neutral-500">Ciclos restantes</dt>
              <dd className="font-bold text-neutral-900">{baseSim.remainingCyclesCurrent} ciclos</dd>
            </div>
            <div className="flex justify-between border-b border-neutral-100 pb-2">
              <dt className="text-neutral-500">Fecha estimada de egreso</dt>
              <dd className="inline-flex items-center gap-1 font-bold text-neutral-900">
                <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                Ciclo {baseSim.gradTermContinue}
              </dd>
            </div>
            <div className="flex justify-between border-b border-neutral-100 pb-2">
              <dt className="text-neutral-500">Inversión por ciclo (5 cuotas)</dt>
              <dd className="font-semibold text-neutral-800">
                S/ {currentCostPerCycle.toLocaleString('es-PE')}
              </dd>
            </div>
            <div className="flex justify-between pt-1">
              <dt className="font-semibold text-neutral-700">Costo total restante</dt>
              <dd className="text-lg font-extrabold text-neutral-900">
                S/ {totalContinue.toLocaleString('es-PE')}
              </dd>
            </div>
          </dl>

          <p className="mt-4 rounded-lg bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-600">
            Menos tiempo en el papel, pero si la desmotivación continúa existe mayor riesgo de desaprobar cursos o
            interrumpir más adelante (cuando cuesta mucho más cambiar).
          </p>
        </div>

        {/* Option B: Recalcular (Cambiar) */}
        <div className="rounded-xl border border-lime-500 bg-green-50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-green-800">
              Opción B · Recalcular
            </span>
            <span className="rounded-full bg-lime-600 px-2.5 py-0.5 text-xs font-semibold text-white">
              {baseSim.targetUni.shortName} · Convalidado
            </span>
          </div>
          <h3 className="mt-1.5 text-lg font-bold text-green-900">{baseSim.targetCareer.name}</h3>

          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between border-b border-green-200 pb-2">
              <dt className="text-green-900/70">Ciclos restantes</dt>
              <dd className="font-bold text-green-900">
                {baseSim.remainingCyclesTarget} ciclos{' '}
                <span className="text-xs font-semibold text-lime-700">
                  ({baseSim.extraCycles > 0 ? `+${baseSim.extraCycles} extra` : 'sin ciclos extra'})
                </span>
              </dd>
            </div>
            <div className="flex justify-between border-b border-green-200 pb-2">
              <dt className="text-green-900/70">Fecha estimada de egreso</dt>
              <dd className="inline-flex items-center gap-1 font-bold text-green-900">
                <Calendar className="h-3.5 w-3.5 text-lime-700" />
                Ciclo {baseSim.gradTermSwitch}
              </dd>
            </div>
            <div className="flex justify-between border-b border-green-200 pb-2">
              <dt className="text-green-900/70">Derecho de traslado ref.</dt>
              <dd className="font-semibold text-green-900">
                S/ {baseSim.transferFee.toLocaleString('es-PE')}
              </dd>
            </div>
            <div className="flex justify-between pt-1">
              <dt className="font-semibold text-green-900">Costo total restante</dt>
              <dd className="text-lg font-extrabold text-green-900">
                S/ {totalSwitch.toLocaleString('es-PE')}
              </dd>
            </div>
          </dl>

          <p className="mt-4 rounded-lg bg-white p-3 text-xs leading-relaxed text-green-900">
            {diffCost <= 0 ? (
              <>
                <strong>Ahorro directo:</strong> esta ruta cuesta{' '}
                <strong>S/ {Math.abs(diffCost).toLocaleString('es-PE')} menos</strong> que continuar en tu universidad
                actual, rescatando {baseSim.cyclesSaved} ciclos.
              </>
            ) : (
              <>
                <strong>Diferencia clara:</strong> cambiar hoy suma{' '}
                <strong>+S/ {diffCost.toLocaleString('es-PE')}</strong> sobre terminar tu carrera actual, pero ahorra{' '}
                <strong>S/ {savingsConval.toLocaleString('es-PE')}</strong> frente a empezar desde cero.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Visual Horizontal Cost Bars (VocaTest minimalist bar style) */}
      <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-5">
        <h3 className="text-sm font-bold text-neutral-900">Comparación visual de inversión restante</h3>
        <div className="mt-4 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-medium text-neutral-700">
              <span>Continuar ({baseSim.currentCareer.name})</span>
              <span className="font-bold">S/ {totalContinue.toLocaleString('es-PE')}</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-neutral-400"
                style={{ width: `${Math.round((totalContinue / maxTotal) * 100)}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs font-medium text-green-900">
              <span>Recalcular con convalidación ({baseSim.targetCareer.name})</span>
              <span className="font-bold">S/ {totalSwitch.toLocaleString('es-PE')}</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-green-100">
              <div
                className="h-full rounded-full bg-lime-500"
                style={{ width: `${Math.round((totalSwitch / maxTotal) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Action Workspace matching VocaTest /dashboard (Left: Transfer Plan Checklist, Right: Family Report & Next Steps) */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Left: Plan de traslado checkable (US-09) */}
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-neutral-900">Tu plan de traslado</h3>
            <span className="text-xs font-semibold text-neutral-500">{planPct}% completado</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-green-100">
            <div className="h-full rounded-full bg-lime-500" style={{ width: `${planPct}%` }} />
          </div>

          <div className="mt-4 space-y-2.5">
            {TRANSFER_PLAN_STEPS.map((step) => {
              const checked = planCheckedIds.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onTogglePlanStep(step.id)}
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
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        checked ? 'text-neutral-500 line-through' : 'text-neutral-900'
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-500">{step.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Parent Report + Orientation Support cards (exact VocaTest right-column green-50 cards) */}
        <div>
          <h3 className="text-lg font-bold text-neutral-900">Herramientas para decidir</h3>
          <p className="mt-1 text-xs text-neutral-500">
            Comparte los datos con tu familia o revisa experiencias reales antes de tramitar tu traslado.
          </p>

          <div className="mt-4 space-y-4">
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-green-200 bg-green-50 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-bold text-neutral-900">Reporte para padres</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  Resumen claro con cursos convalidados, ahorro en S/ y fecha de egreso listo para imprimir o enviar por
                  WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenReport}
                className="shrink-0 rounded-md bg-lime-500 px-4 py-2 text-sm font-semibold text-white hover:bg-lime-600"
              >
                Generar
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-xl border border-green-200 bg-green-50 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-bold text-neutral-900">Ajustar cursos o destino</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  Prueba otra universidad privada de Lima o actualiza tus cursos aprobados en el simulador.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('simulador')}
                className="shrink-0 rounded-md border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-900 hover:bg-green-100"
              >
                Volver
              </button>
            </div>

            <div className="rounded-xl border border-lime-500 bg-green-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green-800">
                RESUMEN DE TU SIMULACIÓN ACTUAL
              </p>
              <p className="mt-1 text-2xl font-extrabold text-green-900">
                {baseSim.rescuePercentage}% rescatado · {baseSim.cyclesSaved}{' '}
                {baseSim.cyclesSaved === 1 ? 'ciclo ahorrado' : 'ciclos ahorrados'}
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                Cambiar en {studentProfile.currentCycle}.º ciclo te permite aprovechar tus Estudios Generales y evitar
                una deserción tardía.
              </p>
            </div>
          </div>
        </div>
      </div>

      <FeedbackWidget contextLabel='el comparador "Cambiar vs. Continuar"' />

      {/* Printable / Shareable Parent Report Modal (US-08) */}
      {showParentReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="parent-report-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-neutral-200 bg-white p-6">
            <div className="no-print flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800">
                  Reporte Resumen para Padres · Plan Premium
                </span>
                <h2 id="parent-report-title" className="mt-1.5 text-xl font-extrabold text-neutral-900">
                  Análisis de reorientación de {studentProfile.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowParentReport(false)}
                aria-label="Cerrar reporte"
                className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div className="rounded-xl border border-green-900 bg-green-900 p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wide text-lime-400">
                  Mensaje clave para la familia
                </p>
                <p className="mt-1 text-base font-bold">
                  No estamos empezando de cero: se rescatan aprox. {baseSim.estimatedRescuedCredits} créditos (
                  {baseSim.cyclesSaved} ciclos), ahorrando S/ {savingsConval.toLocaleString('es-PE')} frente a iniciar
                  desde 1.º ciclo.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-neutral-200 p-4">
                  <p className="text-xs font-semibold uppercase text-neutral-400">Situación actual</p>
                  <p className="mt-1 font-bold text-neutral-900">{baseSim.currentCareer.name}</p>
                  <p className="text-xs text-neutral-500">
                    {baseSim.currentUni.name} · {studentProfile.currentCycle}.º ciclo
                  </p>
                  <p className="mt-2 text-xs text-neutral-700">
                    Restante: <strong>{baseSim.remainingCyclesCurrent} ciclos</strong> · Egreso{' '}
                    <strong>{baseSim.gradTermContinue}</strong>
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-neutral-900">
                    S/ {totalContinue.toLocaleString('es-PE')}
                  </p>
                </div>

                <div className="rounded-lg border border-lime-500 bg-green-50 p-4">
                  <p className="text-xs font-semibold uppercase text-green-800">Ruta propuesta</p>
                  <p className="mt-1 font-bold text-green-900">{baseSim.targetCareer.name}</p>
                  <p className="text-xs text-green-800">
                    {baseSim.targetUni.name} · {baseSim.isInternal ? 'Traslado interno' : 'Traslado externo'}
                  </p>
                  <p className="mt-2 text-xs text-green-900">
                    Restante: <strong>{baseSim.remainingCyclesTarget} ciclos</strong> · Egreso{' '}
                    <strong>{baseSim.gradTermSwitch}</strong>
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-green-900">
                    S/ {totalSwitch.toLocaleString('es-PE')}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Cursos con alta probabilidad de convalidación ({baseSim.convalidables.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {baseSim.convalidables.map((c) => (
                    <span
                      key={c.id}
                      className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-900"
                    >
                      <CheckCircle2 className="h-3 w-3 text-lime-700" />
                      {c.name} ({c.credits} cr.)
                    </span>
                  ))}
                </div>
              </div>

              <p className="rounded-lg bg-neutral-50 p-3 text-xs text-neutral-500">
                * Reporte generado con Recalcula (MVP). Las convalidaciones y pensiones son referenciales y deben
                confirmarse en el proceso oficial de {baseSim.targetUni.shortName}.
              </p>
            </div>

            <div className="no-print mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-neutral-200 pt-4">
              <button
                type="button"
                onClick={handleCopyWhatsApp}
                className="inline-flex items-center gap-1.5 rounded-md border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-900 hover:bg-green-50"
              >
                <Copy className="h-4 w-4" />
                {copiedSummary ? '¡Copiado para WhatsApp!' : 'Copiar para WhatsApp'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-md bg-lime-500 px-4 py-2 text-sm font-semibold text-white hover:bg-lime-600"
              >
                <Printer className="h-4 w-4" />
                Imprimir / Guardar PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
