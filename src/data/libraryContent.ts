import { LibraryTopic } from '../types/course';

export const LIBRARY_TOPICS: LibraryTopic[] = [
  // FASE 1 — Levantamento de Informações da Empresa
  {
    id: 'lib-f1-proposito',
    moduleId: 1,
    phaseLabel: 'Fase 01',
    title: 'Propósito e Visão',
    shortDefinition: 'A razão prática pela qual a empresa existe e qual mudança real ela provoca no cliente.',
    definition:
      'Propósito é o problema concreto que o seu negócio resolve no dia a dia das pessoas. Visão é onde você quer que a empresa chegue em 1 a 3 anos, guiando decisões difíceis para você não abrir um negócio apenas para "vender qualquer coisa".',
    physicalExample:
      'Uma marmitaria de bairro existe para devolver tempo e saúde a moradores que trabalham fora, não apenas para "vender comida".',
    digitalExample:
      'Um curso ou micro-SaaS financeiro existe para tirar autônomos do aperto no fim do mês em menos de 15 minutos por semana.',
    commonMistake:
      'Escrever frases genéricas de parede ("ser líder mundial em excelência") em vez de apontar qual dor real o cliente sentiria falta se você fechasse amanhã.',
  },
  {
    id: 'lib-f1-naming',
    moduleId: 1,
    phaseLabel: 'Fase 01',
    title: 'Naming (Domínio e INPI)',
    shortDefinition: 'Escolha de nome fácil de lembrar, pronunciar e livre para uso comercial e digital.',
    definition:
      'Naming é o processo de criar um nome curto, claro e sem trava de leitura, validando antes se o domínio .com.br está livre no Registro.br, se há arroba disponível nas redes sociais e se ninguém já registrou a marca na sua classe no INPI.',
    physicalExample:
      'Antes de encomendar a fachada de uma barbearia chamada "Corte Nobre", o dono consulta o INPI na classe de serviços de beleza e garante o @ e o site.',
    digitalExample:
      'Uma consultoria digital testa 3 nomes com amigos por áudio no WhatsApp para ver qual escrevem certo de primeira e registra o domínio .com.br no mesmo dia.',
    commonMistake:
      'Imprimir embalagens, criar Instagram e investir em anúncios antes de checar o INPI — e precisar trocar de nome meses depois por notificação extrajudicial.',
  },
  {
    id: 'lib-f1-nicho',
    moduleId: 1,
    phaseLabel: 'Fase 01',
    title: 'Nicho e Concorrência',
    shortDefinition: 'Recorte específico de mercado onde você consegue se destacar mais rápido que os grandes.',
    definition:
      'Nicho é uma fatia bem definida de um mercado amplo. Em vez de competir contra gigantes generalistas, você escolhe ser referência ("peixe grande em aquário pequeno") estudando onde os concorrentes atuais falham ou atendem mal.',
    physicalExample:
      'Em vez de abrir uma "academia comum", abrir um estúdio focado em treino funcional rápido de 30 minutos para executivos do entorno.',
    digitalExample:
      'Em vez de "social media para qualquer empresa", atender exclusivamente clínicas odontológicas com agenda pronta de reels.',
    commonMistake:
      'Querer vender para "todo mundo" por medo de perder clientes, acabando invisível e obrigado a competir apenas por preço baixo.',
  },
  {
    id: 'lib-f1-persona',
    moduleId: 1,
    phaseLabel: 'Fase 01',
    title: 'Persona',
    shortDefinition: 'Retrato realista do cliente ideal com suas dores, rotina, desejos e objeções de compra.',
    definition:
      'Persona vai além de idade e cidade: ela mostra o que tira o sono do cliente ideal, o que ele já tentou fazer sem sucesso, quanto pode pagar e o que o faria dizer "sim" hoje mesmo ao seu produto ou serviço.',
    physicalExample:
      'Carla, 34 anos, mãe de dois filhos, passa correndo às 18h na padaria e paga mais caro por kits prontos de café da manhã para ganhar 20 minutos pela manhã.',
    digitalExample:
      'Rafael, 23 anos, designer freelancer que fatura R$ 4 mil, sofre para precificar contratos e quer um modelo prático para não tomar calote.',
    commonMistake:
      'Inventar uma persona "de cabeça" sem conversar com 5 ou 10 clientes potenciais reais para confirmar se aquela dor realmente existe.',
  },
  {
    id: 'lib-f1-canvas',
    moduleId: 1,
    phaseLabel: 'Fase 01',
    title: 'Business Model Canvas',
    shortDefinition: 'Mapa visual de 9 blocos que mostra como a empresa cria, entrega e captura valor.',
    definition:
      'Criado por Alexander Osterwalder, o Canvas resume todo o negócio em uma única página: quem você atende, qual valor entrega, por quais canais vende, como se relaciona, quanto cobra e quais recursos, atividades e custos fazem a roda girar.',
    physicalExample:
      'Uma cafeteria mapeia no Canvas que sua receita principal vem de assinaturas mensais de café para escritórios vizinhos, e não só do balcão.',
    digitalExample:
      'Um infoprodutor visualiza que seus canais (Instagram + YouTube) alimentam a página da oferta e que a atividade-chave semanal é produzir 2 estudos de caso.',
    commonMistake:
      'Preencher o Canvas como um trabalho escolar rígido e nunca mais olhar para ele quando o mercado mostra uma hipótese diferente.',
  },

  // FASE 2 — Levantamento de Custos e Estruturação Financeira
  {
    id: 'lib-f2-capex',
    moduleId: 2,
    phaseLabel: 'Fase 02',
    title: 'CAPEX (Custos Iniciais)',
    shortDefinition: 'Tudo o que você precisa comprar ou contratar uma única vez antes de abrir as portas.',
    definition:
      'CAPEX (Capital Expenditure) reúne equipamentos, reformas, estoque inicial, licenças e setup tecnológico. O segredo para começar enxuto é separar cada item entre "Preciso ter para abrir amanhã" e "Bom ter depois que faturar".',
    physicalExample:
      'Num café pequeno: máquina de café e balcão funcional são "preciso ter"; letreiro em neon e reforma decorativa cara são "bom ter depois".',
    digitalExample:
      'Num negócio digital: microfone simples e domínio são "preciso ter"; estúdio gravado em 4K e site sob medida são "bom ter depois".',
    commonMistake:
      'Queimar 80% do dinheiro guardado em móveis, equipamentos topo de linha e estoque grande antes de fazer a primeira venda.',
  },
  {
    id: 'lib-f2-custos-fixos-variaveis',
    moduleId: 2,
    phaseLabel: 'Fase 02',
    title: 'Custos Fixos vs. Variáveis',
    shortDefinition: 'A diferença entre contas que vencem todo mês e custos que só nascem quando há venda.',
    definition:
      'Custo fixo existe mesmo se você vender zero no mês (aluguel, internet, contabilidade, software). Custo variável só aparece proporcionalmente a cada venda realizada (matéria-prima, embalagem, frete, comissão, taxa de cartão ou plataforma).',
    physicalExample:
      'Numa hamburgueria: aluguel da loja e salário fixo são fixos; pão, carne, embalagem e taxa do iFood são variáveis por pedido.',
    digitalExample:
      'Num serviço ou curso: assinatura de ferramenta e contador são fixos; taxa da plataforma de pagamento e imposto da nota fiscal são variáveis.',
    commonMistake:
      'Ignorar taxas de cartão, impostos e embalagens na conta da venda e achar que toda entrada no caixa é lucro livre.',
  },
  {
    id: 'lib-f2-terceirizados',
    moduleId: 2,
    phaseLabel: 'Fase 02',
    title: 'Serviços Terceirizados (CNPJ/Contabilidade/Jurídico)',
    shortDefinition: 'Apoio especializado para formalizar o CNPJ, pagar o imposto certo e blindar contratos.',
    definition:
      'Em vez de tentar virar contador ou advogado, você estima desde o início o custo recorrente ou pontual de abrir o CNPJ (MEI ou ME), escolher o regime tributário correto e ter contratos simples que evitem prejuízos com clientes e fornecedores.',
    physicalExample:
      'Uma loja contrata contabilidade mensal para emissão de notas fiscais e alvará sanitário e usa um contrato revisado para locação do ponto.',
    digitalExample:
      'Um prestador de serviços B2B valida com o contador se o CNAE se enquadra no MEI ou Simples Nacional e usa contrato padrão com multa de cancelamento.',
    commonMistake:
      'Começar sem contrato de prestação de serviço ou emitir nota no CNPJ errado, pagando multas e impostos maiores do que o necessário.',
  },
  {
    id: 'lib-f2-rh-automacao',
    moduleId: 2,
    phaseLabel: 'Fase 02',
    title: 'RH vs. Automação',
    shortDefinition: 'Decisão entre contratar equipe CLT, operar com freelancers ou automatizar tarefas repetitivas.',
    definition:
      'No Brasil, um funcionário CLT custa bem mais que o salário em folha por conta de encargos trabalhistas (FGTS, 13º, férias, INSS). No início, combine sua execução direta com automações simples e freelancers sob demanda antes de assumir folha fixa.',
    physicalExample:
      'Um pequeno restaurante contrata motoboys parceiros por entrega e usa cardápio digital com pedido automático no WhatsApp antes de contratar atendente fixo.',
    digitalExample:
      'Uma consultoria usa agendamento automático, formulário de briefing e freelancer de edição por vídeo entregue, evitando custos fixos mensais altos.',
    commonMistake:
      'Contratar equipe fixa cedo demais para tarefas que um formulário, uma planilha automática ou um freelancer por projeto resolveriam por um décimo do custo.',
  },
  {
    id: 'lib-f2-capital-giro-precificacao',
    moduleId: 2,
    phaseLabel: 'Fase 02',
    title: 'Capital de Giro e Precificação',
    shortDefinition: 'Reserva de caixa para manter a operação viva e preço que garante margem real de lucro.',
    definition:
      'Precificar certo significa garantir que o preço cubra os custos variáveis, gere margem de contribuição para pagar os custos fixos (Ponto de Equilíbrio) e deixe lucro. Capital de giro é a reserva (idealmente 3 a 6 meses de custo fixo) para atravessar meses fracos ou prazos de recebimento.',
    physicalExample:
      'Uma loja de roupas vende parcelado em 3x no cartão, mas paga o fornecedor à vista — sem capital de giro, quebra mesmo vendendo bem.',
    digitalExample:
      'Um designer calcula que precisa vender 8 pacotes de R$ 900 (com margem de R$ 750 cada) para cobrir R$ 6.000 de custo fixo e guarda 3 meses de reserva.',
    commonMistake:
      'Copiar o preço do concorrente sem saber seus próprios custos, ou gastar o dinheiro das primeiras vendas achando que não precisa de caixa reserva.',
  },

  // FASE 3 — Desenvolvimento de Marca, Produto e Estratégia de Comunicação
  {
    id: 'lib-f3-branding',
    moduleId: 3,
    phaseLabel: 'Fase 03',
    title: 'Branding e Tom de Voz',
    shortDefinition: 'Personalidade visual e verbal que faz sua marca ser reconhecida em segundos.',
    definition:
      'Branding não é só logotipo: é a combinação de paleta de cores, tipografia, postura e "tom de voz" (como a marca fala com o cliente nos textos, áudios e embalagens). Uma identidade coerente gera confiança imediata mesmo em empresas recém-abertas.',
    physicalExample:
      'Uma padaria artesanal usa sacos kraft limpos, tipografia clara, aviso bem-humorado no balcão e atendimento acolhedor pelo nome.',
    digitalExample:
      'Um estúdio B2B mantém no site, nos slides e no WhatsApp a mesma linguagem direta, sem jargões difíceis e com identidade visual consistente.',
    commonMistake:
      'Mudar de cores, fontes e jeito de falar toda semana conforme a tendência do momento, impedindo o público de memorizar a marca.',
  },
  {
    id: 'lib-f3-canais-comunicacao',
    moduleId: 3,
    phaseLabel: 'Fase 03',
    title: 'Canais de Comunicação',
    shortDefinition: 'Escolha estratégica de onde publicar conteúdo e construir autoridade sem se espalhar demais.',
    definition:
      'Estar em todas as redes sociais ao mesmo tempo esgota o empreendedor iniciante. Escolha 1 canal principal de descoberta (onde sua persona já passa tempo) e 1 canal de relacionamento próximo para criar narrativas de valor consistentes.',
    physicalExample:
      'Uma clínica estética local foca no Google Meu Negócio + Reels no Instagram mostrando bastidores e encaminha interessados para o WhatsApp.',
    digitalExample:
      'Uma consultora B2B escreve 2 estudos de caso práticos por semana no LinkedIn e aprofunda em newsletter quinzenal para tomadores de decisão.',
    commonMistake:
      'Abrir contas no Instagram, TikTok, YouTube, Blog e LinkedIn no dia 1 e abandonar todas em três semanas por falta de tempo.',
  },
  {
    id: 'lib-f3-mvp',
    moduleId: 3,
    phaseLabel: 'Fase 03',
    title: 'MVP (Produto Mínimo Viável)',
    shortDefinition: 'A versão mais enxuta e barata do produto que já entrega valor real e valida se alguém paga.',
    definition:
      'Popularizado por Eric Ries em "A Startup Enxuta", o MVP permite testar a demanda no mundo real com velocidade e pouco dinheiro. Em vez de passar 6 meses construindo o produto perfeito no escuro, você entrega o essencial, mede a resposta e melhora com feedback pago.',
    physicalExample:
      'Antes de alugar ponto para uma confeitaria, vender caixas degustação por encomenda no fim de semana pelo WhatsApp para testar sabores e preço.',
    digitalExample:
      'Antes de programar um aplicativo completo, entregar o serviço manualmente usando formulário + planilha + encontro ao vivo para os primeiros 10 pagantes.',
    commonMistake:
      'Confundir MVP com produto malfeito (sem entrega de valor) ou passar meses polindo detalhes que nenhum cliente pediu.',
  },
  {
    id: 'lib-f3-jornada-cliente',
    moduleId: 3,
    phaseLabel: 'Fase 03',
    title: 'Jornada do Cliente',
    shortDefinition: 'Mapeamento de cada ponto de contato desde a descoberta da marca até o uso pós-compra.',
    definition:
      'Baseada nos 5 As do Marketing 4.0 (Assimilação, Atração, Arguição, Ação e Apologia), a jornada mapeia tudo o que o cliente vê, sente e precisa clicar desde o primeiro anúncio ou vitrine até abrir a embalagem ou concluir o serviço.',
    physicalExample:
      'Do momento em que a pessoa passa na calçada, lê a placa externa clara, é recebida no balcão, paga sem fila e recebe mensagem de pós-atendimento.',
    digitalExample:
      'Do vídeo curto que desperta interesse, clique no link da bio, página direta com FAQ claro, checkout sem atrito até o e-mail de boas-vindas imediato.',
    commonMistake:
      'Investir pesado para atrair gente para o perfil, mas deixar o cliente esperando horas no WhatsApp ou enfrentar um checkout confuso.',
  },

  // FASE 4 — Lançamento no Mercado (Go-to-Market)
  {
    id: 'lib-f4-gtm-antecipacao',
    moduleId: 4,
    phaseLabel: 'Fase 04',
    title: 'Planejamento Go-to-Market e Antecipação',
    shortDefinition: 'Plano de 14 dias com teasers, bastidores e lista de espera para lançar com demanda aquecida.',
    definition:
      'Go-to-Market é a coreografia prática de entrada no mercado. Em vez de postar "abrimos hoje" do nada, você cria expectativa antes da abertura com bastidores reais, contagem regressiva, lista VIP e oferta especial para os primeiros clientes.',
    physicalExample:
      'Uma loja de bairro faz pré-abertura com degustação exclusiva para vizinhos cadastrados e bônus para os 30 primeiros pedidos do sábado.',
    digitalExample:
      'Um serviço ou curso abre lista de espera no WhatsApp por 7 dias mostrando os bastidores e libera o link com condição especial nas primeiras 48 horas.',
    commonMistake:
      'Trabalhar em silêncio absoluto e esperar que no dia do lançamento os clientes apareçam espontaneamente sem nenhum aquecimento prévio.',
  },
  {
    id: 'lib-f4-trafego-organico-pago',
    moduleId: 4,
    phaseLabel: 'Fase 04',
    title: 'Tráfego Orgânico vs. Pago',
    shortDefinition: 'Equilíbrio entre atrair clientes com tempo e conteúdo (orgânico) ou com verba de anúncios (pago).',
    definition:
      'Tráfego orgânico (SEO, Google Meu Negócio, conteúdo útil) troca seu tempo por audiência duradoura sem custo por clique. Tráfego pago (Meta Ads, Google Ads) troca verba por velocidade e segmentação imediata — mas só funciona quando a oferta já converte.',
    physicalExample:
      'Um consultório otimiza o perfil no Google Meu Negócio (orgânico para quem busca no bairro) e roda anúncios num raio de 5 km para avaliação inicial.',
    digitalExample:
      'Um mentor publica carrosséis educativos toda semana (orgânico) e impulsiona apenas os 2 conteúdos que mais geraram mensagens no Direct.',
    commonMistake:
      'Colocar dinheiro em tráfego pago antes de validar se a página ou o atendimento no WhatsApp realmente convertem visitantes em vendas.',
  },
  {
    id: 'lib-f4-canais-venda',
    moduleId: 4,
    phaseLabel: 'Fase 04',
    title: 'Canais de Venda',
    shortDefinition: 'Onde a transação financeira realmente acontece com o menor número possível de cliques.',
    definition:
      'Canal de venda é o balcão onde o dinheiro entra: WhatsApp Business, E-commerce próprio, Marketplaces, plataforma de pagamento ou loja física. Quanto menor a fricção para escolher, tirar uma última dúvida e pagar por Pix ou cartão, maior a taxa de conversão.',
    physicalExample:
      'Balcão com Pix via QR Code visível na hora e catálogo com preços no WhatsApp Business para pedidos de retirada rápida.',
    digitalExample:
      'Página de oferta enxuta conectada a checkout rápido (Pix/cartão em 1 clique) e botão de WhatsApp apenas para dúvidas comerciais diretas.',
    commonMistake:
      'Exigir cadastro de 12 campos, troca de 15 áudios ou espera de orçamento manual para comprar um produto simples de ticket baixo.',
  },
  {
    id: 'lib-f4-rp-parcerias',
    moduleId: 4,
    phaseLabel: 'Fase 04',
    title: 'RP e Parcerias',
    shortDefinition: 'Alianças com negócios e criadores que já possuem a atenção e a confiança do seu cliente ideal.',
    definition:
      'Relações Públicas e parcerias estratégicas encurtam meses de construção de autoridade. Você identifica quem atende o mesmo público sem ser concorrente direto e propõe uma ação ganha-ganha (indicação com benefício, evento conjunto, brinde cruzado ou aula convidada).',
    physicalExample:
      'Um pet shop novo faz parceria com clínicas veterinárias e condomínios da região oferecendo voucher de primeiro banho com desconto.',
    digitalExample:
      'Um software ou consultoria faz live conjunta com uma contabilidade digital que já atende milhares de MEIs e divide comissão por indicação.',
    commonMistake:
      'Mandar mensagem pedindo "divulgação de graça" em vez de apresentar uma proposta clara de benefício mútuo para o parceiro e o público dele.',
  },

  // FASE 5 — Atendimento Pós-Venda e Expansão do Negócio
  {
    id: 'lib-f5-customer-success',
    moduleId: 5,
    phaseLabel: 'Fase 05',
    title: 'Customer Success',
    shortDefinition: 'Acompanhamento ativo para garantir que o cliente use o produto e alcance o resultado prometido.',
    definition:
      'Customer Success (Sucesso do Cliente) não espera o cliente reclamar: logo após a compra, você cria um "primeiro ganho rápido" (onboarding simples, checklist de uso ou acompanhamento em 7 dias) para ter certeza de que ele tirou proveito do que pagou.',
    physicalExample:
      'Uma loja de colchões ou bicicletas envia mensagem 7 dias após a entrega perguntando sobre adaptação e dando dicas de conservação.',
    digitalExample:
      'Um curso ou consultoria envia guia de 15 minutos no dia da compra para garantir que o aluno conclua a primeira etapa sem travar.',
    commonMistake:
      'Comemorar quando o pagamento cai e sumir completamente depois, deixando o cliente perdido e sem resultado para indicar ou recomprar.',
  },
  {
    id: 'lib-f5-resolucao-conflitos',
    moduleId: 5,
    phaseLabel: 'Fase 05',
    title: 'Resolução de Conflitos',
    shortDefinition: 'Método rápido e empático para transformar uma experiência ruim em fidelidade e respeito.',
    definition:
      'Problemas acontecem em qualquer empresa; o que define a reputação é a velocidade da resposta. Ouça sem ficar na defensiva, reconheça o impacto no cliente, resolva o problema concreto na hora e corrija a causa raiz para não repetir com o próximo.',
    physicalExample:
      'Um pedido atrasou ou veio errado: peça desculpa objetiva, reenvie com prioridade no mesmo dia e inclua um mimo ou crédito para a próxima compra.',
    digitalExample:
      'Um aluno teve falha no acesso: resolva o acesso em menos de 30 minutos no WhatsApp e atualize o e-mail automático para que ninguém mais erre o passo.',
    commonMistake:
      'Discutir para provar que "a culpa foi dos Correios ou do cliente" ou demorar dias para responder uma reclamação simples.',
  },
  {
    id: 'lib-f5-nps',
    moduleId: 5,
    phaseLabel: 'Fase 05',
    title: 'Pesquisa NPS',
    shortDefinition: 'Métrica simples de lealdade baseada em uma pergunta de 0 a 10 para medir satisfação real.',
    definition:
      'Desenvolvido por Fred Reichheld em "A Pergunta Definitiva 2.0", o NPS pergunta: "De 0 a 10, o quanto você indicaria nossa empresa para um amigo?" O cálculo é (% Promotores notas 9–10) menos (% Detratores notas 0–6), revelando se o negócio cresce por indicação ou perde clientes em silêncio.',
    physicalExample:
      'QR Code discreto na nota ou mensagem automática pós-serviço com 1 clique para nota de 0 a 10 e campo aberto "O que podemos melhorar?".',
    digitalExample:
      'Formulário rápido após a conclusão do projeto ou módulo calculando o NPS mensal e acionando contato pessoal com quem deu nota baixa.',
    commonMistake:
      'Aplicar pesquisas enormes com 25 perguntas obrigatórias que ninguém responde — ou coletar as notas e nunca agir sobre os comentários.',
  },
  {
    id: 'lib-f5-retencao-upsell-crosssell',
    moduleId: 5,
    phaseLabel: 'Fase 05',
    title: 'Retenção (Upsell e Cross-sell)',
    shortDefinition: 'Estratégias para aumentar o faturamento por cliente vendendo melhorias ou complementos úteis.',
    definition:
      'Conquistar um cliente novo custa bem mais caro do que vender de novo para quem já confia em você. Upsell oferece uma versão mais completa ou recorrente do que ele já comprou; Cross-sell oferece um produto complementar que resolve o próximo passo da jornada.',
    physicalExample:
      'Na cafeteria: oferecer grão moído para levar para casa (cross-sell) ou assinatura mensal de 4 pacotes semanais (upsell).',
    digitalExample:
      'Após um cliente concluir um diagnóstico inicial, oferecer acompanhamento mensal (upsell) ou um pacote de templates prontos (cross-sell).',
    commonMistake:
      'Empurrar ofertas caras logo após o pagamento antes mesmo de o cliente ter tido sucesso e confiança com a primeira compra.',
  },
  {
    id: 'lib-f5-plano-escala',
    moduleId: 5,
    phaseLabel: 'Fase 05',
    title: 'Plano de Escala',
    shortDefinition: 'Preparação de processos, caixa e modelo operacional para crescer 10x sem quebrar a entrega.',
    definition:
      'Escalar não é apenas vender mais — é crescer a receita em ritmo muito maior do que os custos e sem depender 100% do seu tempo braçal. Antes de expandir, faça o "teste de estresse 10x": identifique o primeiro gargalo que quebraria e documente processos padronizados.',
    physicalExample:
      'Padronizar receitas, fichas técnicas e treinamento em vídeo antes de abrir a segunda unidade ou iniciar modelo de franquia.',
    digitalExample:
      'Transformar entregas repetitivas de consultoria em produto escalável (turmas, licenças ou software) com suporte documentado.',
    commonMistake:
      'Acelerar anúncios e vendas 5x antes de padronizar a operação, gerando atrasos em massa, cancelamentos e queimando a reputação da marca.',
  },
];
