import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  CAREERS,
  LIKERT_OPTIONS,
  TEST_QUESTIONS,
  UNIVERSITIES,
} from '../data/recalculaData';

export function TestPage({
  studentProfile,
  onUpdateProfile,
  answers,
  onSetAnswer,
  onCompleteTest,
  onLoadDemoAnswers,
}) {
  const [started, setStarted] = useState(Object.keys(answers).length > 0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentQuestion = TEST_QUESTIONS[currentIndex];
  const total = TEST_QUESTIONS.length;
  const progressPct = ((currentIndex + 1) / total) * 100;

  const handleSelectOption = (value) => {
    const updated = { ...answers, [currentQuestion.id]: value };
    onSetAnswer(currentQuestion.id, value);

    if (currentIndex < total - 1) {
      setTimeout(() => {
        setCurrentIndex((prev) => Math.min(prev + 1, total - 1));
      }, 140);
    } else {
      setTimeout(() => {
        onCompleteTest(updated);
      }, 160);
    }
  };

  if (!started) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-12">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          PASO 1 · TEST DE REORIENTACIÓN
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-900">
          Cuéntanos dónde estás hoy
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-500">
          A diferencia de un test escolar, Recalcula parte de tu carrera y ciclo actual para evaluar si tu duda es
          vocacional o por factores externos, y mostrarte opciones sin empezar de cero.
        </p>

        <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="uni-select" className="block text-xs font-semibold text-neutral-700">
                Tu universidad actual
              </label>
              <select
                id="uni-select"
                value={studentProfile.currentUniId}
                onChange={(e) => onUpdateProfile({ currentUniId: e.target.value })}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
              >
                {UNIVERSITIES.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cycle-select" className="block text-xs font-semibold text-neutral-700">
                Ciclo que cursas
              </label>
              <select
                id="cycle-select"
                value={studentProfile.currentCycle}
                onChange={(e) => onUpdateProfile({ currentCycle: Number(e.target.value) })}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
              >
                {[1, 2, 3, 4].map((c) => (
                  <option key={c} value={c}>
                    {c}.º ciclo
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="career-select" className="block text-xs font-semibold text-neutral-700">
                Tu carrera actual
              </label>
              <select
                id="career-select"
                value={studentProfile.currentCareerId}
                onChange={(e) => onUpdateProfile({ currentCareerId: e.target.value })}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-lime-600 focus:outline-none"
              >
                {CAREERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-green-200 pt-4">
            <p className="text-xs text-green-800">
              12 preguntas rápidas · Toma menos de 3 minutos · Gratis
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onLoadDemoAnswers}
                className="rounded-md border border-green-300 bg-white px-3.5 py-2 text-xs font-semibold text-green-900 hover:bg-green-100"
              >
                Ver resultado demo (Liz)
              </button>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-1.5 rounded-md bg-lime-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lime-600"
              >
                Comenzar test
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const selectedValue = answers[currentQuestion.id];

  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          {currentQuestion.eyebrow}
        </p>
        <button
          type="button"
          onClick={() => setStarted(false)}
          className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-green-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Cambiar carrera actual
        </button>
      </div>

      {/* Thin lime progress bar identical to VocaTest */}
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-green-100">
        <div
          className="h-full rounded-full bg-lime-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-neutral-500">
        Pregunta {currentIndex + 1} de {total}
      </p>

      <h2 className="mt-6 text-2xl font-bold leading-snug text-neutral-900">
        {currentQuestion.text}
      </h2>

      <div className="mt-7 grid gap-3">
        {LIKERT_OPTIONS.map((opt) => {
          const isSelected = selectedValue === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleSelectOption(opt.value)}
              className={`w-full rounded-lg border px-4 py-3.5 text-left text-sm font-medium ${
                isSelected
                  ? 'border-lime-600 bg-lime-600 text-white'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-lime-500 hover:bg-green-50/40'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          className="rounded-md border border-green-300 bg-white px-5 py-2 text-sm font-semibold text-green-900 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Anterior
        </button>

        {selectedValue && currentIndex < total - 1 && (
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => prev + 1)}
            className="rounded-md bg-lime-500 px-5 py-2 text-sm font-semibold text-white hover:bg-lime-600"
          >
            Siguiente
          </button>
        )}
      </div>
    </section>
  );
}
