import {
  CourseModuleData,
  CourseProgressState,
  HotmartCopyBlock,
  StudentJourneyStep,
} from '../types/course';

export interface CourseReferenceItem {
  id: number;
  title: string;
  authorOrSource: string;
  phaseFocus: string;
  summary: string;
}

export const COURSE_REFERENCES: CourseReferenceItem[] = [
  {
    id: 1,
    title: 'Metodologia Empretec',
    authorOrSource: 'SEBRAE',
    phaseFocus: 'Base Comportamental & Fases 01–05',
    summary: 'Foco em comportamento empreendedor, busca de oportunidades, resiliência e gestão prática de negócios.',
  },
  {
    id: 2,
    title: 'Business Model Generation: Inovação em Modelos de Negócios',
    authorOrSource: 'OSTERWALDER, Alexander',
    phaseFocus: 'Fase 01 (Business Model Canvas)',
    summary: 'Base teórica essencial para estruturar os 9 blocos de geração, entrega e captura de valor.',
  },
  {
    id: 3,
    title: 'A Startup Enxuta',
    authorOrSource: 'RIES, Eric',
    phaseFocus: 'Fase 03 (MVP & Testes Rápidos)',
    summary: 'Leitura fundamental para construir o Produto Mínimo Viável (MVP), medir tração real e aprender gastando pouco.',
  },
  {
    id: 4,
    title: 'Marketing 4.0: Do Tradicional ao Digital',
    authorOrSource: 'KOTLER, Philip',
    phaseFocus: 'Fases 03 & 04 (Jornada & Go-to-Market)',
    summary: 'Estratégias de transição do tradicional ao digital, comunicação humana e jornada do consumidor nos 5 As.',
  },
  {
    id: 5,
    title: 'A Pergunta Definitiva 2.0',
    authorOrSource: 'REICHHELD, Fred',
    phaseFocus: 'Fase 05 (NPS & Lealdade)',
    summary: 'Métricas de satisfação (Net Promoter Score), retenção e lealdade do cliente para expansão sustentável.',
  },
];

export const CHECKPOINT_UNLOCK_THRESHOLD = 70;
export const MIN_REFLECTION_LENGTH = 15;

export const XP_RULES = {
  lesson: 30,
  reflection: 40,
  deliverable: 120,
  moduleCompletionBonus: 60,
} as const;

export const LAUNCH_CHECKLIST_ITEMS = [
  {
    id: 'lk-1',
    label: 'Definir data de abertura do carrinho e criar lista VIP de espera',
  },
  {
    id: 'lk-2',
    label: 'Publicar 3 conteúdos teaser mostrando bastidores e o problema resolvido',
  },
  {
    id: 'lk-3',
    label: 'Testar o link de pagamento (Hotmart, Pix ou loja) do início ao fim',
  },
  {
    id: 'lk-4',
    label: 'Configurar mensagens rápidas e catálogo no WhatsApp Business',
  },
  {
    id: 'lk-5',
    label: 'Acionar 5 microparceiros ou primeiros clientes para divulgação inicial',
  },
] as const;

export const COURSE_MODULES: CourseModuleData[] = [
  {
    id: 1,
    phaseLabel: 'Fase 01',
    title: 'Levantamento de Informações da Empresa',
    shortTitle: 'Validação e Canvas',
    objective:
      'Transformar uma ideia solta em um modelo de negócio claro, com nome protegido, nicho bem recortado, persona real e proposta de valor desenhada no Business Model Canvas.',
    theoreticalBase: 'Empretec (Sebrae) & Business Model Generation (Alexander Osterwalder)',
    deliverableTitle: 'Business Model Canvas + Checklist de Nome & INPI',
    deliverableDescription:
      'Preencha os blocos essenciais do seu modelo de negócio e valide a disponibilidade do nome no Registro.br e no INPI antes de gastar com logo.',
    estimatedTime: '45 min práticos',
    badge: {
      id: 'badge-m1',
      moduleId: 1,
      name: 'Arquiteto de Negócio',
      subtitle: 'Base validada e Canvas estruturado',
      criteria: 'Alcançar 70% da Fase 01 com reflexões e Canvas preenchidos',
    },
    lessons: [
      {
        id: 'm1-l1',
        title: 'Propósito e visão sem frase de parede',
        duration: '8 min',
        reference: 'Metodologia Empretec (Sebrae)',
        summary:
          'Propósito útil não é texto bonito para o rodapé do site: é o critério que guia suas decisões quando falta dinheiro ou tempo. No Empretec, negócios duradouros nascem de uma dor concreta que o fundador conhece de perto.',
        keyTakeaways: [
          'Defina qual dor real some da vida do cliente quando ele compra de você.',
          'Separe visão de 12 meses (meta alcançável) de sonho de 5 anos.',
          'Se ninguém reclamaria caso sua empresa sumisse amanhã, a proposta ainda está genérica.',
        ],
        practicalExample:
          'Em vez de "vender marmitas saudáveis", uma visão afiada é: "entregar almoço caseiro pronto em 4 minutos para jovens que trabalham em home office e gastam demais com delivery".',
      },
      {
        id: 'm1-l2',
        title: 'Ideação e naming: domínio e INPI antes da logo',
        duration: '10 min',
        reference: 'Registro.br & INPI (Propriedade Industrial)',
        summary:
          'Um erro caro de iniciantes é criar Instagram, embalagem e fachada antes de checar se o nome é fácil de lembrar, de pronunciar e comunica o que você faz — além de verificar se já pertence a outra empresa no Registro.br e no INPI.',
        keyTakeaways: [
          'Pergunta-chave: o nome é fácil de lembrar, de pronunciar e comunica claramente o que você faz?',
          'Consulte disponibilidade de domínio (.com.br) no Registro.br e @ livre no Instagram.',
          'Faça a busca de anterioridade gratuita no site do INPI na classe do seu setor.',
        ],
        practicalExample:
          'Antes de fechar "Café Raiz", cheque se já existe marca registrada na classe 30 ou 43 do INPI. Se existir, pivote o nome ainda no papel — custo zero.',
      },
      {
        id: 'm1-l3',
        title: 'Nicho e concorrência: aquário pequeno vs. oceano',
        duration: '9 min',
        reference: 'Estratégia Competitiva & Empretec',
        summary:
          'Quem tenta vender para todo mundo compete apenas por preço contra gigantes. Começar como "peixe grande em um aquário pequeno" permite dominar um recorte específico e analisar quem já resolve esse problema para fazer melhor.',
        keyTakeaways: [
          'Mapeie 3 concorrentes diretos: quem já resolve o problema e como você pode fazer melhor?',
          'Escolha um recorte geográfico, de estilo ou de problema onde você entrega mais valor.',
          'Concorrência não é sinal de mercado saturado — é prova de que existe gente pagando.',
        ],
        practicalExample:
          'Um designer iniciante não compete com "agência de design geral", mas vira referência rápida em "identidade visual e cardápios para cafeterias de bairro".',
      },
      {
        id: 'm1-l4',
        title: 'Público-alvo, persona e Business Model Canvas',
        duration: '12 min',
        reference: 'Business Model Generation (Alexander Osterwalder)',
        summary:
          'Público-alvo são dados demográficos (idade, cidade, renda). Persona é o comportamento real: dores, desejos e o que tira o sono do cliente. O Business Model Canvas conecta essa persona a como a empresa ganha dinheiro e às atividades-chave que não podem parar de jeito nenhum.',
        keyTakeaways: [
          'Mapeie dores, desejos e o que tira o sono de quem pagaria pelo seu produto sem pensar duas vezes.',
          'Use o Canvas para responder como a empresa ganha dinheiro e quais atividades-chave não podem parar.',
          'Revise se a estrutura de custos cabe no preço que a persona aceita pagar.',
        ],
        practicalExample:
          'No Canvas, se a proposta é "entrega em 40 min", sua atividade-chave é logística rápida e o parceiro-chave pode ser uma cooperativa local de entregadores.',
      },
    ],
    reflections: [
      {
        id: 'm1-r1',
        question: 'Se o seu negócio fechasse amanhã, quem sentiria falta — e que problema real ele resolve no mundo?',
        context:
          'Responda sem usar palavras genéricas como "qualidade" ou "excelência". Foque no alívio concreto que impede o negócio de existir apenas para "ganhar dinheiro".',
        placeholder:
          'Ex.: Profissionais autônomos do meu bairro perderiam a única opção de café especial com espaço silencioso para reuniões rápidas...',
        referenceTag: 'Propósito · Empretec',
      },
      {
        id: 'm1-r2',
        question: 'Você escolheu ser peixe grande em um aquário pequeno ou peixe pequeno no oceano — e o nome comunica claramente o que você faz?',
        context:
          'Explique qual recorte de nicho você vai dominar primeiro, como vai fazer melhor que os concorrentes e se o nome escolhido é fácil de lembrar e pronunciar.',
        placeholder:
          'Ex.: Vou começar focado em clínicas odontológicas pequenas que não têm tempo de gravar vídeos, com nome curto já checado no Registro.br e INPI...',
        referenceTag: 'Naming & Nicho',
      },
      {
        id: 'm1-r3',
        question: 'Quem é a pessoa que não pensaria duas vezes antes de pagar pelo seu produto — e o que tira o sono dela?',
        context:
          'Mapeie a persona real (rotina, dor urgente, desejo e motivo de compra) que orienta o seu Business Model Canvas.',
        placeholder:
          'Ex.: Lucas, 26 anos, analista em home office, cansado de gastar R$ 60 por dia em fast-food e querendo refeições prontas equilibradas...',
        referenceTag: 'Persona · Osterwalder',
      },
    ],
    missions: [
      {
        id: 'm1-ms1',
        title: 'Validar domínio e INPI',
        description:
          'Pesquisar o nome escolhido no Registro.br, Instagram e base de marcas do INPI para evitar conflitos legais.',
        xp: 50,
      },
      {
        id: 'm1-ms2',
        title: 'Mapear 3 concorrentes reais',
        description:
          'Listar 3 negócios parecidos e anotar 1 ponto forte e 1 reclamação recorrente de clientes de cada um.',
        xp: 50,
      },
      {
        id: 'm1-ms3',
        title: 'Conversar com 3 potenciais clientes',
        description:
          'Fazer 3 perguntas abertas sobre a dor que você quer resolver sem tentar vender nada ainda.',
        xp: 50,
      },
    ],
  },
  {
    id: 2,
    phaseLabel: 'Fase 02',
    title: 'Levantamento de Custos e Estruturação Financeira',
    shortTitle: 'Custos e Finanças',
    objective:
      'Tirar o negócio do achismo financeiro: separar o investimento inicial essencial do supérfluo, calcular o custo de sobrevivência mensal, precificar com margem saudável e dimensionar o capital de giro.',
    theoreticalBase: 'Empretec (Gestão de Riscos) & Finanças Enxutas para Pequenas Empresas',
    deliverableTitle: 'Simulador Financeiro: CAPEX, Ponto de Equilíbrio e Capital de Giro',
    deliverableDescription:
      'Monte seu orçamento inicial classificando itens em "Preciso ter" ou "Bom ter", informe custos fixos e descubra quantas vendas pagam suas contas.',
    estimatedTime: '50 min práticos',
    badge: {
      id: 'badge-m2',
      moduleId: 2,
      name: 'Guardião do Caixa',
      subtitle: 'Margem, ponto de equilíbrio e caixa blindados',
      criteria: 'Alcançar 70% da Fase 02 com o simulador financeiro calibrado',
    },
    lessons: [
      {
        id: 'm2-l1',
        title: 'CAPEX enxuto: "preciso ter" vs. "bom ter"',
        duration: '10 min',
        reference: 'Gestão Financeira Enxuta',
        summary:
          'Muitas empresas quebram antes da primeira venda porque torram toda a reserva em reforma cara, móveis sob medida ou equipamentos topo de linha. Todo gasto inicial precisa passar pelo filtro: sem isso eu consigo entregar a primeira venda?',
        keyTakeaways: [
          'Liste tudo que imagina precisar e separe rigorosamente em duas colunas: "Preciso ter" e "Bom ter".',
          'Corte ou adie 100% da coluna "Bom ter" até validar faturamento recorrente.',
          'Equipamento usado, coworking ou produção sob encomenda preservam caixa no início.',
        ],
        practicalExample:
          'Para abrir uma marca de doces artesanais, forno confiável e embalagens seguras são "Preciso ter". Loja física reformada no mês 1 é "Bom ter" — adie.',
      },
      {
        id: 'm2-l2',
        title: 'Custos fixos vs. variáveis: a conta da porta aberta',
        duration: '10 min',
        reference: 'Contabilidade Gerencial Prática',
        summary:
          'Custo fixo acontece vendendo ou não (aluguel, internet, contabilidade, ferramentas). Custo variável só nasce quando sai uma venda (matéria-prima, taxa da Hotmart/maquininha, embalagem, frete, imposto sobre nota).',
        keyTakeaways: [
          'Some todos os custos fixos para descobrir o seu "custo de sobrevivência" mensal.',
          'Inclua um pró-labore mínimo realista — seu tempo também é custo da operação.',
          'Nunca confunda faturamento (dinheiro que entrou) com lucro (o que sobra depois de pagar tudo).',
        ],
        practicalExample:
          'Se seus custos fixos somam R$ 2.400/mês, esse é o valor que sai do caixa mesmo em um mês zerado. Quanto menor o fixo inicial, mais tempo você sobrevive.',
      },
      {
        id: 'm2-l3',
        title: 'Serviços terceirizados e recursos humanos sem peso morto',
        duration: '9 min',
        reference: 'Formalização MEI/ME & Operação Enxuta',
        summary:
          'Você não precisa fazer tudo sozinho nem assumir encargos trabalhistas pesados no dia 1. Delegue serviços essenciais para especialistas — Contabilidade (abertura de CNPJ e tributação), Advocacia (contratos), Design e Marketing — e combine freelancers com ferramentas de automação antes de contratar equipe fixa.',
        keyTakeaways: [
          'Estime custos com Contabilidade (abertura de CNPJ/tributação), Advocacia (contratos), Design e Marketing.',
          'Compare o impacto de encargos trabalhistas de equipe CLT versus freelancers e ferramentas de automação.',
          'Separe o que você faz de melhor do que deve ser delegado para especialistas desde o início.',
        ],
        practicalExample:
          'Um autônomo que paga R$ 180/mês em contabilidade digital e usa link de agendamento automático economiza 8 horas por semana sem encargos trabalhistas fixos.',
      },
      {
        id: 'm2-l4',
        title: 'Capital de giro e precificação pelo valor percebido',
        duration: '12 min',
        reference: 'Margem de Contribuição & Ponto de Equilíbrio',
        summary:
          'Precificar apenas para cobrir custos sem considerar o valor percebido pelo cliente reduz sua margem de lucro. Calcule o preço ideal com Margem de Contribuição saudável e garanta capital de giro em caixa para operar até o negócio dar lucro.',
        keyTakeaways: [
          'O seu preço reflete o valor percebido pelo cliente ou apenas cobre os custos?',
          'Margem de Contribuição = Preço de Venda − Custos Variáveis | Ponto de Equilíbrio = Fixos ÷ Margem.',
          'Garanta de 3 a 6 meses de capital de giro para manter o negócio saudável até atingir lucro recorrente.',
        ],
        practicalExample:
          'Se um curso entrega resultado prático por R$ 197, taxas variáveis somam R$ 27 (margem de R$ 170) e o custo fixo é R$ 1.700/mês, você precisa de 10 vendas/mês para empatar.',
      },
    ],
    reflections: [
      {
        id: 'm2-r1',
        question: 'Se você não vender absolutamente nada neste mês, quanto custa manter a empresa aberta?',
        context:
          'Escreva o valor exato que você apurou e diga qual custo fixo pode ser reduzido ou renegociado ainda hoje.',
        placeholder:
          'Ex.: Meu custo fixo mínimo é R$ 1.850/mês. Posso cortar R$ 400 começando em home office em vez de alugar sala fixa...',
        referenceTag: 'Sobrevivência · Custos Fixos',
      },
      {
        id: 'm2-r2',
        question: 'Quais 3 gastos de "bom ter" você vai cortar agora para proteger seu capital de giro?',
        context:
          'Seja honesto com desejos de vaidade que não geram venda imediata.',
        placeholder:
          'Ex.: Adiar compra de notebook novo, cartão de visita em verniz localizado e estúdio alugado fixo até bater 30 clientes...',
        referenceTag: 'CAPEX Enxuto',
      },
      {
        id: 'm2-r3',
        question: 'O que você vai delegar a terceiros/automação e o que precisa ficar na sua mão no início?',
        context:
          'Pense em contabilidade/CNPJ, jurídico, design, tráfego e atendimento.',
        placeholder:
          'Ex.: Vou terceirizar contabilidade e contrato padrão; eu fico com vendas, produção inicial e conversa direta com clientes...',
        referenceTag: 'Terceiros & Equipe',
      },
    ],
    missions: [
      {
        id: 'm2-ms1',
        title: 'Separar conta pessoal e conta PJ',
        description:
          'Abrir ou planejar uma conta exclusiva para o negócio para nunca misturar despesas de casa com o caixa da empresa.',
        xp: 50,
      },
      {
        id: 'm2-ms2',
        title: 'Orçar contabilidade e enquadramento',
        description:
          'Verificar se sua atividade permite MEI ou exige Simples Nacional e anotar o custo mensal real de contabilidade.',
        xp: 50,
      },
      {
        id: 'm2-ms3',
        title: 'Validar a meta de ponto de equilíbrio',
        description:
          'Simular no calculador ao lado quantas unidades precisa vender no mês para empatar e checar se o volume é viável.',
        xp: 50,
      },
    ],
  },
  {
    id: 3,
    phaseLabel: 'Fase 03',
    title: 'Desenvolvimento de Marca, Produto e Comunicação',
    shortTitle: 'Marca e MVP',
    objective:
      'Construir uma identidade de marca memorável, escolher os canais de comunicação certos sem tentar estar em tudo, desenhar um MVP enxuto para validar demanda gastando pouco e mapear a jornada do cliente.',
    theoreticalBase: 'A Startup Enxuta (Eric Ries) & Marketing 4.0 (Philip Kotler)',
    deliverableTitle: 'Manual Relâmpago de Marca, Voz & Plano de MVP Enxuto',
    deliverableDescription:
      'Defina a personalidade da sua marca, escolha até 2 canais prioritários e descreva o MVP mais barato possível para provar demanda real.',
    estimatedTime: '45 min práticos',
    badge: {
      id: 'badge-m3',
      moduleId: 3,
      name: 'Criador Enxuto',
      subtitle: 'Identidade coerente e MVP pronto para teste',
      criteria: 'Alcançar 70% da Fase 03 com ficha de marca e hipótese de MVP',
    },
    lessons: [
      {
        id: 'm3-l1',
        title: 'Branding prático: marca como pessoa',
        duration: '9 min',
        reference: 'Marketing 4.0 (Philip Kotler)',
        summary:
          'Marca não é só paleta de cores. É a promessa consistente que as pessoas lembram quando você não está na sala. No Marketing 4.0, marcas humanas — com tom claro, postura e coerência — vencem marcas robóticas.',
        keyTakeaways: [
          'Defina 3 adjetivos que sua marca É e 3 que ela NUNCA será (ex.: direta, nunca arrogante).',
          'Mantenha consistência visual mínima: 2 cores principais, 1 fonte limpa e fotos autênticas.',
          'A linguagem do atendimento no WhatsApp precisa combinar com o visual do seu Instagram.',
        ],
        practicalExample:
          'Uma marca de cafés para jovens criativos fala de forma leve e prática ("café bom sem cerimônia"), usa embalagens minimalistas e evita jargão técnico elitista.',
      },
      {
        id: 'm3-l2',
        title: 'Comunicação corporativa, RP e foco de canais',
        duration: '9 min',
        reference: 'Marketing 4.0 & Relações Públicas',
        summary:
          'Em vez de tentar postar em todos os lugares sem consistência, identifique onde seu cliente ideal passa o tempo (Instagram, LinkedIn, TikTok ou Blog) e aplique conceitos de Relações Públicas para construir narrativas de valor que geram confiança real.',
        keyTakeaways: [
          'Onde o seu cliente ideal passa o tempo e o que você tem a dizer que ele realmente quer ouvir?',
          'Conecte Instagram, TikTok, LinkedIn ou Blog a narrativas de valor e posicionamento de Relações Públicas.',
          'Use o Linktree na bio como ponte limpa entre seu conteúdo gratuito e a página de oferta na Hotmart.',
        ],
        practicalExample:
          'Para um curso digital, Instagram (Reels + Stories) cria narrativa de valor nos bastidores e direciona para o Linktree com CTA claro para a página na Hotmart.',
      },
      {
        id: 'm3-l3',
        title: 'MVP: testar o mercado gastando o mínimo possível',
        duration: '12 min',
        reference: 'A Startup Enxuta (Eric Ries)',
        summary:
          'Produto Mínimo Viável (MVP) é a versão mais simples e barata do seu produto que ainda entrega valor real para o cliente e serve para testar a aderência do mercado — evitando gastar fortunas antes de saber se alguém vai comprar.',
        keyTakeaways: [
          'Qual é a versão mais simples e barata do produto que ainda entrega valor para testar o mercado?',
          'Venda um lote piloto, turma fundadora ou serviço manual antes de investir em estrutura cara.',
          'Feedback de quem pagou vale dez vezes mais do que elogio de amigos e família.',
        ],
        practicalExample:
          'Antes de gravar 80 aulas em estúdio alugado, lance uma turma piloto com 15 alunos, observe onde travam e só depois invista na produção completa.',
      },
      {
        id: 'm3-l4',
        title: 'Jornada do cliente e pontos de contato (5 As)',
        duration: '10 min',
        reference: 'Marketing 4.0 (Philip Kotler)',
        summary:
          'Mapeie todos os pontos de contato (touchpoints) da marca com o consumidor, desde o primeiro anúncio até abrir a embalagem ou acessar a entrega final — estruturando os 5 As de Kotler: Assimilação, Atração, Arguição, Ação e Apologia.',
        keyTakeaways: [
          'Como é a experiência do cliente desde o primeiro anúncio até abrir a embalagem ou acessar o curso?',
          'Na Arguição, o cliente vai olhar seus comentários, provas e FAQ — elimine dúvidas óbvias.',
          'Remova atrito na Ação e planeje uma entrega memorável para gerar Apologia orgânica.',
        ],
        practicalExample:
          'Quando o aluno compra na Hotmart e recebe imediatamente um link interativo onde já monta o Canvas do próprio negócio, a chance de postar nos Stories dispara.',
      },
    ],
    reflections: [
      {
        id: 'm3-r1',
        question: 'Se a sua marca fosse uma pessoa entrando numa sala, como ela se vestiria e como falaria?',
        context:
          'Descreva postura, vocabulário e o tipo de conversa que deixaria seu cliente imediatamente à vontade.',
        placeholder:
          'Ex.: Camiseta neutra bem cortada, tênis limpo, fala direta e bem-humorada, explica finanças como um amigo experiente tomando café...',
        referenceTag: 'Branding · Kotler',
      },
      {
        id: 'm3-r2',
        question: 'Qual versão mínima (MVP) você consegue colocar na mão de 10 clientes pagantes em até 14 dias?',
        context:
          'Corte tudo que pode esperar a versão 2.0 e foque apenas no coração da entrega.',
        placeholder:
          'Ex.: Em vez de app próprio, entrego 1 lote de 15 kits com pedido via WhatsApp e feedback por formulário em 7 dias...',
        referenceTag: 'MVP · Eric Ries',
      },
      {
        id: 'm3-r3',
        question: 'Onde o cliente mais trava hoje antes de comprar (fase de Arguição) e como você vai responder isso?',
        context:
          'Liste a principal objeção de confiança, preço ou prazo do seu público.',
        placeholder:
          'Ex.: Medo de comprar curso e abandonar na metade. Vou mostrar por dentro a trilha gamificada por etapas e o entregável prático...',
        referenceTag: 'Jornada 5 As · Kotler',
      },
    ],
    missions: [
      {
        id: 'm3-ms1',
        title: 'Definir kit visual mínimo',
        description:
          'Escolher 2 cores principais, 1 cor neutra e 2 fontes legíveis para usar em todos os posts e materiais.',
        xp: 50,
      },
      {
        id: 'm3-ms2',
        title: 'Otimizar bio e Linktree',
        description:
          'Atualizar a bio do canal principal com promessa clara + link direto no Linktree para oferta ou lista de espera.',
        xp: 50,
      },
      {
        id: 'm3-ms3',
        title: 'Prototipar e testar o MVP com 3 pessoas',
        description:
          'Apresentar o protótipo ou amostra do MVP para 3 pessoas da persona e registrar 2 melhorias práticas.',
        xp: 50,
      },
    ],
  },
  {
    id: 4,
    phaseLabel: 'Fase 04',
    title: 'Lançamento no Mercado (Go-to-Market)',
    shortTitle: 'Lançamento (Go-to-Market)',
    objective:
      'Sair dos bastidores com um plano de lançamento em 14 dias: gerar antecipação real, combinar tráfego orgânico e pago com inteligência, estruturar canais de venda sem fricção e ativar parcerias locais ou digitais.',
    theoreticalBase: 'Marketing 4.0 (Kotler) & Go-to-Market Enxuto (Eric Ries)',
    deliverableTitle: 'Plano de Lançamento 14 Dias & Mix de Canais de Venda',
    deliverableDescription:
      'Defina sua janela de lançamento, gancho de antecipação, orçamento de teste em mídia paga, canais de venda ativos e primeiras parcerias.',
    estimatedTime: '45 min práticos',
    badge: {
      id: 'badge-m4',
      moduleId: 4,
      name: 'Estrategista Go-to-Market',
      subtitle: 'Lançamento planejado e canais prontos para vender',
      criteria: 'Alcançar 70% da Fase 04 com cronograma e canais configurados',
    },
    lessons: [
      {
        id: 'm4-l1',
        title: 'Cronograma de lançamento: teasers e antecipação',
        duration: '10 min',
        reference: 'Go-to-Market Prático',
        summary:
          'Postar "abrimos hoje!" sem aquecimento quase sempre gera silêncio. Um lançamento simples de 14 dias cria expectativa em 3 blocos: Aquecimento (dias 1–7), Teaser & Lista VIP (dias 8–11) e Abertura de Vendas (dias 12–14).',
        keyTakeaways: [
          'Mostre o processo de construção nos bastidores — pessoas compram o que ajudam a criar.',
          'Crie uma condição real de lote fundador (bônus ou preço de estreia) com prazo claro.',
          'Prepare respostas prontas para dúvidas de pagamento, entrega e garantia antes de abrir.',
        ],
        practicalExample:
          'Durante 7 dias no Instagram, compartilhe trechos das decisões do negócio e abra uma lista VIP no WhatsApp para quem quiser receber o link da Hotmart com 2 horas de antecedência.',
      },
      {
        id: 'm4-l2',
        title: 'Aquisição: tráfego orgânico (SEO) vs. tráfego pago',
        duration: '10 min',
        reference: 'Aquisição & Funil Digital',
        summary:
          'Você tem mais tempo ou mais dinheiro para investir na atração de clientes no momento? Tempo = tráfego orgânico (SEO, conteúdo de valor); Dinheiro = tráfego pago (Google Ads e Meta Ads). Valide a mensagem no orgânico e use mídia paga controlada para acelerar.',
        keyTakeaways: [
          'Regra prática: tempo disponível puxa tráfego orgânico (SEO/conteúdo); verba livre acelera com Google Ads e Meta Ads.',
          'Nunca coloque verba alta em anúncio de uma oferta que ainda não converteu ninguém no orgânico.',
          'Separe um orçamento de teste controlado (ex.: R$ 20–30/dia por 7 dias) e acompanhe seu CAC.',
        ],
        practicalExample:
          'Pegue o Reels que gerou mais comentários orgânicos sobre "como calcular preço" e impulsione no Meta Ads apontando para a página da oferta.',
      },
      {
        id: 'm4-l3',
        title: 'Estruturação de canais de venda sem fricção',
        duration: '10 min',
        reference: 'Conversão Omnichannel',
        summary:
          'O quão fácil é para o cliente comprar de você? Defina onde a venda ocorrerá — E-commerce próprio, WhatsApp Business, Marketplaces ou plataformas de infoprodutos (Hotmart) — removendo cada clique de fricção até o pagamento.',
        keyTakeaways: [
          'Escolha o canal ideal: plataformas de infoprodutos (Hotmart), WhatsApp Business, E-commerce próprio ou Marketplaces.',
          'Na Hotmart, entregue imediatamente após a compra o e-mail de boas-vindas com o link de acesso ao curso.',
          'Faça uma compra teste real no celular para verificar se o processo tem qualquer fricção.',
        ],
        practicalExample:
          'Fluxo limpo: Reels no Instagram → Linktree → Página Hotmart explicando a trilha gamificada → Checkout → E-mail automático com link direto para o ambiente interativo.',
      },
      {
        id: 'm4-l4',
        title: 'Relações públicas e parcerias institucionais',
        duration: '8 min',
        reference: 'Relações Públicas & Marketing 4.0',
        summary:
          'Quem já tem a atenção do seu cliente ideal e como você pode se aliar a essa pessoa ou empresa? Ações de Relações Públicas e parcerias estratégicas institucionais constroem autoridade imediata no lançamento sem depender só de anúncios.',
        keyTakeaways: [
          'Mapeie quem já tem a confiança e atenção da sua persona, sem competir diretamente com você.',
          'Use ações de Relações Públicas e parcerias institucionais (empresas, comunidades, ligas) para ganhar autoridade.',
          'Proponha troca ganha-ganha: comissão de afiliado na Hotmart, cupom exclusivo ou aula convidada.',
        ],
        practicalExample:
          'Um curso de empreendedorismo jovem fecha parceria institucional com centros acadêmicos universitários e contadores digitais oferecendo 30% de comissão como afiliados na Hotmart.',
      },
    ],
    reflections: [
      {
        id: 'm4-r1',
        question: 'Qual história ou bastidor real você vai usar nos 7 dias de aquecimento para gerar curiosidade?',
        context:
          'Pense em um gancho honesto que faça sua persona parar a rolagem e acompanhar o lançamento.',
        placeholder:
          'Ex.: Mostrar a planilha real de quanto custou estruturar o negócio do zero com menos de R$ 2.000 e abrir enquetes nos Stories...',
        referenceTag: 'Antecipação · Go-to-Market',
      },
      {
        id: 'm4-r2',
        question: 'Qual é o caminho exato (em no máximo 3 cliques) do primeiro contato até o dinheiro no caixa?',
        context:
          'Descreva cada ponto de contato (ex.: Instagram → Linktree → Hotmart ou WhatsApp).',
        placeholder:
          'Ex.: Vídeo curto no Instagram → Link na bio (Linktree) → Página Hotmart com explicação do curso interativo → Pagamento e acesso imediato...',
        referenceTag: 'Canais de Venda',
      },
      {
        id: 'm4-r3',
        question: 'Quais 3 parceiros complementares você pode abordar esta semana sem depender de grande verba?',
        context:
          'Cite perfis, comunidades, empresas locais ou criadores específicos.',
        placeholder:
          'Ex.: 1) Escritório de contabilidade para MEI; 2) Página universitária de administração; 3) Criador de finanças pessoais com 15k seguidores...',
        referenceTag: 'PR & Parcerias',
      },
    ],
    missions: [
      {
        id: 'm4-ms1',
        title: 'Escrever 3 roteiros de teaser',
        description:
          'Criar 3 conteúdos curtos (problema, bastidor da solução e chamada para lista VIP/lançamento).',
        xp: 50,
      },
      {
        id: 'm4-ms2',
        title: 'Testar o checkout no celular',
        description:
          'Simular a jornada completa de compra no smartphone (link, carregamento, pagamento e mensagem de confirmação).',
        xp: 50,
      },
      {
        id: 'm4-ms3',
        title: 'Enviar 5 convites de parceria',
        description:
          'Contatar 5 potenciais parceiros ou afiliados com uma proposta objetiva de benefício mútuo.',
        xp: 50,
      },
    ],
  },
  {
    id: 5,
    phaseLabel: 'Fase 05',
    title: 'Atendimento Pós-Venda e Expansão do Negócio',
    shortTitle: 'Pós-Venda & Escala',
    objective:
      'Garantir que o cliente alcance resultado real (Customer Success), transformar reclamações em confiança, medir lealdade com NPS, aumentar o faturamento por cliente (upsell/cross-sell) e preparar o negócio para crescer 10x sem quebrar.',
    theoreticalBase: 'A Pergunta Definitiva 2.0 / NPS (Fred Reichheld) & Empretec',
    deliverableTitle: 'Calculadora de NPS + Teste de Estresse 10x e Plano de Escala',
    deliverableDescription:
      'Calcule seu NPS com a fórmula oficial de Fred Reichheld, desenhe a primeira vitória do cliente e mapeie o que quebra se o volume multiplicar por 10.',
    estimatedTime: '50 min práticos',
    badge: {
      id: 'badge-m5',
      moduleId: 5,
      name: 'Fundador em Escala',
      subtitle: 'Pós-venda estruturado, NPS ativo e visão 10x',
      criteria: 'Alcançar 70% da Fase 05 para desbloquear o Certificado Final',
    },
    lessons: [
      {
        id: 'm5-l1',
        title: 'Customer Success: garantir uso e resultado real',
        duration: '9 min',
        reference: 'Customer Success & Retenção',
        summary:
          'Suporte espera o cliente reclamar. Customer Success (Sucesso do Cliente) age antes para garantir que o cliente use o produto e colha a primeira vitória rápida — porque cliente que tem resultado volta e indica.',
        keyTakeaways: [
          'Defina qual é a "primeira vitória" nos primeiros 7 dias após a compra.',
          'Envie um check-in ativo curto (e-mail ou WhatsApp) perguntando se o cliente conseguiu dar o primeiro passo.',
          'Meça ativação real, não apenas vendas concluídas.',
        ],
        practicalExample:
          'No curso interativo, a primeira vitória acontece em 20 minutos: o aluno já sai da Fase 01 com o nome validado e o Canvas do próprio negócio preenchido.',
      },
      {
        id: 'm5-l2',
        title: 'Atendimento e resolução de conflitos sem ego',
        duration: '9 min',
        reference: 'Gestão de Experiência do Cliente',
        summary:
          'Erros vão acontecer — atraso de entrega, dúvida de acesso ou expectativa desalinhada. A forma como você resolve um problema define se o cliente vira detrator barulhento ou defensor fiel da sua marca.',
        keyTakeaways: [
          'Use o roteiro O.R.A.: Ouça sem interromper, Reconheça o incômodo sem desculpas defensivas e Aja com prazo concreto.',
          'Responda rápido: silêncio amplifica frustração mais do que o erro original.',
          'Transforme cada reclamação repetida em melhoria fixa no processo ou FAQ.',
        ],
        practicalExample:
          'Se dois alunos erram como acessar o link pós-Hotmart, além de ajudar individualmente em 10 minutos, melhore o e-mail automático de boas-vindas no mesmo dia.',
      },
      {
        id: 'm5-l3',
        title: 'Coleta de feedback e NPS (A Pergunta Definitiva)',
        duration: '11 min',
        reference: 'A Pergunta Definitiva 2.0 (Fred Reichheld)',
        summary:
          'Você está disposto a ouvir críticas e mudar o seu produto com base no que o mercado diz? Fred Reichheld provou que uma única pergunta (NPS) mede a lealdade real e orienta melhorias contínuas sem ego.',
        keyTakeaways: [
          'Notas 9 e 10 são Promotores; 7 e 8 são Neutros; 0 a 6 são Detratores.',
          'Fórmula oficial: NPS = % Promotores − % Detratores (varia de −100 a +100).',
          'Ouça críticas dos Detratores com abertura para ajustar o produto e fechar o ciclo.',
        ],
        practicalExample:
          'Com 14 promotores, 4 neutros e 2 detratores (20 respostas), você tem 70% − 10% = NPS +60 (Zona de Qualidade sólida).',
      },
      {
        id: 'm5-l4',
        title: 'Retenção (Upsell/Cross-sell) e Plano de Escala 10x',
        duration: '12 min',
        reference: 'Expansão Sustentável & Empretec',
        summary:
          'É muito mais barato manter um cliente atual (via upsell e cross-sell) do que conquistar um novo. Quando os processos estiverem maduros, identifique os sinais de expansão — novas filiais, novos nichos, internacionalização ou modelo de franquias — e faça o teste de estresse 10x.',
        keyTakeaways: [
          'Upsell (versão mais completa/cara) e Cross-sell (produtos complementares) aumentam receita com quem já confia em você.',
          'Avalie os 4 caminhos de expansão: novas filiais, novos nichos, internacionalização ou modelo de franquias.',
          'Responda antes de escalar: o que quebra se o seu negócio multiplicar por 10 da noite para o dia?',
        ],
        practicalExample:
          'Se você atende 15 pedidos/mês manualmente no WhatsApp, multiplicar por 10 (150 pedidos) quebraria o atendimento — a correção prévia é checkout automatizado + processos documentados.',
      },
    ],
    reflections: [
      {
        id: 'm5-r1',
        question: 'O que quebra primeiro na sua empresa se as vendas multiplicarem por 10 amanhã?',
        context:
          'Identifique o gargalo real (produção, entrega, suporte, caixa ou seu próprio tempo) e o primeiro ajuste para blindar isso.',
        placeholder:
          'Ex.: Hoje eu faço o atendimento e a montagem de cada pedido sozinho. Com 10x mais pedidos, o prazo atrasaria; preciso padronizar a ficha e contratar 1 freelancer por demanda...',
        referenceTag: 'Escala 10x · Empretec',
      },
      {
        id: 'm5-r2',
        question: 'Qual é a primeira vitória concreta que seu cliente precisa viver nos primeiros 7 dias?',
        context:
          'Descreva o marco que faz o cliente pensar "valeu cada centavo".',
        placeholder:
          'Ex.: Receber o link da Hotmart, completar a Fase 01 em menos de 1 hora e ver o Canvas do negócio pronto para baixar...',
        referenceTag: 'Customer Success',
      },
      {
        id: 'm5-r3',
        question: 'Qual oferta de upsell ou cross-sell faz sentido oferecer para quem já amou seu produto inicial?',
        context:
          'Pense no próximo problema natural que surge depois que o cliente resolve o primeiro.',
        placeholder:
          'Ex.: Depois de estruturar o negócio no curso, oferecer uma sessão de revisão financeira e validação do plano de lançamento...',
        referenceTag: 'Retenção & LTV',
      },
    ],
    missions: [
      {
        id: 'm5-ms1',
        title: 'Criar pesquisa NPS de 2 perguntas',
        description:
          'Montar um formulário curto (nota 0–10 + motivo da nota) para disparar 7 dias após a entrega.',
        xp: 50,
      },
      {
        id: 'm5-ms2',
        title: 'Escrever protocolo de resolução de conflitos',
        description:
          'Documentar em 5 linhas como responder atrasos, pedidos de reembolso ou insatisfações com clareza e rapidez.',
        xp: 50,
      },
      {
        id: 'm5-ms3',
        title: 'Mapear seu próximo passo de escala',
        description:
          'Registrar no simulador ao lado o gargalo 10x e a ação preventiva antes de aumentar o investimento em divulgação.',
        xp: 50,
      },
    ],
  },
];

export const STUDENT_JOURNEY_STEPS: StudentJourneyStep[] = [
  {
    step: '01',
    channel: 'Instagram & Linktree',
    title: 'Descoberta e Aquecimento',
    description:
      'O futuro empreendedor acompanha bastidores, cortes práticos e reflexões no Instagram e clica no Linktree da bio.',
    studentAction: 'Acessa a página oficial de apresentação do curso na Hotmart.',
  },
  {
    step: '02',
    channel: 'Hotmart Checkout',
    title: 'Compra Segura e Confirmação',
    description:
      'A Hotmart processa o pagamento (Pix, cartão ou boleto) e dispara automaticamente o e-mail de boas-vindas e acesso.',
    studentAction: 'Recebe o link exclusivo do curso interativo + código de acesso na área de membros/e-mail.',
  },
  {
    step: '03',
    channel: 'Portal de Acesso (Link)',
    title: 'Boas-Vindas e Personalização em 20s',
    description:
      'Ao abrir o link, o aluno informa seu nome, o nome provisório da empresa e o formato (físico, digital ou híbrido).',
    studentAction: 'Personaliza toda a trilha e já libera imediatamente a Fase 01.',
  },
  {
    step: '04',
    channel: 'Ambiente Interativo (5 Fases)',
    title: 'Estudo Ativo, Reflexões e Missões',
    description:
      'Em cada módulo, o aluno consome lições curtas sem enrolação, responde perguntas reflexivas e executa missões reais.',
    studentAction: 'Acumula XP, constrói entregáveis (Canvas, Finanças, Marca, Lançamento, NPS) e desbloqueia cada etapa.',
  },
  {
    step: '05',
    channel: 'Checkpoint Progressivo (70%)',
    title: 'Selos de Fase e Desbloqueio',
    description:
      'Ao completar 70% de um módulo (incluindo o entregável prático), o selo da fase é conquistado e o módulo seguinte é aberto.',
    studentAction: 'Sobe de nível (Explorador até Fundador Pronto) com senso tangível de avanço.',
  },
  {
    step: '06',
    channel: 'Recompensa Final (Módulo 5)',
    title: 'Dossiê do Negócio + Certificado',
    description:
      'Ao concluir a Fase 05, todas as respostas e simuladores se consolidam em um plano executivo pronto para imprimir/PDF.',
    studentAction: 'Baixa o Dossiê Completo da Empresa + Certificado Nominal de Conclusão.',
  },
];

export const HOTMART_COPY_BLOCKS: HotmartCopyBlock[] = [
  {
    id: 'copy-headline',
    category: 'pagina_vendas',
    label: 'Headline e Subheadline da Página Hotmart',
    usageHint: 'Use no topo da página de vendas da Hotmart (dobra principal).',
    content:
      'Tire sua empresa do papel em 5 fases práticas — sem aulas intermináveis e sem teoria que não vira ação.\n\nO Empreendedorismo Descomplicado não é uma pasta de vídeos soltos: ao finalizar sua inscrição aqui na Hotmart, você recebe um link de acesso ao nosso ambiente interativo gamificado, onde constrói o modelo de negócio, as finanças, a marca, o lançamento e o plano de escala da sua empresa passo a passo.',
  },
  {
    id: 'copy-diferencial',
    category: 'pagina_vendas',
    label: 'Bloco: Por que este curso é interativo (e não vídeos soltos)',
    usageHint: 'Coloque logo abaixo do vídeo de apresentação ou lista de dores.',
    content:
      'A maioria dos cursos de negócios morre na aula 3 porque você só assiste e não aplica. Aqui é diferente: cada módulo libera lições diretas ao ponto, perguntas reflexivas que destravam decisões reais, missões práticas com XP e um entregável interativo salvo automaticamente.\n\nVocê não termina apenas "informado" — você termina com seu Business Model Canvas, sua calculadora de ponto de equilíbrio, seu plano de MVP, seu roteiro de lançamento e seu plano de pós-venda prontos em um Dossiê para baixar.',
  },
  {
    id: 'copy-acesso-hotmart',
    category: 'acesso_link',
    label: 'Como funciona o acesso após a compra na Hotmart',
    usageHint: 'Use na seção "Como você recebe o curso" e no e-mail de boas-vindas da Hotmart.',
    content:
      'Assim que o pagamento for confirmado pela Hotmart, você recebe imediatamente no seu e-mail (e na área de compras da Hotmart) o seu link exclusivo de acesso ao ambiente interativo.\n\n1. Clique no link enviado pela Hotmart.\n2. Coloque seu nome e o nome do seu projeto (pode ser provisório).\n3. Percorra as 5 fases no seu ritmo, ganhe selos a cada checkpoint e desbloqueie ao final o Dossiê Completo da sua empresa + Certificado.',
  },
  {
    id: 'copy-gamificacao',
    category: 'pagina_vendas',
    label: 'Bloco: Como a gamificação garante que você chegue até o lançamento',
    usageHint: 'Ideal para a seção de metodologia e benefícios da página.',
    content:
      'Chega de comprar curso e deixar parado. A jornada é dividida em 5 fases com checkpoints claros:\n• Ganhe XP a cada lição concluída, reflexão respondida e missão cumprida.\n• Conquiste 5 selos exclusivos (de Arquiteto de Negócio a Fundador em Escala).\n• Desbloqueie cada fase aplicando na prática — com ferramentas integradas baseadas em Empretec, Osterwalder, Eric Ries, Philip Kotler e Fred Reichheld.\n• Complete a Fase 05 e libere sua recompensa final: o Dossiê Executivo do seu negócio pronto para imprimir + Certificado de Conclusão.',
  },
  {
    id: 'copy-faq',
    category: 'acesso_link',
    label: 'FAQ Curto para Quebrar Objeções na Hotmart',
    usageHint: 'Cole na seção de Perguntas Frequentes da página de vendas.',
    content:
      'Preciso já ter CNPJ ou ideia fechada?\nNão. A Fase 01 foi criada exatamente para ajudar você a validar ideia, nome (domínio e INPI), nicho e modelo de negócio antes de gastar dinheiro.\n\nServe para negócio físico e digital?\nSim. Os simuladores financeiros, o Canvas e o plano de lançamento se adaptam tanto a negócios locais e prestação de serviços quanto a produtos digitais.\n\nComo acesso depois de comprar?\nA compra é feita com segurança pela Hotmart e libera automaticamente o link do curso interativo para acessar do computador ou celular.',
  },
  {
    id: 'copy-instagram',
    category: 'divulgacao',
    label: 'Texto Curto para Bio do Instagram + Botão do Linktree',
    usageHint: 'Use na divulgação orgânica no Instagram e na chamada do Linktree.',
    content:
      'Bio Instagram: Do zero ao lançamento sem enrolação. Estruture sua empresa em 5 fases interativas (não são vídeos soltos). 👇 Comece aqui\n\nBotão Linktree: Curso Interativo: Abra Sua Empresa do Zero ao Lançamento (Acesso via Hotmart)',
  },
];

export function createEmptyCourseState(): CourseProgressState {
  return {
    profile: null,
    freeNavigationMode: false,
    completedLessons: {},
    reflectionAnswers: {},
    completedMissions: {},
    canvas: {
      propostaValor: '',
      segmentoClientes: '',
      canais: '',
      relacionamento: '',
      fontesReceita: '',
      recursosChave: '',
      atividadesChave: '',
      parceriasChave: '',
      estruturaCustos: '',
      dominioVerificado: false,
      inpiVerificado: false,
    },
    financial: {
      capexItems: [
        { id: 'cap-1', name: 'Registro de domínio e identidade básica', cost: 250, priority: 'preciso' },
        { id: 'cap-2', name: 'Lote inicial / equipamento essencial', cost: 1200, priority: 'preciso' },
        { id: 'cap-3', name: 'Decoração e móveis sob medida', cost: 1800, priority: 'bom' },
      ],
      fixedCosts: {
        contabilidadeCnpj: 180,
        ferramentasSoftware: 140,
        aluguelInfra: 450,
        terceirosMarketing: 300,
        proLaboreEquipe: 1200,
      },
      unitPrice: 149,
      unitVariableCost: 34,
      reserveMonths: 4,
    },
    financialCalibrated: false,
    brandMvp: {
      brandArchetype: '',
      voiceTone: '',
      visualDirection: '',
      primaryChannels: [],
      mvpHypothesis: '',
      mvpBudgetLimit: 500,
      customerJourneyNote: '',
    },
    launchPlan: {
      launchDateLabel: '',
      teaserHook: '',
      organicStrategy: '',
      paidBudget: 300,
      salesChannels: [],
      partnershipTarget: '',
      launchChecklist: {},
    },
    scaleNps: {
      promoters: 14,
      passives: 4,
      detractors: 2,
      csFirstWin: '',
      upsellOffer: '',
      scale10xBottleneck: '',
      scale10xFix: '',
    },
    npsCalibrated: false,
  };
}

export function createDemoCompletedState(): CourseProgressState {
  const completedLessons: Record<string, boolean> = {};
  const completedMissions: Record<string, boolean> = {};
  for (const mod of COURSE_MODULES) {
    for (const lesson of mod.lessons) {
      completedLessons[lesson.id] = true;
    }
    for (const mission of mod.missions) {
      completedMissions[mission.id] = true;
    }
  }

  return {
    profile: {
      name: 'Marina Duarte',
      businessName: 'Brasa Café & Assinatura',
      format: 'hibrido',
      accessCode: 'HTM-ED-2026-9482',
      startedAt: new Date().toISOString().slice(0, 10),
    },
    freeNavigationMode: false,
    completedLessons,
    reflectionAnswers: {
      'm1-r1':
        'Profissionais em home office que amam café especial mas perdem tempo escolhendo grãos confiáveis sentiriam falta da curadoria simples entregue todo dia 5.',
      'm1-r2':
        'Escolhi ser peixe grande no aquário de jovens em trabalho remoto da Grande São Paulo que querem café moído na hora sem linguagem esnobe.',
      'm1-r3':
        'Rafael, 28 anos, designer remoto, toma 3 xícaras por dia, cansou de café amargo de mercado e quer assinatura descomplicada de R$ 69/mês.',
      'm2-r1':
        'Se não vender nada este mês, manter a operação aberta custa R$ 2.270. Posso reduzir R$ 450 operando inicialmente sem sala comercial fixa.',
      'm2-r2':
        'Cortei embalagem metalizada personalizada (R$ 1.800), balcão sob medida e máquina espresso industrial até atingir 80 assinantes recorrentes.',
      'm2-r3':
        'Contabilidade digital e revisão contratual ficam com terceiros; curadoria, relacionamento e entregas piloto ficam comigo nos primeiros 90 dias.',
      'm3-r1':
        'Vestiria camisa de linho neutra e tênis casual, falaria como um amigo barista que explica tudo sem frescura e com humor leve.',
      'm3-r2':
        'Lote piloto de 25 caixas com 2 cafés selecionados, pedido via link direto e feedback em grupo fechado no WhatsApp por 14 dias.',
      'm3-r3':
        'Medo de assinar e não gostar do sabor. Vou oferecer kit degustação avulso sem fidelidade e guia visual de preparo em 2 minutos.',
      'm4-r1':
        'Documentar durante 7 dias nos Stories a prova cega de 6 torrefações até escolher o grão vencedor da caixa fundadora.',
      'm4-r2':
        'Reels no Instagram -> Linktree na bio -> Página de oferta com checkout rápido e confirmação automática no WhatsApp.',
      'm4-r3':
        '1) Coworking local; 2) Criador de produtividade em home office; 3) Loja independente de cerâmicas artesanais.',
      'm5-r1':
        'Se multiplicar por 10 (de 30 para 300 caixas), o empacotamento manual e o suporte individual quebram primeiro. Preciso terceirizar a logística e padronizar respostas.',
      'm5-r2':
        'Preparar o primeiro café em casa usando o guia rápido do QR Code e sentir diferença clara de aroma logo na primeira manhã.',
      'm5-r3':
        'Cross-sell de kit coador de cerâmica artesanal no segundo mês e upsell para plano trimestral com micro-lote exclusivo.',
    },
    completedMissions,
    canvas: {
      propostaValor:
        'Assinatura descomplicada de cafés especiais recém-torrados com guia de preparo de 2 minutos.',
      segmentoClientes:
        'Jovens profissionais (24–38 anos) em home office ou modelo híbrido que valorizam rotina prática.',
      canais: 'Instagram (Reels/Stories), Linktree, WhatsApp Business e entrega local/Correios.',
      relacionamento: 'Atendimento próximo via WhatsApp, clube de degustação e pesquisa NPS após o 1º envio.',
      fontesReceita: 'Assinatura mensal (R$ 79), kit degustação avulso (R$ 59) e acessórios.',
      recursosChave: 'Curadoria de micro-torrefações, base de assinantes e identidade de marca.',
      atividadesChave: 'Seleção mensal de grãos, conteúdo educativo leve e logística pontual.',
      parceriasChave: 'Torrefações artesanais mineiras, ceramistas locais e coworkings.',
      estruturaCustos: 'Grãos e embalagens (variável) + contabilidade, ferramentas e tráfego (fixo).',
      dominioVerificado: true,
      inpiVerificado: true,
    },
    financial: {
      capexItems: [
        { id: 'cap-1', name: 'Domínio .com.br, logo simples e etiquetas', cost: 320, priority: 'preciso' },
        { id: 'cap-2', name: 'Balança de precisão e primeiro lote de 30 pacotes', cost: 1150, priority: 'preciso' },
        { id: 'cap-3', name: 'Embalagem premium personalizada (adiada)', cost: 1800, priority: 'bom' },
      ],
      fixedCosts: {
        contabilidadeCnpj: 180,
        ferramentasSoftware: 140,
        aluguelInfra: 350,
        terceirosMarketing: 400,
        proLaboreEquipe: 1200,
      },
      unitPrice: 79,
      unitVariableCost: 29,
      reserveMonths: 4,
    },
    financialCalibrated: true,
    brandMvp: {
      brandArchetype: 'O Companheiro Prático — próximo, direto e zero elitismo',
      voiceTone: 'Conversa clara, objetiva e acolhedora, sem termos técnicos desnecessários.',
      visualDirection: 'Fundo claro editorial (#FFFFFF e #F6F7F9), títulos em Outfit, leitura confortável em Manrope, contraste em #0D2538 e detalhes em #C8E01E.',
      primaryChannels: ['Instagram', 'WhatsApp Business', 'Blog'],
      mvpHypothesis:
        'Se vendermos 25 kits degustação sem fidelidade em 14 dias via Instagram + WhatsApp, validamos interesse real para abrir a recorrência.',
      mvpBudgetLimit: 650,
      customerJourneyNote:
        'Descoberta no Reels -> curiosidade no Linktree -> compra sem atrito -> QR Code com guia rápido -> foto espontânea nos Stories.',
    },
    launchPlan: {
      launchDateLabel: 'Dia 15 do próximo mês (Lote Fundador)',
      teaserHook: 'Testamos 6 cafés brasileiros às cegas para criar a caixa nº 01 — veja quem venceu.',
      organicStrategy: '5 Reels semanais de bastidores + enquetes nos Stories + lista VIP no WhatsApp.',
      paidBudget: 420,
      salesChannels: ['WhatsApp Business', 'E-commerce', 'Hotmart'],
      partnershipTarget: '2 coworkings locais + 3 criadores de rotina home office com 10k–30k seguidores.',
      launchChecklist: {
        'lk-1': true,
        'lk-2': true,
        'lk-3': true,
        'lk-4': true,
        'lk-5': true,
      },
    },
    scaleNps: {
      promoters: 18,
      passives: 4,
      detractors: 2,
      csFirstWin: 'Cliente faz a primeira xícara em 3 minutos usando o guia impresso e envia foto no WhatsApp.',
      upsellOffer: 'Plano Trimestral Clube Reserva + Coador de Cerâmica com 15% off.',
      scale10xBottleneck: 'Embalagem manual e envio de códigos de rastreio um a um travam acima de 120 pedidos.',
      scale10xFix: 'Integrar emissão automática de etiquetas e contratar ajudante freelancer 2 dias por mês.',
    },
    npsCalibrated: true,
  };
}
