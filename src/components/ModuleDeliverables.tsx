import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { LAUNCH_CHECKLIST_ITEMS } from '../data/courseContent';
import {
  BrandMvpData,
  BusinessModelCanvasData,
  CapexItem,
  CourseProgressState,
  FinancialModelInputs,
  LaunchPlanData,
  ModuleId,
  ScaleNpsData,
} from '../types/course';
import {
  calculateFinancialModel,
  calculateNpsMetrics,
  formatCurrencyBRL,
} from '../utils/courseEngine';

interface ModuleDeliverablesProps {
  moduleId: ModuleId;
  state: CourseProgressState;
  onUpdateCanvas: (patch: Partial<BusinessModelCanvasData>) => void;
  onUpdateFinancial: (updater: (prev: FinancialModelInputs) => FinancialModelInputs) => void;
  onUpdateBrandMvp: (patch: Partial<BrandMvpData>) => void;
  onUpdateLaunchPlan: (patch: Partial<LaunchPlanData>) => void;
  onUpdateScaleNps: (patch: Partial<ScaleNpsData>) => void;
}

const CANVAS_FIELDS: {
  key: keyof Omit<BusinessModelCanvasData, 'dominioVerificado' | 'inpiVerificado'>;
  label: string;
  hint: string;
}[] = [
  { key: 'propostaValor', label: 'Proposta de Valor', hint: 'Qual problema urgente você resolve melhor?' },
  { key: 'segmentoClientes', label: 'Segmento de Clientes', hint: 'Quem paga e qual nicho você domina primeiro?' },
  { key: 'canais', label: 'Canais', hint: 'Como o cliente descobre e recebe sua oferta?' },
  { key: 'relacionamento', label: 'Relacionamento', hint: 'Como você atende, retém e cria comunidade?' },
  { key: 'fontesReceita', label: 'Fontes de Receita', hint: 'Venda avulsa, assinatura, pacote ou serviço?' },
  { key: 'recursosChave', label: 'Recursos-Chave', hint: 'O que é indispensável para entregar?' },
  { key: 'atividadesChave', label: 'Atividades-Chave', hint: 'Quais ações diárias geram valor real?' },
  { key: 'parceriasChave', label: 'Parcerias-Chave', hint: 'Fornecedores, afiliados, contabilidade...' },
  { key: 'estruturaCustos', label: 'Estrutura de Custos', hint: 'Principais custos fixos e variáveis.' },
];

const COMM_CHANNELS = ['Instagram', 'TikTok', 'LinkedIn', 'Blog / SEO', 'YouTube', 'WhatsApp Business'];
const SALES_CHANNELS = ['Hotmart', 'WhatsApp Business', 'E-commerce próprio', 'Marketplaces', 'Ponto Físico'];

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 text-sm text-[#0F172A] placeholder-[#94A3B8] bg-[#FFFFFF] border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D2538] focus:border-[#0D2538]';

export function ModuleDeliverables({
  moduleId,
  state,
  onUpdateCanvas,
  onUpdateFinancial,
  onUpdateBrandMvp,
  onUpdateLaunchPlan,
  onUpdateScaleNps,
}: ModuleDeliverablesProps) {
  const [newCapexName, setNewCapexName] = useState('');
  const [newCapexCost, setNewCapexCost] = useState('');
  const [newCapexPriority, setNewCapexPriority] = useState<'preciso' | 'bom'>('preciso');

  if (moduleId === 1) {
    const c = state.canvas;
    return (
      <div className="space-y-6">
        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-[#0F172A]">
              Proteção de Nome (Registro.br e INPI)
            </h4>
            <p className="text-xs text-[#475569] mt-0.5">
              Confirme antes de investir em identidade visual ou embalagens.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={c.dominioVerificado}
                onChange={(e) => onUpdateCanvas({ dominioVerificado: e.target.checked })}
                className="w-4 h-4 rounded accent-[#0D2538]"
              />
              <span>Domínio .com.br verificado</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={c.inpiVerificado}
                onChange={(e) => onUpdateCanvas({ inpiVerificado: e.target.checked })}
                className="w-4 h-4 rounded accent-[#0D2538]"
              />
              <span>Busca no INPI realizada</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CANVAS_FIELDS.map((field) => (
            <div
              key={field.key}
              className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4"
            >
              <label
                htmlFor={`canvas-${field.key}`}
                className="block text-sm font-semibold text-[#0F172A] mb-1"
              >
                {field.label}
              </label>
              <p className="text-xs text-[#475569] mb-2">{field.hint}</p>
              <textarea
                id={`canvas-${field.key}`}
                rows={3}
                value={c[field.key]}
                onChange={(e) => onUpdateCanvas({ [field.key]: e.target.value })}
                placeholder="Escreva de forma direta..."
                className="w-full px-3 py-2 text-sm text-[#0F172A] placeholder-[#94A3B8] bg-[#FFFFFF] border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (moduleId === 2) {
    const fin = state.financial;
    const result = calculateFinancialModel(fin);

    const handleAddCapex = () => {
      const parsedCost = Number(newCapexCost);
      if (!newCapexName.trim() || !Number.isFinite(parsedCost) || parsedCost <= 0) return;
      const item: CapexItem = {
        id: `cap-${Date.now()}`,
        name: newCapexName.trim(),
        cost: parsedCost,
        priority: newCapexPriority,
      };
      onUpdateFinancial((prev) => ({
        ...prev,
        capexItems: [...prev.capexItems, item],
      }));
      setNewCapexName('');
      setNewCapexCost('');
    };

    const handleToggleCapexPriority = (id: string) => {
      onUpdateFinancial((prev) => ({
        ...prev,
        capexItems: prev.capexItems.map((item) =>
          item.id === id
            ? { ...item, priority: item.priority === 'preciso' ? 'bom' : 'preciso' }
            : item
        ),
      }));
    };

    const handleRemoveCapex = (id: string) => {
      onUpdateFinancial((prev) => ({
        ...prev,
        capexItems: prev.capexItems.filter((item) => item.id !== id),
      }));
    };

    return (
      <div className="space-y-6">
        {!state.financialCalibrated && (
          <div className="bg-[#F6F7F9] border border-[#CBD5E1] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#475569]">
              Os valores abaixo são um modelo inicial. Ajuste com os números do seu projeto ou confirme para validar este entregável.
            </p>
            <button
              type="button"
              onClick={() => onUpdateFinancial((prev) => ({ ...prev }))}
              className="px-4 py-2 text-xs font-medium text-white bg-[#0D2538] rounded-lg hover:bg-[#14354F] transition-colors whitespace-nowrap shrink-0"
            >
              Confirmar simulação
            </button>
          </div>
        )}

        {/* Live Financial Output Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs text-[#475569]">CAPEX Essencial</div>
            <div className="mt-1 font-mono text-xl font-semibold text-[#0F172A] tabular-nums">
              {formatCurrencyBRL(result.capexEssential)}
            </div>
            <div className="mt-1 text-xs text-[#475569]">
              Adiado: {formatCurrencyBRL(result.capexOptional)}
            </div>
          </div>

          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs text-[#475569]">Custo Fixo Mensal</div>
            <div className="mt-1 font-mono text-xl font-semibold text-[#0F172A] tabular-nums">
              {formatCurrencyBRL(result.monthlyFixedCost)}
            </div>
            <div className="mt-1 text-xs text-[#475569]">Com 0 vendas no mês</div>
          </div>

          <div className="bg-[#0D2538] rounded-xl p-4 text-white">
            <div className="text-xs text-slate-300 font-medium">Ponto de Equilíbrio</div>
            <div className="mt-1 font-mono text-xl font-semibold text-[#C8E01E] tabular-nums">
              {result.breakEvenUnits !== null ? `${result.breakEvenUnits} vendas` : 'Inviável'}
            </div>
            <div className="mt-1 text-xs text-slate-300 font-mono tabular-nums">
              {result.breakEvenRevenue !== null
                ? `${formatCurrencyBRL(result.breakEvenRevenue)}/mês`
                : 'Ajuste preço ou custo'}
            </div>
          </div>

          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs text-[#475569]">
              Caixa Inicial ({fin.reserveMonths}m giro)
            </div>
            <div className="mt-1 font-mono text-xl font-semibold text-[#0F172A] tabular-nums">
              {formatCurrencyBRL(result.initialCashNeeded)}
            </div>
            <div className="mt-1 text-xs text-[#475569] font-mono tabular-nums">
              Giro: {formatCurrencyBRL(result.recommendedWorkingCapital)}
            </div>
          </div>
        </div>

        {/* Viability Diagnosis Banner */}
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            result.viability === 'saudavel'
              ? 'bg-[#F6F7F9] border-[#E2E8F0] text-[#0F172A]'
              : result.viability === 'atencao'
              ? 'bg-amber-50 border-amber-200 text-amber-950'
              : 'bg-red-50 border-red-200 text-red-950'
          }`}
        >
          {result.viability === 'saudavel' ? (
            <CheckCircle2 className="w-5 h-5 text-[#0D2538] shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          )}
          <div className="text-sm">
            <span className="font-semibold">
              {result.viabilityLabel} · Margem de contribuição:{' '}
              <span className="font-mono tabular-nums">
                {formatCurrencyBRL(result.unitContributionMargin)} ({result.contributionMarginPct}%)
              </span>
            </span>
            <p className="text-xs mt-1 text-[#475569]">{result.viabilityMessage}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CAPEX Editor */}
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-5 space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-[#0F172A]">
                1. Investimento Inicial (CAPEX)
              </h4>
              <p className="text-xs text-[#475569] mt-0.5">
                Separe o que é obrigatório para abrir do que pode esperar.
              </p>
            </div>

            <div className="space-y-2">
              {fin.capexItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-[#0F172A] truncate">{item.name}</div>
                    <div className="text-xs font-mono text-[#475569] tabular-nums">
                      {formatCurrencyBRL(item.cost)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleCapexPriority(item.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                      item.priority === 'preciso'
                        ? 'bg-[#0D2538] border-[#0D2538] text-white'
                        : 'bg-[#F6F7F9] border-[#CBD5E1] text-[#475569]'
                    }`}
                  >
                    {item.priority === 'preciso' ? 'Preciso ter' : 'Bom ter'}
                  </button>
                  <button
                    type="button"
                    aria-label={`Remover item ${item.name}`}
                    onClick={() => handleRemoveCapex(item.id)}
                    className="p-1.5 text-[#94A3B8] hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                aria-label="Nome do novo gasto inicial"
                value={newCapexName}
                onChange={(e) => setNewCapexName(e.target.value)}
                placeholder="Novo item (ex.: Forno, câmera)"
                className="sm:col-span-5 px-3 py-2 text-xs text-[#0F172A] placeholder-[#94A3B8] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
              />
              <input
                type="number"
                min={0}
                aria-label="Valor em reais do gasto inicial"
                value={newCapexCost}
                onChange={(e) => setNewCapexCost(e.target.value)}
                placeholder="Valor R$"
                className="sm:col-span-3 px-3 py-2 text-xs font-mono text-[#0F172A] placeholder-[#94A3B8] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
              />
              <select
                aria-label="Prioridade do gasto inicial"
                value={newCapexPriority}
                onChange={(e) => setNewCapexPriority(e.target.value as 'preciso' | 'bom')}
                className="sm:col-span-2 px-2 py-2 text-xs rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
              >
                <option value="preciso">Preciso</option>
                <option value="bom">Bom ter</option>
              </select>
              <button
                type="button"
                onClick={handleAddCapex}
                className="sm:col-span-2 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-white bg-[#0D2538] rounded-lg hover:bg-[#14354F] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Fixed costs + Pricing */}
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <div>
              <h4 className="text-sm font-semibold text-[#0F172A]">
                2. Custos Fixos & Precificação Unitária
              </h4>
              <p className="text-xs text-[#475569] mt-0.5">
                Simule preço, custo variável e reserva de capital de giro.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  ['contabilidadeCnpj', 'Contabilidade / CNPJ (R$)'],
                  ['ferramentasSoftware', 'Ferramentas & Automação (R$)'],
                  ['aluguelInfra', 'Aluguel / Internet / Luz (R$)'],
                  ['terceirosMarketing', 'Terceiros: Mkt, Design, Jurídico (R$)'],
                  ['proLaboreEquipe', 'Equipe / Encargos / Pró-labore (R$)'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label
                    htmlFor={`fixed-${key}`}
                    className="block text-xs font-medium text-[#475569] mb-1"
                  >
                    {label}
                  </label>
                  <input
                    id={`fixed-${key}`}
                    type="number"
                    min={0}
                    value={fin.fixedCosts[key]}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value) || 0);
                      onUpdateFinancial((prev) => ({
                        ...prev,
                        fixedCosts: { ...prev.fixedCosts, [key]: val },
                      }));
                    }}
                    className="w-full px-3 py-1.5 text-sm font-mono tabular-nums text-[#0F172A] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                  />
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="unit-price"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Preço de venda (R$)
                </label>
                <input
                  id="unit-price"
                  type="number"
                  min={0}
                  value={fin.unitPrice}
                  onChange={(e) =>
                    onUpdateFinancial((prev) => ({
                      ...prev,
                      unitPrice: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full px-3 py-1.5 text-sm font-mono tabular-nums text-[#0F172A] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                />
              </div>

              <div>
                <label
                  htmlFor="unit-variable"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Custo variável / un. (R$)
                </label>
                <input
                  id="unit-variable"
                  type="number"
                  min={0}
                  value={fin.unitVariableCost}
                  onChange={(e) =>
                    onUpdateFinancial((prev) => ({
                      ...prev,
                      unitVariableCost: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full px-3 py-1.5 text-sm font-mono tabular-nums text-[#0F172A] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                />
              </div>

              <div>
                <label
                  htmlFor="reserve-months"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Capital de giro: {fin.reserveMonths} meses
                </label>
                <input
                  id="reserve-months"
                  type="range"
                  min={1}
                  max={6}
                  value={fin.reserveMonths}
                  onChange={(e) =>
                    onUpdateFinancial((prev) => ({
                      ...prev,
                      reserveMonths: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-[#0D2538] mt-2"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === 3) {
    const b = state.brandMvp;
    const toggleChannel = (channel: string) => {
      const exists = b.primaryChannels.includes(channel);
      const next = exists
        ? b.primaryChannels.filter((c) => c !== channel)
        : [...b.primaryChannels, channel];
      onUpdateBrandMvp({ primaryChannels: next });
    };

    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="brand-archetype" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Personalidade da Marca (Se fosse uma pessoa)
            </label>
            <input
              id="brand-archetype"
              type="text"
              value={b.brandArchetype}
              onChange={(e) => onUpdateBrandMvp({ brandArchetype: e.target.value })}
              placeholder="Ex.: Mentor prático, direto e sem formalidade excessiva"
              className={INPUT_CLASS}
            />
          </div>

          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="brand-voice" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Tom de Voz & Vocabulário
            </label>
            <input
              id="brand-voice"
              type="text"
              value={b.voiceTone}
              onChange={(e) => onUpdateBrandMvp({ voiceTone: e.target.value })}
              placeholder="Ex.: Clara, energética, sem jargões e com exemplos reais"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 space-y-3">
          <div>
            <div className="text-sm font-semibold text-[#0F172A]">
              Canais Prioritários de Comunicação (1 ou 2 focos)
            </div>
            <p className="text-xs text-[#475569]">
              Consistência em poucos canais vence presença dispersa em todas as redes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {COMM_CHANNELS.map((ch) => {
              const selected = b.primaryChannels.includes(ch);
              return (
                <button
                  key={ch}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleChannel(ch)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#0D2538] border-[#0D2538] text-white'
                      : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#475569] hover:border-[#0D2538]'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="brand-visual" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Direção Visual Mínima (Cores, Estilo e Fotos)
            </label>
            <textarea
              id="brand-visual"
              rows={3}
              value={b.visualDirection}
              onChange={(e) => onUpdateBrandMvp({ visualDirection: e.target.value })}
              placeholder="Ex.: Estética clara e editorial (#FFFFFF + #0D2538), detalhes em #C8E01E e tipografia limpa."
              className={INPUT_CLASS}
            />
          </div>

          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="mvp-hypothesis" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Hipótese do MVP (Startup Enxuta — Eric Ries)
            </label>
            <textarea
              id="mvp-hypothesis"
              rows={3}
              value={b.mvpHypothesis}
              onChange={(e) => onUpdateBrandMvp({ mvpHypothesis: e.target.value })}
              placeholder="Ex.: Se oferecermos um lote piloto de 15 vagas com acesso interativo, validaremos disposição de pagamento em 14 dias."
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="mvp-budget" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Teto para testar o MVP (R$)
            </label>
            <input
              id="mvp-budget"
              type="number"
              min={0}
              value={b.mvpBudgetLimit}
              onChange={(e) =>
                onUpdateBrandMvp({ mvpBudgetLimit: Math.max(0, Number(e.target.value) || 0) })
              }
              className={`${INPUT_CLASS} font-mono tabular-nums`}
            />
          </div>

          <div className="md:col-span-2 bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="customer-journey" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Resumo da Jornada do Cliente (5 As do Marketing 4.0)
            </label>
            <input
              id="customer-journey"
              type="text"
              value={b.customerJourneyNote}
              onChange={(e) => onUpdateBrandMvp({ customerJourneyNote: e.target.value })}
              placeholder="Ex.: Descoberta no Reels -> Linktree -> FAQ -> compra Hotmart -> certificado."
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === 4) {
    const l = state.launchPlan;
    const toggleSalesChannel = (ch: string) => {
      const exists = l.salesChannels.includes(ch);
      const next = exists
        ? l.salesChannels.filter((c) => c !== ch)
        : [...l.salesChannels, ch];
      onUpdateLaunchPlan({ salesChannels: next });
    };

    const toggleCheck = (id: string) => {
      onUpdateLaunchPlan({
        launchChecklist: {
          ...l.launchChecklist,
          [id]: !l.launchChecklist[id],
        },
      });
    };

    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="launch-date" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Data-Alvo do Lançamento
            </label>
            <input
              id="launch-date"
              type="text"
              value={l.launchDateLabel}
              onChange={(e) => onUpdateLaunchPlan({ launchDateLabel: e.target.value })}
              placeholder="Ex.: Dia 10 do próximo mês"
              className={INPUT_CLASS}
            />
          </div>

          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="paid-budget" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Verba Teste: Google / Meta Ads (R$)
            </label>
            <input
              id="paid-budget"
              type="number"
              min={0}
              value={l.paidBudget}
              onChange={(e) =>
                onUpdateLaunchPlan({ paidBudget: Math.max(0, Number(e.target.value) || 0) })
              }
              className={`${INPUT_CLASS} font-mono tabular-nums`}
            />
          </div>

          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-sm font-semibold text-[#0F172A] mb-2">
              Canais de Fechamento
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SALES_CHANNELS.map((ch) => {
                const active = l.salesChannels.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSalesChannel(ch)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors ${
                      active
                        ? 'bg-[#0D2538] border-[#0D2538] text-white'
                        : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#475569]'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="teaser-hook" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Gancho de Antecipação & Teaser
            </label>
            <textarea
              id="teaser-hook"
              rows={3}
              value={l.teaserHook}
              onChange={(e) => onUpdateLaunchPlan({ teaserHook: e.target.value })}
              placeholder="Ex.: Mostrando durante 7 dias como montamos o negócio real..."
              className={INPUT_CLASS}
            />
          </div>

          <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
            <label htmlFor="organic-strategy" className="block text-sm font-semibold text-[#0F172A] mb-1">
              Tráfego Orgânico + RP & Parcerias
            </label>
            <textarea
              id="organic-strategy"
              rows={3}
              value={l.organicStrategy}
              onChange={(e) => onUpdateLaunchPlan({ organicStrategy: e.target.value })}
              placeholder="Ex.: SEO + 4 Reels educativos + parcerias com Linktree para a Hotmart."
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
          <label htmlFor="partners-target" className="block text-sm font-semibold text-[#0F172A] mb-1">
            Alvos de Parcerias e Afiliados Iniciais
          </label>
          <input
            id="partners-target"
            type="text"
            value={l.partnershipTarget}
            onChange={(e) => onUpdateLaunchPlan({ partnershipTarget: e.target.value })}
            placeholder="Ex.: Contadores digitais para MEI, ligas universitárias e microcriadores"
            className={INPUT_CLASS}
          />
        </div>

        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 space-y-2.5">
          <div className="text-sm font-semibold text-[#0F172A]">
            Checklist Pré-Voo dos 14 Dias de Lançamento
          </div>
          {LAUNCH_CHECKLIST_ITEMS.map((item) => (
            <label
              key={item.id}
              className="flex items-start gap-2.5 text-sm text-[#475569] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={Boolean(l.launchChecklist[item.id])}
                onChange={() => toggleCheck(item.id)}
                className="mt-1 w-4 h-4 rounded accent-[#0D2538]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  // Module 5: NPS Calculator + 10x Scale Stress Test
  const s = state.scaleNps;
  const nps = calculateNpsMetrics(s.promoters, s.passives, s.detractors);

  return (
    <div className="space-y-6">
      <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-[#0F172A]">
              Simulador de NPS — A Pergunta Definitiva 2.0 (Fred Reichheld)
            </h4>
            <p className="text-xs text-[#475569] mt-0.5">
              Fórmula: % Promotores (notas 9–10) − % Detratores (notas 0–6).
            </p>
          </div>
          <div className="text-left sm:text-right">
            <div className="font-mono text-3xl font-bold text-[#0D2538] tabular-nums">
              {nps.score !== null ? (nps.score > 0 ? `+${nps.score}` : nps.score) : '—'}
            </div>
            <div className="text-xs font-medium text-[#475569]">{nps.zoneLabel}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="nps-promoters" className="block text-xs font-medium text-[#475569] mb-1">
              Promotores (9–10) · {nps.promotersPct}%
            </label>
            <input
              id="nps-promoters"
              type="number"
              min={0}
              value={s.promoters}
              onChange={(e) =>
                onUpdateScaleNps({ promoters: Math.max(0, Number(e.target.value) || 0) })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums text-[#0F172A] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
            />
          </div>

          <div>
            <label htmlFor="nps-passives" className="block text-xs font-medium text-[#475569] mb-1">
              Neutros (7–8) · {nps.passivesPct}%
            </label>
            <input
              id="nps-passives"
              type="number"
              min={0}
              value={s.passives}
              onChange={(e) =>
                onUpdateScaleNps({ passives: Math.max(0, Number(e.target.value) || 0) })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums text-[#0F172A] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
            />
          </div>

          <div>
            <label htmlFor="nps-detractors" className="block text-xs font-medium text-[#475569] mb-1">
              Detratores (0–6) · {nps.detractorsPct}%
            </label>
            <input
              id="nps-detractors"
              type="number"
              min={0}
              value={s.detractors}
              onChange={(e) =>
                onUpdateScaleNps({ detractors: Math.max(0, Number(e.target.value) || 0) })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums text-[#0F172A] bg-[#FFFFFF] rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
            />
          </div>
        </div>

        <div
          className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
            nps.zone === 'excelencia' || nps.zone === 'qualidade'
              ? 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569]'
              : nps.zone === 'critica'
              ? 'bg-red-50 border-red-200 text-red-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <span className="font-semibold text-[#0F172A]">
            Ação recomendada ({nps.totalResponses} respostas):{' '}
          </span>
          {nps.recommendation}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
          <label htmlFor="cs-first-win" className="block text-sm font-semibold text-[#0F172A] mb-1">
            Customer Success: Primeira Vitória em 7 Dias
          </label>
          <textarea
            id="cs-first-win"
            rows={3}
            value={s.csFirstWin}
            onChange={(e) => onUpdateScaleNps({ csFirstWin: e.target.value })}
            placeholder="Ex.: O cliente conclui o primeiro uso com suporte ativo e vê resultado tangível na primeira semana."
            className={INPUT_CLASS}
          />
        </div>

        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
          <label htmlFor="upsell-offer" className="block text-sm font-semibold text-[#0F172A] mb-1">
            Estratégia de Upsell / Cross-sell
          </label>
          <textarea
            id="upsell-offer"
            rows={3}
            value={s.upsellOffer}
            onChange={(e) => onUpdateScaleNps({ upsellOffer: e.target.value })}
            placeholder="Ex.: Plano recorrente anual ou acompanhamento individual para clientes que finalizaram a primeira entrega."
            className={INPUT_CLASS}
          />
        </div>

        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
          <label htmlFor="scale-bottleneck" className="block text-sm font-semibold text-[#0F172A] mb-1">
            Teste de Estresse 10x: O que quebra primeiro?
          </label>
          <textarea
            id="scale-bottleneck"
            rows={3}
            value={s.scale10xBottleneck}
            onChange={(e) => onUpdateScaleNps({ scale10xBottleneck: e.target.value })}
            placeholder="Ex.: Atendimento manual e controle em planilha travam acima de 100 vendas mensais."
            className={INPUT_CLASS}
          />
        </div>

        <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4">
          <label htmlFor="scale-fix" className="block text-sm font-semibold text-[#0F172A] mb-1">
            Plano de Escala (Filiais, Novos Nichos ou Franquias)
          </label>
          <textarea
            id="scale-fix"
            rows={3}
            value={s.scale10xFix}
            onChange={(e) => onUpdateScaleNps({ scale10xFix: e.target.value })}
            placeholder="Ex.: Padronizar processos e automatizar checkout antes de expandir."
            className={INPUT_CLASS}
          />
        </div>
      </div>
    </div>
  );
}
