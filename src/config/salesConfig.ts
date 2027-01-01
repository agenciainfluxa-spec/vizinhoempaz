/**
 * Links oficiais de checkout (Kirvano).
 */
export const linkBasico =
  'https://pay.kirvano.com/463936b2-a9f5-4ee4-b149-bc09e283b8bb';
export const linkCompleto =
  'https://pay.kirvano.com/5c059ad0-6ec4-42e5-8144-a1519c03c4d9';

/**
 * Mude para `false` para esconder a seção inteira de depoimentos com uma única alteração.
 */
export const MOSTRAR_DEPOIMENTOS = true;

/**
 * CONFIGURAÇÃO FÁCIL DE EDITAR — "Vizinho em Paz"
 */
export const CHECKOUT_URLS = {
  basico: linkBasico,
  completo: linkCompleto,
} as const;

/**
 * Preserva parâmetros UTM da URL atual no link de checkout para rastreamento de anúncios.
 */
export function buildCheckoutUrl(baseUrl: string): string {
  if (typeof window === 'undefined' || !baseUrl.startsWith('http')) {
    return baseUrl;
  }
  try {
    const targetUrl = new URL(baseUrl);
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach((value, key) => {
      if (key.toLowerCase().startsWith('utm_') && !targetUrl.searchParams.has(key)) {
        targetUrl.searchParams.set(key, value);
      }
    });
    return targetUrl.toString();
  } catch {
    return baseUrl;
  }
}

export const SUPPORT_INFO = {
  brandName: 'Vizinho em Paz',
  contactEmail: 'contato@seudominio.com.br',
  copyrightYear: 2026,
} as const;

export const MEDIA_ASSETS = {
  heroCollection: '/assets/crops/hero_collection_v3.png',
  bonusBundle: '/assets/crops/bonus_bundle_clean.png',
  modules: {
    m1: '/assets/crops/mod_1_clean.png',
    m2: '/assets/crops/mod_2_clean.png',
    m3: '/assets/crops/mod_3_clean.png',
    m4: '/assets/crops/mod_4_clean.png',
  },
  bonuses: {
    b1: '/assets/crops/bonus_1.png',
    b2: '/assets/crops/bonus_2.png',
    b3: '/assets/crops/bonus_3.png',
    b4: '/assets/crops/bonus_4.png',
    b5: '/assets/crops/bonus_5.png',
  },
} as const;

export interface IdentificationItem {
  id: string;
  label: string;
  detail: string;
}

export const IDENTIFICATION_ITEMS: IdentificationItem[] = [
  {
    id: 'door-bark',
    label: 'Ele late ou chora assim que a porta fecha.',
    detail: 'Mesmo depois de brincar ou passear.',
  },
  {
    id: 'neighbor-complaint',
    label: 'O vizinho ou o síndico já reclamou.',
    detail: 'Sair de casa virou motivo de tensão.',
  },
  {
    id: 'leaving-guilt',
    label: 'Você sai para trabalhar com aperto no peito.',
    detail: 'E passa o dia preocupado com o celular.',
  },
  {
    id: 'tried-already',
    label: 'TV ligada e bronca não mudaram a rotina.',
    detail: 'Você já tentou resolver, mas nada durou.',
  },
  {
    id: 'scratch-door',
    label: 'Ele te segue assim que ouve as chaves.',
    detail: 'Fica agitado antes mesmo da sua saída.',
  },
  {
    id: 'work-outside',
    label: 'Você trabalha fora e tem pouco tempo.',
    detail: 'Precisa de passos simples que caibam no seu dia.',
  },
];

export interface PrincipleStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: PrincipleStep[] = [
  {
    number: '01',
    title: 'Entenda o gatilho',
    description:
      'Latido na solidão costuma ser insegurança, não teimosia. Ver o motivo certo evita erros.',
  },
  {
    number: '02',
    title: 'Prepare a casa',
    description:
      'Ajustes simples na rotina e no cantinho reduzem a agitação antes de você pegar as chaves.',
  },
  {
    number: '03',
    title: 'Treine sem punição',
    description:
      'Sem bronca nem acessórios aversivos. Seu cão aprende aos poucos que você sai e volta.',
  },
  {
    number: '04',
    title: 'Acompanhe no diário',
    description:
      'Use o checklist e anote o tempo de calma. Assim você sabe quando avançar ou repetir.',
  },
];

export interface WeekTimelineItem {
  id: 'semana-1' | 'semana-2' | 'semana-3';
  shortLabel: string;
  title: string;
  subtitle: string;
  focus: string;
  dailyPractice: string[];
  whatToWatch: string;
}

export const WEEK_TIMELINE: WeekTimelineItem[] = [
  {
    id: 'semana-1',
    shortLabel: 'Semana 1',
    title: 'Base calma e sinais de saída',
    subtitle: 'Dias 1 a 7',
    focus:
      'Quebrar a associação imediata entre chaves, sapato e separação. Preparar um canto tranquilo.',
    dailyPractice: [
      'Escolher um lugar longe da porta de entrada.',
      'Treinar sinais de saída sem ir embora.',
      'Fazer pausas curtas em outro cômodo.',
      'Anotar os horários de maior agitação.',
    ],
    whatToWatch:
      'O foco agora é evitar o alerta antes da porta fechar, não deixar horas sozinho.',
  },
  {
    id: 'semana-2',
    shortLabel: 'Semana 2',
    title: 'Ausências curtas e graduais',
    subtitle: 'Dias 8 a 14',
    focus:
      'Passar para saídas rápidas pela porta principal. Aumentar o tempo só quando ele ficar bem.',
    dailyPractice: [
      'Saídas curtas com volta calma.',
      'Atividades de farejar e lamber na partida.',
      'Variar o tempo das ausências no dia a dia.',
      'Recuar um passo se houver desconforto forte.',
    ],
    whatToWatch:
      'Dias mais difíceis acontecem. Se precisar, repita o passo anterior sem pressa.',
  },
  {
    id: 'semana-3',
    shortLabel: 'Semana 3',
    title: 'Rotina real de apartamento',
    subtitle: 'Dias 15 a 21',
    focus:
      'Encaixar o treino no horário de trabalho e nos barulhos do corredor. Criar hábito de longo prazo.',
    dailyPractice: [
      'Aplicar a rotina antes de sair para trabalhar.',
      'Ajustar o manejo de elevador, passos e campainha.',
      'Manter práticas curtas nos fins de semana.',
      'Revisar o diário para definir próximos passos.',
    ],
    whatToWatch:
      'Cada cão tem seu ritmo. Você sai com um método claro para seguir evoluindo.',
  },
];

export interface ModuleItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  lessons: string[];
}

export const MODULES: ModuleItem[] = [
  {
    id: 'modulo-1',
    number: 'Módulo 1',
    title: 'Por que ele chora',
    summary: 'A causa dos latidos e por que bronca atrapalha.',
    image: MEDIA_ASSETS.modules.m1,
    imageAlt: 'Capa do Módulo 1: Por que ele chora',
    lessons: [
      'Diferença entre tédio, alerta e desconforto ao ficar só.',
      'Como o cão percebe que você vai sair.',
      'Erros comuns que aumentam a agitação.',
      'Por que a culpa não ajuda você nem seu cão.',
    ],
  },
  {
    id: 'modulo-2',
    number: 'Módulo 2',
    title: 'Casa e rotina preparadas',
    summary: 'Ajustes simples para um apartamento mais calmo.',
    image: MEDIA_ASSETS.modules.m2,
    imageAlt: 'Capa do Módulo 2: Casa e rotina',
    lessons: [
      'Melhor espaço para ele descansar longe da porta.',
      'Rotina pré-saída para quem sai cedo.',
      'Quando usar som de fundo e bloqueio visual.',
      'Itens seguros para deixar por perto.',
    ],
  },
  {
    id: 'modulo-3',
    number: 'Módulo 3',
    title: 'Plano de 21 dias',
    summary: 'Dia a dia com checklist e diário de treino.',
    image: MEDIA_ASSETS.modules.m3,
    imageAlt: 'Capa do Módulo 3: Plano de 21 dias',
    lessons: [
      'Roteiro prático dividido em 3 semanas.',
      'Como medir cada pausa sem forçar o limite.',
      'Checklist rápido antes de sair.',
      'Diário simples para acompanhar a evolução.',
    ],
  },
  {
    id: 'modulo-4',
    number: 'Módulo 4',
    title: 'Manter o progresso',
    summary: 'O que fazer em feriados, mudanças e recaídas.',
    image: MEDIA_ASSETS.modules.m4,
    imageAlt: 'Capa do Módulo 4: Manter o progresso',
    lessons: [
      'Como agir se os latidos voltarem.',
      'Adaptação para feriados e viagens.',
      'Hábitos rápidos para manter o ritmo.',
      'Quando buscar veterinário ou especialista.',
    ],
  },
  {
    id: 'modulo-5',
    number: 'Módulo 5',
    title: 'Diário e checklist',
    summary: 'Modelos práticos para registrar evoluções e conferir a saída.',
    image: MEDIA_ASSETS.modules.m3,
    imageAlt: 'Capa do Módulo 5: Diário e checklist',
    lessons: [
      'Diário diário para acompanhar o tempo de calma.',
      'Checklist rápido de preparação antes de sair.',
      'Espaço para anotar horários de maior agitação.',
      'Revisão semanal para decidir quando avançar.',
    ],
  },
];

export interface BonusItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const BONUSES: BonusItem[] = [
  {
    id: 'bonus-1',
    number: 'Bônus 1',
    title: 'Mensagens para vizinho e síndico',
    description:
      'Textos prontos para avisar que você iniciou o treino e evitar conflito.',
    image: MEDIA_ASSETS.bonuses.b1,
    imageAlt: 'Capa do Bônus 1: Recado para o vizinho',
  },
  {
    id: 'bonus-2',
    number: 'Bônus 2',
    title: 'Brinquedos caseiros',
    description:
      'Ideias simples com toalha e papelão para gastar energia antes da saída.',
    image: MEDIA_ASSETS.bonuses.b2,
    imageAlt: 'Capa do Bônus 2: Brinquedos caseiros',
  },
  {
    id: 'bonus-3',
    number: 'Bônus 3',
    title: 'Saída em 10 minutos',
    description:
      'Sequência rápida para manhãs corridas sem pular o essencial.',
    image: MEDIA_ASSETS.bonuses.b3,
    imageAlt: 'Capa do Bônus 3: Saída em 10 minutos',
  },
  {
    id: 'bonus-4',
    number: 'Bônus 4',
    title: 'Quando ele começar a latir',
    description:
      'Cartão de emergência com o que fazer e o que evitar durante a crise.',
    image: MEDIA_ASSETS.bonuses.b4,
    imageAlt: 'Capa do Bônus 4: Cartão de emergência',
  },
  {
    id: 'bonus-5',
    number: 'Bônus 5',
    title: 'Sinais de alerta',
    description:
      'O que observar para saber quando procurar um veterinário.',
    image: MEDIA_ASSETS.bonuses.b5,
    imageAlt: 'Capa do Bônus 5: Sinais de alerta',
  },
];

export interface TestimonialSlot {
  id: string;
  label: string;
  hint: string;
}

export const TESTIMONIAL_IMAGES: string[] = [
  '/assets/aistudio/Conversa_no_WhatsApp_com_Marina_59e7b6fa.png',
  '/assets/aistudio/Conversa_sobre_dicas_para_c_es_no_WhatsApp_ca3b5c7f.png',
  '/assets/aistudio/Conversa_sobre_rotina_e_bem-estar_pet_f335b385.png',
  '/assets/aistudio/Conversa_tranquila_sobre_o_Vizinho_em_Paz_378070ab.png',
  '/assets/aistudio/Depoimento_feliz_no_WhatsApp_95f7a770.png',
  '/assets/aistudio/Conversa_no_WhatsApp_sobre_seguran_a_canina_a4ad5d4e.png',
  '/assets/aistudio/Conversa_sobre_o_Vizinho_em_Paz_f61b08e7.png',
];

/**
 * Espaços reservados exclusivamente para relatos reais enviados por tutores.
 * Não preencha com depoimentos inventados.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'relato-1',
    label: 'Relato real 01',
    hint: 'Espaço reservado para depoimento autorizado de um tutor sobre o plano.',
  },
  {
    id: 'relato-2',
    label: 'Relato real 02',
    hint: 'Espaço reservado para mensagem real de quem aplicou no apartamento.',
  },
  {
    id: 'relato-3',
    label: 'Relato real 03',
    hint: 'Espaço reservado para relato sobre a convivência com os vizinhos.',
  },
];

export interface PlanItem {
  id: 'basico' | 'completo';
  name: string;
  tagline: string;
  price: string;
  paymentNote: string;
  highlighted: boolean;
  ctaLabel: string;
  checkoutUrl: string;
  features: string[];
}

export const PLANS: PlanItem[] = [
  {
    id: 'basico',
    name: 'Plano Básico',
    tagline: 'Para começar o treino de 21 dias hoje.',
    price: 'R$ 9,90',
    paymentNote: 'Pagamento único · Acesso digital',
    highlighted: false,
    ctaLabel: 'Quero o plano básico',
    checkoutUrl: CHECKOUT_URLS.basico,
    features: [
      '5 módulos do Vizinho em Paz',
      'Plano passo a passo de 21 dias',
      'Módulo 5: Diário e checklist',
    ],
  },
  {
    id: 'completo',
    name: 'Plano Completo',
    tagline: 'O plano completo mais os 5 guias de apoio.',
    price: 'R$ 19,90',
    paymentNote: 'Pagamento único · Acesso digital',
    highlighted: true,
    ctaLabel: 'Quero o plano completo',
    checkoutUrl: CHECKOUT_URLS.completo,
    features: [
      'Tudo do Plano Básico (5 módulos)',
      'Módulo 5: Diário e checklist',
      'Bônus 1: Mensagens para vizinho e síndico',
      'Bônus 2: Brinquedos caseiros',
      'Bônus 3: Saída em 10 minutos',
      'Bônus 4: Quando ele começar a latir',
      'Bônus 5: Sinais de alerta',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-recebimento',
    question: 'Como recebo o material?',
    answer:
      'O acesso é 100% digital. Assim que o pagamento for confirmado, você recebe o link no seu e-mail para ler no celular, tablet ou computador.',
  },
  {
    id: 'faq-idade',
    question: 'Serve para filhotes e adultos?',
    answer:
      'Sim. A rotina previsível e as saídas graduais funcionam para qualquer idade. Você adapta o tempo ao ritmo do seu cão usando o diário.',
  },
  {
    id: 'faq-promessa',
    question: 'Garante que ele vai parar de latir?',
    answer:
      'Não prometemos fim dos latidos nem silêncio garantido. Cada cão reage no seu tempo. O guia entrega um método organizado e sem punição para ajudar seu cão a ficar melhor sozinho.',
  },
  {
    id: 'faq-punicao',
    question: 'Preciso dar bronca ou comprar itens caros?',
    answer:
      'Não. O treino evita punição e usa ideias simples com o que você já tem em casa, como toalhas e papelão.',
  },
  {
    id: 'faq-tempo',
    question: 'Trabalho fora o dia todo. Consigo fazer?',
    answer:
      'Sim. As práticas são curtas e cabem antes de sair, à noite ou nos fins de semana.',
  },
  {
    id: 'faq-garantia',
    question: 'Como funcionam os 7 dias para desistir?',
    answer:
      'Você tem 7 dias corridos após a compra para desistir e pedir o cancelamento, direto pela plataforma ou pelo nosso e-mail.',
  },
  {
    id: 'faq-vet',
    question: 'Substitui um veterinário?',
    answer:
      'Não. Este material é educativo e não substitui avaliação de um médico-veterinário ou comportamentalista, principalmente se houver dor, ferimentos ou sofrimento intenso.',
  },
];
