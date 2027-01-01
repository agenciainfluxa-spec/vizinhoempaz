import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { MODULES } from '../config/salesConfig';
import { BookImage } from './BookImage';

export function ModulesSection() {
  const [openModuleId, setOpenModuleId] = useState<string>(MODULES[0].id);

  const handleToggle = (id: string) => {
    setOpenModuleId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="modulos"
      className="bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-petrol-900">
            Os 5 módulos do guia
          </h2>
          <p className="mt-4 text-[18px] leading-[1.65] text-ink-muted">
            Leitura direta, feita para o celular. Toque em um módulo para abrir os
            tópicos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {MODULES.map((mod) => {
            const isOpen = openModuleId === mod.id;
            return (
              <article
                key={mod.id}
                className={`rounded-2xl border bg-white transition-all duration-150 ${
                  isOpen
                    ? 'border-petrol-800 shadow-sm'
                    : 'border-hairline hover:border-petrol-700/50'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`content-${mod.id}`}
                  onClick={() => handleToggle(mod.id)}
                  className="flex min-h-[164px] w-full items-center gap-4 p-5 text-left sm:gap-6 sm:p-6"
                >
                  <div className="w-[104px] shrink-0 sm:w-[132px]">
                    <BookImage
                      src={mod.image}
                      alt={mod.imageAlt}
                      wrapperClassName="flex items-center justify-center"
                      className="w-full h-auto drop-shadow-[0_10px_18px_rgba(8,58,58,0.16)]"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold text-petrol-700">
                      {mod.number}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold leading-snug text-petrol-900 sm:text-[22px]">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-[18px] leading-[1.55] text-ink-muted">
                      {mod.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-petrol-800">
                      <span>{isOpen ? 'Fechar tópicos' : 'Abrir tópicos'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`content-${mod.id}`}
                    className="animate-panel-enter border-t border-hairline px-5 pb-6 pt-5 sm:px-6"
                  >
                    <p className="text-[15px] font-semibold text-ink-muted">
                      O que você vai ver
                    </p>
                    <ul className="mt-3.5 space-y-3">
                      {mod.lessons.map((lesson) => (
                        <li
                          key={lesson}
                          className="flex items-start gap-3 text-[18px] leading-[1.55] text-ink"
                        >
                          <Check
                            className="mt-1 h-5 w-5 shrink-0 text-petrol-700"
                            aria-hidden="true"
                          />
                          <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
