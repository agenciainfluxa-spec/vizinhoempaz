import { HOW_IT_WORKS_STEPS } from '../config/salesConfig';

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="border-y border-hairline bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-petrol-900">
            Como funciona o treino
          </h2>
          <p className="mt-4 text-[18px] leading-[1.65] text-ink-muted">
            Sem bronca e sem susto. Quatro passos simples para criar rotina e
            ajudar seu cão a lidar melhor com o tempo sozinho.
          </p>
        </div>

        {/* 4 Short Steps */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <article
              key={step.number}
              className="flex flex-col border-t border-hairline pt-6 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span className="font-display text-base font-bold tabular-nums text-petrol-700">
                {step.number}.
              </span>
              <h3 className="mt-2 font-display text-xl font-bold leading-snug text-petrol-900">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[18px] leading-[1.6] text-ink-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
