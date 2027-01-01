import { PawPrint } from 'lucide-react';
import { SUPPORT_INFO } from '../config/salesConfig';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/15 bg-petrol-900">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="inline-flex items-center gap-2 font-display text-[16px] font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 sm:text-lg"
        >
          <PawPrint
            className="h-5 w-5 shrink-0 text-sun-400"
            aria-hidden="true"
          />
          <span>{SUPPORT_INFO.brandName}</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-white/85"
        >
          <a
            href="#como-funciona"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-sun-400 hover:underline underline-offset-4"
          >
            Como funciona
          </a>
          <a
            href="#bonus"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-sun-400 hover:underline underline-offset-4"
          >
            Bônus
          </a>
          <a
            href="#duvidas"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-sun-400 hover:underline underline-offset-4"
          >
            Dúvidas
          </a>
        </nav>

        <a
          href="#planos"
          className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-sun-400 px-3 py-1.5 text-[13px] font-bold text-petrol-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-sun-300 active:translate-y-0 sm:min-h-[40px] sm:px-4 sm:text-[14px]"
        >
          Começar treino
        </a>
      </div>
    </header>
  );
}
