import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/salesConfig';
import { BookImage } from './BookImage';

export function BonusesSection() {
  return (
    <section
      id="bonus"
      className="border-y border-hairline bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[15px] font-semibold text-petrol-700">
              Só no Plano Completo
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-petrol-900">
              Leve 5 bônus para os momentos difíceis
            </h2>
            <p className="mt-4 text-[18px] leading-[1.65] text-ink-muted">
              Do recado para o vizinho aos sinais de alerta: saiba como agir
              quando o treino encontrar a vida real.
            </p>
          </div>

          <div className="lg:col-span-7">
            <BookImage
              src={MEDIA_ASSETS.bonusBundle}
              alt="Pacote com os cinco bônus digitais do Vizinho em Paz"
              wrapperClassName="w-full"
              className="drop-shadow-[0_14px_24px_rgba(8,58,58,0.14)]"
            />
            <div className="mt-8 flex justify-center">
              <a
                href="#plano-completo"
                className="inline-flex min-h-[56px] w-full max-w-md items-center justify-center gap-2 rounded-xl bg-sun-400 px-5 py-3.5 text-center text-[16px] font-bold text-petrol-950 whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:bg-sun-300 active:scale-[0.98] active:translate-y-0 sm:text-[17px]"
              >
                <span>Quero o plano com os bônus</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
