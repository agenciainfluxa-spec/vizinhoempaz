import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/salesConfig';
import { BookImage } from './BookImage';

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative w-full overflow-x-clip bg-petrol-900 text-white"
    >
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-[15px] font-semibold leading-snug text-sun-400 [text-wrap:balance] sm:text-[16px]">
              Plano de 21 dias para apartamento
            </p>

            <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
              Seu cachorro chora quando você sai? E o vizinho já reclamou?
            </h1>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#planos"
                className="inline-flex min-h-[56px] w-full max-w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-sun-400 px-6 py-3.5 text-center text-[17px] font-bold leading-snug text-petrol-950 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-sun-300 active:translate-y-0 sm:px-7 sm:text-[18px]"
              >
                <span>Quero começar o treino</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="w-full max-w-full">
              <BookImage
                src={MEDIA_ASSETS.heroCollection}
                alt="Coleção digital Vizinho em Paz com o guia principal e os cinco módulos de treinamento canino"
                loading="eager"
                wrapperClassName="w-full max-w-full"
                className="w-full max-w-full h-auto drop-shadow-[0_20px_32px_rgba(0,0,0,0.38)]"
              />
            </div>
            <p className="mt-4 text-center text-[15px] leading-relaxed text-white/85 [text-wrap:balance] sm:text-[16px]">
              5 módulos para treinar no seu ritmo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
