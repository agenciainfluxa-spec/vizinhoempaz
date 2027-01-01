import { useMemo, useState } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import {
  buildCheckoutUrl,
  PLANS,
  type PlanItem,
} from '../config/salesConfig';

export function PricingSection() {
  const [pendingConfigPlanId, setPendingConfigPlanId] = useState<string | null>(
    null,
  );

  const checkoutHrefs = useMemo(() => {
    const map: Record<string, string> = {};
    PLANS.forEach((plan) => {
      map[plan.id] = buildCheckoutUrl(plan.checkoutUrl);
    });
    return map;
  }, []);

  const handleCheckoutClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    plan: PlanItem,
  ) => {
    if (plan.checkoutUrl.startsWith('#configurar-')) {
      event.preventDefault();
      setPendingConfigPlanId((prev) => (prev === plan.id ? null : plan.id));
    }
  };

  return (
    <section
      id="planos"
      className="border-y border-hairline bg-white py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-tight tracking-tight text-petrol-900">
            Escolha o seu plano
          </h2>
          <p className="mt-4 text-[18px] leading-[1.65] text-ink-muted">
            Pagamento único e acesso digital. Escolha entre o plano básico ou o
            completo com os 5 guias extras.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 md:gap-8">
          {PLANS.map((plan) => {
            const isHighlighted = plan.highlighted;
            const showConfigNotice = pendingConfigPlanId === plan.id;
            const href = checkoutHrefs[plan.id] ?? plan.checkoutUrl;

            return (
              <article
                key={plan.id}
                id={`plano-${plan.id}`}
                className={`flex scroll-mt-24 flex-col justify-between rounded-2xl border p-6 transition-transform duration-150 hover:-translate-y-0.5 sm:p-8 ${
                  isHighlighted
                    ? 'border-petrol-900 bg-petrol-900 text-white shadow-lg'
                    : 'border-hairline bg-canvas text-ink'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className={`font-display text-2xl font-bold tracking-tight sm:text-[26px] ${
                        isHighlighted ? 'text-white' : 'text-petrol-900'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {isHighlighted && (
                      <span className="text-[15px] font-semibold text-sun-400">
                        Mais completo
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2.5 text-[18px] leading-[1.55] ${
                      isHighlighted ? 'text-white/85' : 'text-ink-muted'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-6 border-y border-current/15 py-5">
                    <p
                      className={`font-display text-[2.5rem] font-extrabold tracking-tight tabular-nums sm:text-[3rem] ${
                        isHighlighted ? 'text-sun-400' : 'text-petrol-900'
                      }`}
                    >
                      {plan.price}
                    </p>
                  </div>

                  <ul className="mt-7 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-3 text-[18px] leading-[1.5] ${
                          isHighlighted ? 'text-white/95' : 'text-ink'
                        }`}
                      >
                        <Check
                          className={`mt-1 h-5 w-5 shrink-0 ${
                            isHighlighted ? 'text-sun-400' : 'text-petrol-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <a
                    href={href}
                    onClick={(event) => handleCheckoutClick(event, plan)}
                    className={`inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-[16px] font-bold text-petrol-950 whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 sm:px-6 sm:text-[17px] ${
                      isHighlighted
                        ? 'bg-sun-400 hover:bg-sun-300'
                        : 'bg-sun-400 hover:bg-sun-300 ring-1 ring-petrol-900/15'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>

                  <p
                    className={`mt-2.5 text-center text-[13px] font-medium ${
                      isHighlighted ? 'text-white/75' : 'text-ink-muted'
                    }`}
                  >
                    {plan.paymentNote}
                  </p>

                  {showConfigNotice && (
                    <p
                      role="status"
                      className={`animate-panel-enter mt-3 rounded-lg p-3.5 text-[15px] leading-relaxed ${
                        isHighlighted
                          ? 'bg-white/10 text-white'
                          : 'bg-petrol-50 text-petrol-900'
                      }`}
                    >
                      Configure o link de checkout em{' '}
                      <code className="font-mono font-semibold">
                        CHECKOUT_URLS.{plan.id}
                      </code>{' '}
                      (<code className="font-mono">src/config/salesConfig.ts</code>).
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-xl border border-hairline bg-canvas px-6 py-5 text-center sm:flex-row sm:text-left">
          <ShieldCheck
            className="h-7 w-7 shrink-0 text-petrol-800"
            aria-hidden="true"
          />
          <p className="max-w-2xl text-[18px] leading-[1.6] text-ink-muted">
            <strong className="font-semibold text-petrol-900">
              7 dias para desistir:
            </strong>{' '}
            após comprar pela internet, você pode cancelar em até 7 dias corridos.
          </p>
        </div>
      </div>
    </section>
  );
}
