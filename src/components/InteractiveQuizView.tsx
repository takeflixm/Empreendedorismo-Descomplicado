import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, CheckCircle2, RotateCcw } from 'lucide-react';
import { GamificationSummary, ModuleId } from '../types/course';
import { DiagonalCtaButton } from './DotMatrixEmblem';

interface InteractiveQuizViewProps {
  summary: GamificationSummary;
  onOpenModule: (id: ModuleId) => void;
  onBackToMap: () => void;
}

interface QuizQuestion {
  id: string;
  phaseId: ModuleId;
  phaseLabel: string;
  reference: string;
  prompt: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    phaseId: 1,
    phaseLabel: 'Fase 01 · Validação e Canvas',
    reference: 'Empretec & Osterwalder',
    prompt:
      'Antes de investir em logotipo e estoque, qual validação evita escolher um nome ou nicho sem demanda real?',
    options: [
      {
        id: 'a',
        label: 'Criar a identidade visual completa e anunciar para todo o Brasil logo no dia 1.',
        isCorrect: false,
        explanation:
          'Atacar um mercado amplo sem validar dor real dispersa verba. Comece como peixe grande em um nicho claro.',
      },
      {
        id: 'b',
        label: 'Validar a dor com entrevistas de persona, checar domínio/INPI e preencher o Business Model Canvas.',
        isCorrect: true,
        explanation:
          'Correto! No Empretec + Canvas, clareza de proposta de valor, nicho específico e checagem de nome/INPI blindam a base do negócio.',
      },
      {
        id: 'c',
        label: 'Copiar exatamente o modelo de preço do maior concorrente nacional.',
        isCorrect: false,
        explanation:
          'Copiar preços sem entender sua proposta de valor e estrutura de custos gera guerra de preço sem margem.',
      },
    ],
  },
  {
    id: 'q2',
    phaseId: 2,
    phaseLabel: 'Fase 02 · Custos e Finanças',
    reference: 'Gestão de Riscos & CAPEX',
    prompt:
      'Um negócio tem Custo Fixo Mensal de R$ 2.000, preço de venda de R$ 150 e custo variável de R$ 50 por unidade. Qual o ponto de equilíbrio?',
    options: [
      {
        id: 'a',
        label: '14 vendas por mês (R$ 2.000 dividido pelo preço cheio de R$ 150).',
        isCorrect: false,
        explanation:
          'Erro clássico: o ponto de equilíbrio usa a margem de contribuição (Preço − Custo Variável), não o preço bruto.',
      },
      {
        id: 'b',
        label: '20 vendas por mês (R$ 2.000 divididos pela margem de contribuição de R$ 100).',
        isCorrect: true,
        explanation:
          'Exato! Cada venda deixa R$ 100 de margem de contribuição (R$ 150 − R$ 50). Com 20 vendas, os R$ 2.000 de custo fixo estão pagos.',
      },
      {
        id: 'c',
        label: '40 vendas por mês (R$ 2.000 divididos pelo custo variável de R$ 50).',
        isCorrect: false,
        explanation:
          'Você divide o custo fixo pela margem de contribuição (R$ 100), não pelo custo variável.',
      },
    ],
  },
  {
    id: 'q3',
    phaseId: 3,
    phaseLabel: 'Fase 03 · Marca e MVP',
    reference: 'A Startup Enxuta (Eric Ries)',
    prompt:
      'Qual é o objetivo central de lançar um MVP (Produto Mínimo Viável) antes de construir a versão definitiva?',
    options: [
      {
        id: 'a',
        label: 'Entregar algo inacabado para economizar esforço mesmo sem coletar aprendizado.',
        isCorrect: false,
        explanation:
          'MVP não é entrega desleixada; é a versão mais enxuta capaz de gerar valor real e provar uma hipótese com dados.',
      },
      {
        id: 'b',
        label: 'Testar a hipótese de valor com clientes reais gastando o mínimo de tempo e capital.',
        isCorrect: true,
        explanation:
          'Perfeito! O ciclo Construir → Medir → Aprender de Eric Ries evita gastar meses construindo algo que ninguém compra.',
      },
      {
        id: 'c',
        label: 'Substituir completamente a estratégia de branding e posicionamento da marca.',
        isCorrect: false,
        explanation:
          'Branding coerente e MVP caminham juntos: o MVP testa a entrega enquanto a marca constrói confiança desde o primeiro contato.',
      },
    ],
  },
  {
    id: 'q4',
    phaseId: 4,
    phaseLabel: 'Fase 04 · Lançamento (Go-to-Market)',
    reference: 'Marketing 4.0 (Philip Kotler)',
    prompt:
      'Qual combinação gera um lançamento mais previsível para quem está saindo do zero?',
    options: [
      {
        id: 'a',
        label: 'Cronograma de antecipação (teasers + lista VIP), conteúdo orgânico consistente, canal de fechamento claro e verba de teste medida.',
        isCorrect: true,
        explanation:
          'Na mosca! Antecipação reduz o custo de aquisição e garante que o tráfego pago amplifique uma oferta já aquecida.',
      },
      {
        id: 'b',
        label: 'Investir todo o capital de giro em anúncios pagos no primeiro dia sem ter página ou roteiro de WhatsApp.',
        isCorrect: false,
        explanation:
          'Tráfego pago sem funil de conversão e oferta testada queima caixa rapidamente.',
      },
      {
        id: 'c',
        label: 'Abrir 6 redes sociais ao mesmo tempo e esperar vendas orgânicas sem chamada para ação.',
        isCorrect: false,
        explanation:
          'Melhor dominar 1 ou 2 canais onde seu público realmente decide do que pulverizar energia sem CTA.',
      },
    ],
  },
  {
    id: 'q5',
    phaseId: 5,
    phaseLabel: 'Fase 05 · Pós-Venda & Escala',
    reference: 'A Pergunta Definitiva 2.0 (NPS)',
    prompt:
      'Antes de multiplicar vendas por 10x, qual combinação protege a reputação e o lucro do negócio?',
    options: [
      {
        id: 'a',
        label: 'Garantir a primeira vitória do cliente (Customer Success), medir NPS e mapear o principal gargalo operacional.',
        isCorrect: true,
        explanation:
          'Excelente! Escalar antes de resolver gargalos e retenção multiplica cancelamentos. Promotores ativos (NPS) financiam a escala.',
      },
      {
        id: 'b',
        label: 'Ignorar clientes atuais e focar 100% do tempo apenas em atrair novos compradores.',
        isCorrect: false,
        explanation:
          'Conquistar um novo cliente custa muito mais do que reter e vender novamente (upsell/cross-sell) para quem já confia em você.',
      },
      {
        id: 'c',
        label: 'Aumentar o preço em 300% sem alterar a entrega de valor ou ouvir detratores.',
        isCorrect: false,
        explanation:
          'Ouvir detratores e neutros revela exatamente onde ajustar o produto para aumentar valor percebido e margem.',
      },
    ],
  },
];

export function InteractiveQuizView({
  summary,
  onOpenModule,
  onBackToMap,
}: InteractiveQuizViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter((q) => {
    const selectedId = answers[q.id];
    return q.options.some((o) => o.id === selectedId && o.isCorrect);
  }).length;
  const isFinished = answeredCount === QUIZ_QUESTIONS.length;
  const scorePct = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

  const firstMissedPhase: ModuleId =
    QUIZ_QUESTIONS.find((q) => {
      const selectedId = answers[q.id];
      return !q.options.some((o) => o.id === selectedId && o.isCorrect);
    })?.phaseId ?? summary.recommendedModuleId;

  const canOpenRecommended = summary.moduleSummaries[firstMissedPhase].isUnlocked;

  const q = QUIZ_QUESTIONS[currentIdx];
  const selectedId = answers[q.id];
  const selectedOption = q.options.find((o) => o.id === selectedId);

  return (
    <div className="max-w-[720px] mx-auto space-y-8">
      {/* Focused Light Header */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar à trilha</span>
          </button>

          <span className="font-mono text-xs text-[#475569] tabular-nums">
            0{currentIdx + 1}/0{QUIZ_QUESTIONS.length} · {correctCount} acertos
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0F172A] leading-tight">
            Diagnóstico rápido das 5 fases
          </h1>
          <p className="editorial-prose text-[#475569]">
            Responda um cenário por vez para identificar qual módulo merece sua atenção imediata.
          </p>
        </div>

        <div className="h-1 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#C8E01E] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${answeredCount / QUIZ_QUESTIONS.length})` }}
          />
        </div>
      </section>

      {/* Step Selector */}
      <div className="flex items-center gap-2">
        {QUIZ_QUESTIONS.map((item, idx) => {
          const itemAnswered = Boolean(answers[item.id]);
          const active = idx === currentIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tabular-nums border transition-colors ${
                active
                  ? 'bg-[#0D2538] border-[#0D2538] text-white'
                  : itemAnswered
                  ? 'bg-[#C8E01E]/35 border-[#B4CB19] text-[#0F172A]'
                  : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569]'
              }`}
            >
              0{idx + 1}
            </button>
          );
        })}
      </div>

      {/* Single Active Scenario Card */}
      <AnimatePresence mode="wait">
        <motion.article
          key={q.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
            <span className="font-medium text-[#0D2538]">{q.phaseLabel}</span>
            <span className="font-mono">{q.reference}</span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0F172A] leading-snug">
            {q.prompt}
          </h2>

          <div className="space-y-2.5">
            {q.options.map((opt) => {
              const isSelected = selectedId === opt.id;
              const showCorrect = Boolean(selectedId) && opt.isCorrect;
              const showWrong = isSelected && !opt.isCorrect;

              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                  }
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-[15px] transition-colors flex items-start justify-between gap-3 ${
                    showCorrect
                      ? 'bg-[#F6F7F9] border-[#0D2538] text-[#0F172A] ring-1 ring-[#0D2538]'
                      : showWrong
                      ? 'bg-red-50 border-red-300 text-red-950'
                      : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                  }`}
                >
                  <span className="leading-relaxed">
                    <span className="font-mono text-xs uppercase text-[#0D2538] font-semibold mr-2.5">
                      {opt.id}.
                    </span>
                    {opt.label}
                  </span>
                  {showCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-[#0D2538] shrink-0 mt-1" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
              <p
                className={`text-sm leading-relaxed ${
                  selectedOption.isCorrect ? 'text-[#0F172A]' : 'text-red-900'
                }`}
              >
                {selectedOption.explanation}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                {summary.moduleSummaries[q.phaseId].isUnlocked && (
                  <DiagonalCtaButton
                    label={`Revisar Fase 0${q.phaseId}`}
                    tone="ghost"
                    arrow="up-right"
                    size="sm"
                    onClick={() => onOpenModule(q.phaseId)}
                  />
                )}

                {currentIdx < QUIZ_QUESTIONS.length - 1 && (
                  <DiagonalCtaButton
                    label="Próximo cenário"
                    tone="navy"
                    arrow="right"
                    onClick={() => setCurrentIdx((prev) => prev + 1)}
                  />
                )}
              </div>
            </div>
          )}
        </motion.article>
      </AnimatePresence>

      {/* Diagnostic Result Footer */}
      {isFinished && (
        <section className="bg-[#0D2538] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="font-mono text-xs text-[#C8E01E]">
              Diagnóstico concluído · {scorePct}% de acerto
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white">
              {scorePct >= 80
                ? 'Domínio sólido do método. Hora de executar seus entregáveis.'
                : `Prioridade recomendada: fortaleça a Fase 0${firstMissedPhase}.`}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setCurrentIdx(0);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Refazer</span>
            </button>
            <DiagonalCtaButton
              label={
                canOpenRecommended
                  ? `Abrir Fase 0${firstMissedPhase}`
                  : 'Voltar para fases'
              }
              tone="lime"
              arrow="right"
              onClick={() =>
                canOpenRecommended ? onOpenModule(firstMissedPhase) : onBackToMap()
              }
            />
          </div>
        </section>
      )}
    </div>
  );
}
