import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import {
  CAREERS,
  evaluateReorientationTest,
  simulateConvalidation,
  UNIVERSITIES,
} from '../data/recalculaData';
import { FeedbackWidget } from './FeedbackWidget';

export function ResultsPage({
  studentProfile,
  approvedCourseIds,
  answers,
  onSelectCareerToSimulate,
  onNavigate,
  onRetakeTest,
}) {
  const result = evaluateReorientationTest(answers);
  const topAreaIds = result.areaScores.slice(0, 2).map((a) => a.areaId);

  const recommendedCareers = CAREERS.filter((c) => c.id !== studentProfile.currentCareerId)
    .map((career) => {
      const primaryMatch = topAreaIds.includes(career.area) ? 1 : 0;
      const secondaryMatch = career.secondaryAreas?.some((a) => topAreaIds.includes(a)) ? 0.5 : 0;
      const areaScoreObj = result.areaScores.find((a) => a.areaId === career.area);
      const affinity = Math.min(98, Math.round((areaScoreObj?.score || 60) + secondaryMatch * 6));

      const simPreview = simulateConvalidation({
        currentUniId: studentProfile.currentUniId,
        currentCareerId: studentProfile.currentCareerId,
        currentCycle: studentProfile.currentCycle,
        approvedCourseIds,
        targetUniId: career.universities.includes(studentProfile.currentUniId)
          ? studentProfile.currentUniId
          : career.universities[0],
        targetCareerId: career.id,
      });

      return {
        ...career,
        affinity,
        relevance: primaryMatch * 100 + secondaryMatch * 30 + simPreview.rescuePercentage * 0.4,
        simPreview,
      };
    })
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 4);

  const currentCareerObj = CAREERS.find((c) => c.id === studentProfile.currentCareerId);
  const currentUniObj = UNIVERSITIES.find((u) => u.id === studentProfile.currentUniId);

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            RESULTADOS DEL TEST DE REORIENTACIÓN
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
            Tu diagnóstico vocacional
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Perfil analizado: {currentCareerObj?.name} · {studentProfile.currentCycle}.º ciclo ·{' '}
            {currentUniObj?.shortName}
          </p>
        </div>
        <button
          type="button"
          onClick={onRetakeTest}
          className="inline-flex items-center gap-1.5 rounded-md border border-green-300 bg-white px-4 py-2 text-xs font-semibold text-green-900 hover:bg-green-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Repetir test
        </button>
      </div>

      {/* Doubt origin diagnosis banner (VocaTest dark forest green banner style) */}
      <div className="mt-6 rounded-xl border border-green-900 bg-green-900 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-lime-400">
            <Sparkles className="h-3.5 w-3.5" />
            {result.doubtVerdict.badge}
          </span>
          <div className="flex items-center gap-3 text-xs text-green-100">
            <span>Desalineación vocacional: <strong className="text-lime-400">{result.careerDoubtScore}%</strong></span>
            <span>·</span>
            <span>Factores externos: <strong className="text-white">{result.externalFactorScore}%</strong></span>
          </div>
        </div>
        <h2 className="mt-3 text-xl font-extrabold tracking-tight text-white">
          {result.doubtVerdict.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-green-100">
          {result.doubtVerdict.summary}
        </p>
        <p className="mt-3 text-xs font-semibold text-lime-400">
          Siguiente paso sugerido: {result.doubtVerdict.recommendation}
        </p>
      </div>

      {/* Affinity Bar Chart (mirroring VocaTest /resultados horizontal bars) */}
      <div className="mt-10">
        <h2 className="text-lg font-bold text-neutral-900">Tu perfil de afinidad por áreas</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Tus áreas con mayor conexión actual son{' '}
          <strong className="text-neutral-800">{result.areaScores[0].label}</strong> y{' '}
          <strong className="text-neutral-800">{result.areaScores[1].label}</strong>.
        </p>

        <div className="mt-5 space-y-4">
          {result.areaScores.map((area) => (
            <div key={area.areaId} className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
              <span className="w-full shrink-0 text-sm font-medium text-neutral-700 sm:w-64">
                {area.label}
              </span>
              <div className="flex flex-1 items-center gap-3">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-green-100">
                  <div
                    className="h-full rounded-full bg-lime-500"
                    style={{ width: `${area.score}%` }}
                  />
                </div>
                <span className="w-10 text-right text-sm font-bold text-neutral-900">
                  {area.score}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Affinity Careers Grid (mirroring VocaTest 2-col career cards) */}
      <div className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-neutral-900">Carreras afines recomendadas para ti</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Ordenadas combinando tus intereses con los cursos que ya podrías convalidar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('carreras')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-green-800 hover:text-lime-600"
          >
            Ver explorador completo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {recommendedCareers.map((career) => (
            <div
              key={career.id}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 hover:border-lime-500"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                    {result.areaScores.find((a) => a.areaId === career.area)?.shortLabel}
                  </span>
                  <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800">
                    {career.affinity}% afinidad
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-neutral-900">{career.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {career.description}
                </p>
                <div className="mt-3 rounded-lg bg-green-50 px-3 py-2 text-xs text-green-900">
                  Rescate estimado desde tu malla:{' '}
                  <strong>
                    ~{career.simPreview.rescuePercentage}% ({career.simPreview.cyclesSaved}{' '}
                    {career.simPreview.cyclesSaved === 1 ? 'ciclo ahorrado' : 'ciclos ahorrados'})
                  </strong>
                </div>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onSelectCareerToSimulate(career.id)}
                  className="rounded-md border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-900 hover:border-lime-600 hover:bg-lime-500 hover:text-white"
                >
                  Simular convalidación
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FeedbackWidget contextLabel="el test de reorientación" />
    </section>
  );
}
