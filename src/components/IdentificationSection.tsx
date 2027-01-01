import { useState } from 'react';
import { ArrowRight, Check, HeartHandshake } from 'lucide-react';
import { IDENTIFICATION_ITEMS } from '../config/salesConfig';

export function IdentificationSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const count = selectedIds.length;

  const empathyTitle =
    count === 1
      ? 'Você marcou 1 situação — isso já pesa no dia.'
      : `Você marcou ${count} situações — você não está falhando com seu cão.`;

  const empathyBody =
    count <= 2
      ? 'Trabalhar fora e morar em apartamento exige um roteiro simples. Passos curtos tiram a pressão de improvisar toda manhã.'
      : 'Rotina corrida, preocupação com seu cão e tensão com vizinhos cansam demais. Um plano claro e sem punição ajuda você a agir com calma.';

  return (
    <section
      id="identificacao"
      className="bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-petrol-900">
            Isso acontece aí?
          </h2>
          <p className="mt-4 text-[18px] leading-[1.65] text-ink-muted">
            Marque o que faz parte da sua rotina hoje.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {IDENTIFICATION_ITEMS.map((item) => {
            const isChecked = selectedIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => toggleItem(item.id)}
                  className={`flex h-full min-h-[84px] w-full items-start gap-4 rounded-xl border p-5 text-left transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 ${
                    isChecked
                      ? 'border-petrol-800 bg-petrol-50 shadow-sm'
                      : 'border-hairline bg-white hover:border-petrol-700/50'
                  }`}
                >
                  <span
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                      isChecked
                        ? 'border-petrol-900 bg-petrol-900 text-sun-400'
                        : 'border-petrol-800/35 bg-white text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[18px] font-semibold leading-[1.45] text-ink">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-[17px] leading-[1.55] text-ink-muted">
                      {item.detail}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {count > 0 && (
          <div
            role="status"
            aria-live="polite"
            className="animate-panel-enter mt-10 rounded-2xl border border-petrol-800/20 bg-petrol-900 p-6 text-white sm:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sun-400">
                  <HeartHandshake className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                    {empathyTitle}
                  </h3>
                  <p className="mt-2 max-w-xl text-[18px] leading-[1.6] text-white/90">
                    {empathyBody}
                  </p>
                </div>
              </div>

              <a
                href="#planos"
                className="inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-sun-400 px-6 py-3 text-[17px] font-bold text-petrol-950 whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sun-300 active:translate-y-0"
              >
                <span>Ir para os planos</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
