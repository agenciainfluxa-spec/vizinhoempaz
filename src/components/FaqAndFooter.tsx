import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SUPPORT_INFO } from '../config/salesConfig';

export function FaqAndFooter() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      <section id="duvidas" className="bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-petrol-900">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-[18px] leading-[1.65] text-ink-muted">
            Respostas rápidas sobre acesso, rotina e seus direitos.
          </p>

          <div className="mt-10 divide-y divide-hairline rounded-2xl border border-hairline bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleFaq(item.id)}
                    className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-150 hover:bg-petrol-50/50 sm:px-7"
                  >
                    <span className="font-display text-[18px] font-semibold leading-snug text-petrol-900 sm:text-[19px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-petrol-700 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="animate-panel-enter px-5 pb-6 pt-0 text-[18px] leading-[1.65] text-ink-muted sm:px-7"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-petrol-950 pb-28 pt-14 text-white/90 md:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-extrabold tracking-tight text-white">
                {SUPPORT_INFO.brandName}
              </p>
              <p className="mt-3 max-w-sm text-[17px] leading-[1.6] text-white/80">
                Guia digital com plano de 21 dias para tutores de apartamento.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-[16px] font-semibold text-white">Seções</p>
              <ul className="mt-3 space-y-2.5 text-[16px] text-white/80">
                <li>
                  <a href="#como-funciona" className="hover:text-sun-400 transition-colors">
                    Como funciona
                  </a>
                </li>
                <li>
                  <a href="#bonus" className="hover:text-sun-400 transition-colors">
                    Bônus
                  </a>
                </li>
                <li>
                  <a href="#planos" className="hover:text-sun-400 transition-colors">
                    Planos
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[16px] font-semibold text-white">Atendimento</p>
              <p className="mt-3 text-[16px] leading-[1.6] text-white/80">
                Dúvidas ou cancelamento em até 7 dias:
              </p>
              <a
                href={`mailto:${SUPPORT_INFO.contactEmail}`}
                className="mt-1.5 inline-block text-[16px] font-medium text-sun-400 underline underline-offset-4 hover:text-sun-300"
              >
                {SUPPORT_INFO.contactEmail}
              </a>
            </div>
          </div>

          <div className="mt-8 space-y-3 text-[16px] leading-[1.65] text-white/80">
            <p>
              <strong className="font-semibold text-white">
                Aviso importante:
              </strong>{' '}
              este material é educativo e não substitui avaliação ou
              acompanhamento de um médico-veterinário.
            </p>
            <p>
              <strong className="font-semibold text-white">
                7 dias para desistir:
              </strong>{' '}
              compras pela internet têm direito de desistência em até 7 dias
              corridos, conforme a lei de defesa do consumidor.
            </p>
            <p className="pt-2 text-[15px] text-white/65">
              © {SUPPORT_INFO.copyrightYear} {SUPPORT_INFO.brandName}. Todos os
              direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
