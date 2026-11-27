import { useState } from 'react';
import { ThumbsUp, ThumbsDown, CheckCircle2 } from 'lucide-react';

export function FeedbackWidget({ contextLabel, onRecordFeedback }) {
  const [choice, setChoice] = useState(null);
  const [clarity, setClarity] = useState(null);

  const handleChoice = (val) => {
    setChoice(val);
    onRecordFeedback?.({ contextLabel, helpful: val === 'yes' });
  };

  return (
    <div className="no-print mt-10 rounded-xl border border-green-200 bg-green-50 p-5">
      {!choice ? (
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-green-800">
              Tu opinión mejora el MVP
            </p>
            <p className="mt-1 text-sm font-medium text-neutral-800">
              ¿Te ayudó {contextLabel} a tener más claridad sobre tu decisión?
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice('yes')}
              className="inline-flex items-center gap-1.5 rounded-md border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-900 hover:border-lime-600 hover:bg-lime-500 hover:text-white"
            >
              <ThumbsUp className="h-4 w-4" />
              Sí, me ayudó
            </button>
            <button
              type="button"
              onClick={() => handleChoice('no')}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            >
              <ThumbsDown className="h-4 w-4" />
              Puede mejorar
            </button>
          </div>
        </div>
      ) : !clarity ? (
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm font-semibold text-green-900">
            <CheckCircle2 className="h-4 w-4 text-lime-600" />
            <span>¡Gracias! Del 1 al 5, ¿qué tanta claridad sientes ahora?</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setClarity(n)}
                className="h-8 w-8 rounded-md border border-green-300 bg-white text-xs font-bold text-green-900 hover:border-lime-600 hover:bg-lime-500 hover:text-white"
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-sm font-medium text-green-900">
          <CheckCircle2 className="h-4 w-4 text-lime-600" />
          <span>
            ¡Respuesta registrada ({clarity}/5)! Gracias por ayudarnos a validar Recalcula con estudiantes reales.
          </span>
        </div>
      )}
    </div>
  );
}
