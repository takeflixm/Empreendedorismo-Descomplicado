import {
  AiBudgetTier,
  AiDirectorRecommendation,
  AiGoalId,
  AiPromptRequest,
  BudgetLineItem,
  InitialBudgetSummary,
} from '../types/course';
import { formatCurrencyBRL } from './courseEngine';

export const DEFAULT_BONUS_BUDGET_ITEMS: BudgetLineItem[] = [
  {
    id: 'b-capex-1',
    name: 'Registro de domínio (.com.br) e e-mail profissional',
    category: 'capex',
    amount: 120,
    priority: 'essencial',
  },
  {
    id: 'b-capex-2',
    name: 'Equipamento mínimo / kit inicial de operação',
    category: 'capex',
    amount: 1400,
    priority: 'essencial',
  },
  {
    id: 'b-capex-3',
    name: 'Reforma estética ou iluminação de estúdio avançada',
    category: 'capex',
    amount: 1800,
    priority: 'adiavel',
  },
  {
    id: 'b-fixed-1',
    name: 'Contabilidade / MEI / impostos mensais',
    category: 'fixed',
    amount: 280,
    priority: 'essencial',
  },
  {
    id: 'b-fixed-2',
    name: 'Ferramentas digitais e internet',
    category: 'fixed',
    amount: 220,
    priority: 'essencial',
  },
  {
    id: 'b-fixed-3',
    name: 'Aluguel ou espaço compartilhado (coworking/sala)',
    category: 'fixed',
    amount: 900,
    priority: 'essencial',
  },
  {
    id: 'b-sm-1',
    name: 'Abertura formal / taxas iniciais / contrato padrão',
    category: 'services_marketing',
    amount: 350,
    priority: 'essencial',
  },
  {
    id: 'b-sm-2',
    name: 'Identidade visual essencial + materiais de lançamento',
    category: 'services_marketing',
    amount: 450,
    priority: 'essencial',
  },
  {
    id: 'b-sm-3',
    name: 'Verba de testes em anúncios no lançamento',
    category: 'services_marketing',
    amount: 600,
    priority: 'adiavel',
  },
];

export const BUDGET_CATEGORY_LABELS = {
  capex: 'Custos Iniciais (CAPEX)',
  fixed: 'Custos Fixos Mensais',
  services_marketing: 'Serviços / Marketing',
} as const;

export function calculateInitialBudgetSummary(
  items: BudgetLineItem[]
): InitialBudgetSummary {
  const safeAmount = (n: number) => Math.max(0, Number(n) || 0);

  const essentialCapexTotal = items
    .filter((i) => i.category === 'capex' && i.priority === 'essencial')
    .reduce((acc, i) => acc + safeAmount(i.amount), 0);

  const essentialServicesMarketingTotal = items
    .filter((i) => i.category === 'services_marketing' && i.priority === 'essencial')
    .reduce((acc, i) => acc + safeAmount(i.amount), 0);

  const essentialOpenTotal = essentialCapexTotal + essentialServicesMarketingTotal;

  const monthlyFixedEssential = items
    .filter((i) => i.category === 'fixed' && i.priority === 'essencial')
    .reduce((acc, i) => acc + safeAmount(i.amount), 0);

  const monthlyFixedOptional = items
    .filter((i) => i.category === 'fixed' && i.priority === 'adiavel')
    .reduce((acc, i) => acc + safeAmount(i.amount), 0);

  const monthlyFixedTotal = monthlyFixedEssential + monthlyFixedOptional;

  const postponedTotal = items
    .filter((i) => i.priority === 'adiavel')
    .reduce((acc, i) => acc + safeAmount(i.amount), 0);

  const suggestedWorkingCapital = monthlyFixedEssential * 3;
  const totalInitialCashNeeded = essentialOpenTotal + suggestedWorkingCapital;

  return {
    essentialOpenTotal,
    essentialCapexTotal,
    essentialServicesMarketingTotal,
    postponedTotal,
    monthlyFixedEssential,
    monthlyFixedOptional,
    monthlyFixedTotal,
    suggestedWorkingCapital,
    totalInitialCashNeeded,
  };
}

export function exportBudgetToCsv(
  items: BudgetLineItem[],
  summary: InitialBudgetSummary
): string {
  const escapeCsv = (value: string) => `"${value.replace(/"/g, '""')}"`;

  const header = ['Categoria', 'Item', 'Prioridade', 'Valor (BRL)'].join(';');
  const rows = items.map((item) =>
    [
      escapeCsv(BUDGET_CATEGORY_LABELS[item.category]),
      escapeCsv(item.name || 'Item sem nome'),
      escapeCsv(item.priority === 'essencial' ? 'Essencial agora' : 'Pode esperar'),
      Math.max(0, Number(item.amount) || 0).toFixed(2).replace('.', ','),
    ].join(';')
  );

  const summaryRows = [
    '',
    ['Resumo Executivo', '', '', ''].join(';'),
    ['Total Essencial para Abrir (CAPEX + Serviços/Marketing)', '', '', summary.essentialOpenTotal.toFixed(2).replace('.', ',')].join(';'),
    ['Custo Fixo Mensal sem Vendas (Essencial)', '', '', summary.monthlyFixedEssential.toFixed(2).replace('.', ',')].join(';'),
    ['Capital de Giro Sugerido (3x Custo Fixo)', '', '', summary.suggestedWorkingCapital.toFixed(2).replace('.', ',')].join(';'),
    ['Caixa Inicial Recomendado (Abrir + 3 meses de Giro)', '', '', summary.totalInitialCashNeeded.toFixed(2).replace('.', ',')].join(';'),
    ['Economia ao Adiar Itens "Pode esperar"', '', '', summary.postponedTotal.toFixed(2).replace('.', ',')].join(';'),
  ];

  return '\uFEFF' + [header, ...rows, ...summaryRows].join('\n');
}

export function formatBudgetSummaryText(
  items: BudgetLineItem[],
  summary: InitialBudgetSummary,
  businessName?: string
): string {
  const title = businessName?.trim()
    ? `SIMULADOR DE ORÇAMENTO INICIAL — ${businessName.trim()}`
    : 'SIMULADOR DE ORÇAMENTO INICIAL';

  const essentialItems = items
    .filter((i) => i.priority === 'essencial')
    .map(
      (i) =>
        `- [${BUDGET_CATEGORY_LABELS[i.category]}] ${i.name}: ${formatCurrencyBRL(i.amount)}`
    )
    .join('\n');

  const postponedItems = items
    .filter((i) => i.priority === 'adiavel')
    .map(
      (i) =>
        `- [${BUDGET_CATEGORY_LABELS[i.category]}] ${i.name}: ${formatCurrencyBRL(i.amount)}`
    )
    .join('\n');

  return [
    title,
    '',
    `• Total Essencial para Abrir: ${formatCurrencyBRL(summary.essentialOpenTotal)}`,
    `• Custo Fixo Mensal sem Vendas: ${formatCurrencyBRL(summary.monthlyFixedEssential)}`,
    `• Capital de Giro Sugerido (3x fixo): ${formatCurrencyBRL(summary.suggestedWorkingCapital)}`,
    `• Caixa Inicial Recomendado: ${formatCurrencyBRL(summary.totalInitialCashNeeded)}`,
    `• Economia ao adiar itens opcionais: ${formatCurrencyBRL(summary.postponedTotal)}`,
    '',
    'ITENS ESSENCIAIS AGORA:',
    essentialItems || '- Nenhum item essencial cadastrado.',
    '',
    'ITENS QUE PODEM ESPERAR:',
    postponedItems || '- Nenhum item marcado como adiável.',
  ].join('\n');
}

export const AI_GOAL_OPTIONS: { id: AiGoalId; label: string; hint: string }[] = [
  {
    id: 'naming_branding',
    label: 'Criar nome e identidade visual',
    hint: 'Sugestões de nome, tom de voz e paleta inicial',
  },
  {
    id: 'validate_idea_persona',
    label: 'Validar ideia e persona',
    hint: 'Dores do cliente, objeções e proposta de valor',
  },
  {
    id: 'instagram_content',
    label: 'Plano de conteúdo no Instagram',
    hint: 'Calendário enxuto de Reels, carrosséis e Stories',
  },
  {
    id: 'whatsapp_sales',
    label: 'Roteiro de vendas no WhatsApp',
    hint: 'Abordagem consultiva, quebra de objeções e fechamento',
  },
  {
    id: 'design_mvp',
    label: 'Desenhar MVP',
    hint: 'Versão enxuta para testar demanda gastando pouco',
  },
  {
    id: 'pricing_calc',
    label: 'Calcular precificação',
    hint: 'Estrutura de preço, margem de contribuição e pacotes',
  },
];

export const AI_BUDGET_OPTIONS: { id: AiBudgetTier; label: string; detail: string }[] = [
  { id: 'zero', label: 'R$ 0 (Só gratuito)', detail: 'Planos gratuitos sem cartão' },
  { id: 'baixo', label: 'Até R$ 100/mês', detail: '1 assinatura essencial + gratuitas' },
  { id: 'moderado', label: 'R$ 100 a R$ 300/mês', detail: 'Stack enxuto para ganhar velocidade' },
];

export function generateBeginnerAiRecommendation(
  request: AiPromptRequest
): AiDirectorRecommendation {
  const niche = request.businessNiche.trim() || 'seu ramo de negócio';
  const brandRef = request.businessName?.trim()
    ? ` chamado "${request.businessName.trim()}"`
    : '';
  const budgetLabel =
    request.budgetTier === 'zero'
      ? 'orçamento zero (apenas ferramentas gratuitas)'
      : request.budgetTier === 'baixo'
      ? 'orçamento enxuto de até R$ 100/mês'
      : 'orçamento moderado de R$ 100 a R$ 300/mês';

  switch (request.goalId) {
    case 'naming_branding':
      return {
        goalLabel: 'Criar nome e identidade visual',
        primaryTool:
          request.budgetTier === 'zero'
            ? 'Gemini ou ChatGPT (plano gratuito) + Canva Free'
            : 'ChatGPT Plus ou Gemini + Canva Pro (30 dias grátis / R$ 35/mês)',
        supportingTools: ['Registro.br (consulta de domínio)', 'Busca de Marcas INPI (gratuito)'],
        costSummary:
          request.budgetTier === 'zero'
            ? 'R$ 0/mês — tudo resolvido nos planos gratuitos.'
            : 'Até R$ 35/mês apenas se optar pelo Canva Pro para exportar marca em SVG.',
        whyThisChoice:
          'Você gera opções de nome com foco em pronúncia fácil, valida na hora no Registro.br e no INPI e monta um kit visual limpo no Canva sem contratar agência cara no dia zero.',
        nextSteps: [
          'Rode o prompt abaixo e selecione os 3 nomes mais fáceis de pronunciar.',
          'Consulte disponibilidade do .com.br no Registro.br e pesquise no INPI antes de criar o Instagram.',
          'Defina 2 cores e 2 fontes no Canva Free para usar em todas as peças.',
        ],
        prompt: `Atue como um estrategista de marca e naming sênior. Estou criando um negócio${brandRef} no ramo de "${niche}", operando com ${budgetLabel}.\n\nQuero:\n1. 10 sugestões de nomes curtos (1 a 2 palavras), fáceis de pronunciar em português e fáceis de digitar sem erro.\n2. Para os 3 melhores nomes, crie uma frase de posicionamento (tagline) de até 8 palavras.\n3. Defina o tom de voz da marca (como ela fala no WhatsApp e nas redes sociais) com 3 exemplos de frases "do jeito certo" vs "do jeito errado".\n4. Sugira uma paleta com 3 cores em HEX (fundo claro, cor principal forte e cor de destaque) e 2 fontes gratuitas do Google Fonts / Canva.`,
      };

    case 'validate_idea_persona':
      return {
        goalLabel: 'Validar ideia e persona',
        primaryTool:
          request.budgetTier === 'zero'
            ? 'Claude ou ChatGPT (plano gratuito) + Google Forms'
            : 'Claude / ChatGPT + Tally.so (formulários gratuitos e visuais)',
        supportingTools: ['Google Trends (gratuito)', '5 entrevistas rápidas pelo WhatsApp'],
        costSummary:
          request.budgetTier === 'zero'
            ? 'R$ 0/mês — validação completa sem gastar nada.'
            : 'R$ 0 a R$ 100/mês (mantenha a verba para pequenos testes de anúncio se quiser).',
        whyThisChoice:
          'A IA ajuda a estruturar hipóteses claras e roteiros de entrevista sem viés, enquanto o formulário gratuito permite testar se pessoas reais realmente têm a dor.',
        nextSteps: [
          'Use o prompt para mapear dores reais, objeções e perguntas de entrevista.',
          'Envie o formulário ou faça 5 conversas de 10 minutos com possíveis clientes sem tentar vender logo de cara.',
          'Ajuste sua proposta de valor no Business Model Canvas com as palavras exatas que eles usaram.',
        ],
        prompt: `Atue como especialista em validação de negócios enxutos (Metodologia Startup Enxuta e Business Model Canvas). Meu negócio${brandRef} atua no ramo de "${niche}" com ${budgetLabel}.\n\nMe entregue:\n1. Perfil detalhado da Persona ideal (rotina, maior dor urgente, o que já tentou antes sem sucesso e o que mais teme ao comprar).\n2. As 5 principais objeções que fariam essa pessoa NÃO comprar de mim no começo e como responder cada uma.\n3. Um roteiro de 6 perguntas abertas (sem induzir respostas) para eu entrevistar 5 clientes potenciais pelo WhatsApp ou formulário.\n4. Uma hipótese clara de Proposta de Valor em 1 frase: "Ajudamos [quem] a [resolver o quê] sem [dor atual]".`,
      };

    case 'instagram_content':
      return {
        goalLabel: 'Plano de conteúdo no Instagram',
        primaryTool:
          request.budgetTier === 'zero'
            ? 'ChatGPT / Gemini (gratuito) + CapCut Free + Canva Free'
            : 'ChatGPT / Gemini + CapCut + Canva Pro',
        supportingTools: ['Meta Business Suite (agendamento gratuito)', 'Linktree Free (bio)'],
        costSummary:
          request.budgetTier === 'zero'
            ? 'R$ 0/mês — roteiro, design, edição e agendamento 100% gratuitos.'
            : 'Entre R$ 35 e R$ 100/mês se usar recursos extras de edição ou assinatura de IA.',
        whyThisChoice:
          'Permite manter constância semanal com um calendário enxuto de 3 posts por semana focados em atração e conversão, sem precisar gravar todos os dias.',
        nextSteps: [
          'Gere o plano de 2 semanas com o prompt abaixo.',
          'Grave ou monte os 3 primeiros conteúdos em um único bloco de 90 minutos.',
          'Agende gratuitamente pelo Meta Business Suite com chamada clara para o link da bio ou WhatsApp.',
        ],
        prompt: `Atue como estrategista de conteúdo e Relações Públicas focado em conversão no Instagram para negócios iniciantes. Ramo: "${niche}"${brandRef ? ` (${brandRef.trim()})` : ''}. Orçamento: ${budgetLabel}.\n\nCrie um plano enxuto para 14 dias (apenas 3 posts por semana para ser realista):\n1. 3 ideias de Reels curtos (até 40s) com gancho dos primeiros 3 segundos, roteiro falado simples e CTA.\n2. 3 ideias de Carrosséis educativos (capa + 5 slides diretos + slide final de conversão).\n3. 4 ideias de Stories de bastidores que geram conversa no Direct / WhatsApp.\n4. Uma sugestão limpa de Bio em 3 linhas comunicando o que vendo, para quem e o próximo passo.`,
      };

    case 'whatsapp_sales':
      return {
        goalLabel: 'Roteiro de vendas no WhatsApp',
        primaryTool:
          request.budgetTier === 'zero'
            ? 'WhatsApp Business (gratuito) + ChatGPT ou Claude (gratuito)'
            : 'WhatsApp Business + ChatGPT / Claude + Planilha CRM no Google Sheets',
        supportingTools: ['Respostas Rápidas do WhatsApp Business', 'Link de pagamento Pix / Hotmart / checkout'],
        costSummary:
          request.budgetTier === 'zero'
            ? 'R$ 0/mês — WhatsApp Business e mensagens rápidas já vêm de graça.'
            : 'R$ 0 a R$ 90/mês caso adicione CRM leve ou assinatura de IA.',
        whyThisChoice:
          'Para quem tem pouca verba, vender 1-a-1 no WhatsApp gera caixa rápido e ensina exatamente quais dúvidas travam o cliente antes de investir em automações.',
        nextSteps: [
          'Cadastre as 4 mensagens geradas pelo prompt nas "Respostas Rápidas" do WhatsApp Business.',
          'Sempre finalize cada mensagem com 1 pergunta simples para não deixar a conversa morrer.',
          'Envie o link direto de pagamento com orientação de 1 linha para reduzir atrito.',
        ],
        prompt: `Atue como especialista em vendas consultivas pelo WhatsApp para pequenas empresas. Meu negócio${brandRef} é do ramo de "${niche}" e opera com ${budgetLabel}.\n\nCrie um kit prático de atendimento comercial com mensagens curtas, humanas e sem parecer robô:\n1. Mensagem de boas-vindas e diagnóstico rápido (máximo 3 linhas + 1 pergunta).\n2. Explicação clara da oferta focada no benefício principal (e não só características).\n3. Respostas prontas para 3 objeções clássicas: "tá caro", "vou pensar e te aviso" e "não tenho tempo agora".\n4. Mensagem educada de follow-up para enviar 48 horas depois a quem visualizou e não respondeu.`,
      };

    case 'design_mvp':
      return {
        goalLabel: 'Desenhar MVP',
        primaryTool:
          request.budgetTier === 'zero'
            ? 'Notion Free + Google Forms / WhatsApp + ChatGPT Free'
            : request.budgetTier === 'baixo'
            ? 'Notion / Tally + Carrd.co (landing page barata) + ChatGPT'
            : 'Framer / Carrd + Tally + ChatGPT / Claude',
        supportingTools: ['Pix / link de pagamento simples', 'Planilha de feedback dos primeiros 10 clientes'],
        costSummary:
          request.budgetTier === 'zero'
            ? 'R$ 0/mês — você valida o MVP manualmente antes de pagar software ou estoque.'
            : 'R$ 50 a R$ 150/mês caso queira publicar uma página de captura dedicada.',
        whyThisChoice:
          'Inspirado em "A Startup Enxuta", esse combo permite testar a entrega principal em menos de 7 dias sem construir estrutura pesada antes da primeira venda paga.',
        nextSteps: [
          'Use o prompt para cortar 70% das funcionalidades ou variações que não são obrigatórias no dia 1.',
          'Defina uma meta objetiva (ex.: 5 vendas pagas em 10 dias) para validar o MVP.',
          'Colete feedback direto de quem comprou antes de investir no próximo nível.',
        ],
        prompt: `Atue como mentor de Produto Mínimo Viável (MVP - Eric Ries). Quero lançar um negócio${brandRef} no ramo de "${niche}" com ${budgetLabel}.\n\nMe ajude a desenhar um MVP que possa ir para a rua em 7 dias:\n1. Qual é a versão mais simples e barata do produto/serviço que já resolve o problema real e pode ser vendida hoje?\n2. Liste 5 coisas que devo DEIXAR DE FORA nesta primeira versão para não perder tempo e dinheiro.\n3. Monte um plano de teste de 7 dias para conseguir os primeiros 5 clientes pagantes.\n4. Qual métrica única prova que o MVP funcionou antes de eu investir mais capital?`,
      };

    case 'pricing_calc':
      return {
        goalLabel: 'Calcular precificação',
        primaryTool:
          request.budgetTier === 'zero'
            ? 'Google Planilhas (gratuito) + ChatGPT / Gemini (gratuito)'
            : 'Google Planilhas + ChatGPT / Claude + Simulador de Orçamento do curso',
        supportingTools: ['Tabela de taxas do cartão / plataforma', 'Pesquisa rápida de 3 concorrentes'],
        costSummary:
          request.budgetTier === 'zero'
            ? 'R$ 0/mês — planilha na nuvem e apoio de IA gratuitos.'
            : 'R$ 0 a R$ 100/mês (não precisa comprar ERP caro no início).',
        whyThisChoice:
          'Combina raciocínio de margem de contribuição e ponto de equilíbrio em planilha aberta para você nunca vender no prejuízo por copiar o preço do concorrente.',
        nextSteps: [
          'Preencha primeiro a Aba "Simulador de Orçamento Inicial" aqui do curso.',
          'Rode o prompt informando seus custos variáveis reais por venda (insumos, taxas, frete, imposto).',
          'Teste 2 ou 3 faixas de preço comparando quantas vendas precisa fazer por mês para empatar.',
        ],
        prompt: `Atue como consultor financeiro para pequenos negócios. Meu negócio${brandRef} é do ramo de "${niche}" e opera com ${budgetLabel}.\n\nMe ajude a montar uma estrutura clara de precificação:\n1. Liste todos os custos variáveis ocultos comuns no ramo de "${niche}" que iniciantes costumam esquecer (taxas, perdas, embalagem, imposto, hora trabalhada).\n2. Proponha 3 formatos de oferta para aumentar o ticket médio (Ex.: Oferta de Entrada, Oferta Principal e Pacote Completo/Recorrente).\n3. Explique uma fórmula simples de margem de contribuição e ponto de equilíbrio aplicada a um exemplo numérico realista do meu ramo.\n4. Dê 3 dicas práticas para defender o preço diante do cliente sem cair na guerra de descontos.`,
      };
  }
}
