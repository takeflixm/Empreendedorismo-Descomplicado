import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  AiBudgetTier,
  AiGoalId,
  BudgetCategory,
  BudgetLineItem,
  BudgetPriority,
} from '../types/course';
import {
  AI_BUDGET_OPTIONS,
  AI_GOAL_OPTIONS,
  BUDGET_CATEGORY_LABELS,
  DEFAULT_BONUS_BUDGET_ITEMS,
  calculateInitialBudgetSummary,
  exportBudgetToCsv,
  formatBudgetSummaryText,
  generateBeginnerAiRecommendation,
} from '../utils/bonusTools';
import { formatCurrencyBRL } from '../utils/courseEngine';

interface BonusViewProps {
  businessName?: string;
}

type BonusTab = 'orcamento' | 'ia';

const BUDGET_STORAGE_KEY = 'empreendedorismo_bonus_budget_v1';

const QUICK_NICHE_CHIPS = [
  'Cafeteria artesanal',
  'Consultoria de marketing',
  'Loja de roupas online',
  'Serviços de estética',
  'Curso ou mentoria',
];

function loadInitialBudgetItems(): BudgetLineItem[] {
  try {
    const raw = window.localStorage.getItem(BUDGET_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage read errors
  }
  return DEFAULT_BONUS_BUDGET_ITEMS;
}

export function BonusView({ businessName }: BonusViewProps) {
  const [activeTab, setActiveTab] = useState<BonusTab>('orcamento');

  // Tab 1 state: Budget Simulator
  const [items, setItems] = useState<BudgetLineItem[]>(() => loadInitialBudgetItems());
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<BudgetCategory>('capex');
  const [newAmount, setNewAmount] = useState('');
  const [newPriority, setNewPriority] = useState<BudgetPriority>('essencial');
  const [budgetCopied, setBudgetCopied] = useState(false);

  // Tab 2 state: AI Director
  const [selectedGoal, setSelectedGoal] = useState<AiGoalId>('validate_idea_persona');
  const [businessNiche, setBusinessNiche] = useState('');
  const [budgetTier, setBudgetTier] = useState<AiBudgetTier>('zero');
  const [promptCopied, setPromptCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const budgetSummary = useMemo(
    () => calculateInitialBudgetSummary(items),
    [items]
  );

  const aiRecommendation = useMemo(
    () =>
      generateBeginnerAiRecommendation({
        goalId: selectedGoal,
        businessNiche,
        budgetTier,
        businessName,
      }),
    [selectedGoal, businessNiche, budgetTier, businessName]
  );

  const handleAddItem = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    const numericAmount = Math.max(0, Number(newAmount) || 0);
    if (!trimmed) return;

    const item: BudgetLineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      category: newCategory,
      amount: numericAmount,
      priority: newPriority,
    };

    setItems((prev) => [...prev, item]);
    setNewName('');
    setNewAmount('');
  };

  const handleUpdateItem = (id: string, patch: Partial<BudgetLineItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetBudget = () => {
    setItems(DEFAULT_BONUS_BUDGET_ITEMS);
  };

  const handleDownloadCsv = () => {
    const csvContent = exportBudgetToCsv(items, budgetSummary);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'orcamento-inicial-empreendedorismo.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyBudgetSummary = async () => {
    const text = formatBudgetSummaryText(items, budgetSummary, businessName);
    try {
      await navigator.clipboard.writeText(text);
      setBudgetCopied(true);
      window.setTimeout(() => setBudgetCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(aiRecommendation.prompt);
      setPromptCopied(true);
      window.setTimeout(() => setPromptCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <header className="space-y-4 border-b border-[#E2E8F0] pb-7">
        <div className="space-y-2">
          <div className="font-mono text-xs text-[#475569]">
            Ferramentas exclusivas · Aplicação prática
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0F172A]">
            Bônus do Aluno
          </h1>
          <p className="text-base text-[#475569] leading-[1.65] max-w-2xl">
            Duas ferramentas práticas para tirar seu negócio do papel gastando só o essencial e usando IA gratuita com inteligência.
          </p>
        </div>

        {/* Clean 2-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Ferramentas bônus"
          className="inline-flex flex-wrap gap-2 bg-[#FFFFFF] border border-[#E2E8F0] p-1.5 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orcamento'}
            onClick={() => setActiveTab('orcamento')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              activeTab === 'orcamento'
                ? 'bg-[#0D2538] text-white'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            01 · Simulador de Orçamento Inicial
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ia'}
            onClick={() => setActiveTab('ia')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              activeTab === 'ia'
                ? 'bg-[#0D2538] text-white'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            02 · Direcionador de IA para Iniciantes
          </button>
        </div>
      </header>

      {/* TAB 1: Initial Budget Simulator */}
      {activeTab === 'orcamento' && (
        <div className="space-y-7">
          {/* Punctual Navy Summary Card */}
          <section
            aria-label="Resumo do orçamento inicial"
            className="bg-[#0D2538] text-white rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <div className="font-mono text-xs text-slate-300">
                  Total Essencial para Abrir
                </div>
                <div
                  data-testid="budget-essential-open"
                  className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white tabular-nums"
                >
                  {formatCurrencyBRL(budgetSummary.essentialOpenTotal)}
                </div>
                <p className="text-xs text-slate-300">
                  CAPEX ({formatCurrencyBRL(budgetSummary.essentialCapexTotal)}) + Serviços/Mkt ({formatCurrencyBRL(budgetSummary.essentialServicesMarketingTotal)})
                </p>
              </div>

              <div className="space-y-1">
                <div className="font-mono text-xs text-slate-300">
                  Custo Fixo Mensal sem Vendas
                </div>
                <div
                  data-testid="budget-monthly-fixed"
                  className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white tabular-nums"
                >
                  {formatCurrencyBRL(budgetSummary.monthlyFixedEssential)}
                </div>
                <p className="text-xs text-slate-300">
                  {budgetSummary.monthlyFixedOptional > 0
                    ? `Total com adiáveis: ${formatCurrencyBRL(budgetSummary.monthlyFixedTotal)}/mês`
                    : 'Base mensal essencial para manter portas abertas'}
                </p>
              </div>

              <div className="space-y-1">
                <div className="font-mono text-xs text-slate-300">
                  Capital de Giro Sugerido (3× fixo)
                </div>
                <div
                  data-testid="budget-working-capital"
                  className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#C8E01E] tabular-nums"
                >
                  {formatCurrencyBRL(budgetSummary.suggestedWorkingCapital)}
                </div>
                <p className="text-xs text-slate-300">
                  Caixa total recomendado: {formatCurrencyBRL(budgetSummary.totalInitialCashNeeded)}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-slate-300">
                Ao marcar itens como <span className="text-white font-medium">"Pode esperar"</span>, você economiza{' '}
                <span className="font-mono text-[#C8E01E] font-medium">
                  {formatCurrencyBRL(budgetSummary.postponedTotal)}
                </span>{' '}
                no início.
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyBudgetSummary}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs sm:text-sm font-medium text-white transition-colors"
                >
                  {budgetCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C8E01E]" />
                      <span>Resumo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar resumo</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C8E01E] text-[#0F172A] hover:bg-[#d5ec2c] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Exportar CSV</span>
                </button>
              </div>
            </div>
          </section>

          {/* Add New Line Item Form */}
          <form
            onSubmit={handleAddItem}
            className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
                Adicionar item à planilha
              </h2>
              <button
                type="button"
                onClick={handleResetBudget}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar padrão</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-4">
                <label
                  htmlFor="budget-new-name"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Nome do custo ou serviço
                </label>
                <input
                  id="budget-new-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex.: Maquininha de cartão"
                  className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                />
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="budget-new-category"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Categoria
                </label>
                <select
                  id="budget-new-category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as BudgetCategory)}
                  className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                >
                  <option value="capex">Custos Iniciais (CAPEX)</option>
                  <option value="fixed">Custos Fixos Mensais</option>
                  <option value="services_marketing">Serviços / Marketing</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <label
                  htmlFor="budget-new-amount"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Valor (R$)
                </label>
                <input
                  id="budget-new-amount"
                  type="number"
                  min={0}
                  step={10}
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                />
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="budget-new-priority"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Prioridade
                </label>
                <select
                  id="budget-new-priority"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as BudgetPriority)}
                  className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                >
                  <option value="essencial">Essencial agora</option>
                  <option value="adiavel">Pode esperar</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D2538] text-white text-sm font-medium hover:bg-[#14354F] transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar item</span>
              </button>
            </div>
          </form>

          {/* 3 Clean Category Tables */}
          <div className="space-y-5">
            {(['capex', 'fixed', 'services_marketing'] as BudgetCategory[]).map(
              (catKey) => {
                const catItems = items.filter((item) => item.category === catKey);
                const catEssentialSum = catItems
                  .filter((i) => i.priority === 'essencial')
                  .reduce((acc, i) => acc + Math.max(0, Number(i.amount) || 0), 0);

                return (
                  <section
                    key={catKey}
                    aria-label={BUDGET_CATEGORY_LABELS[catKey]}
                    className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 py-4 bg-[#F6F7F9] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base sm:text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
                        {BUDGET_CATEGORY_LABELS[catKey]}
                      </h3>
                      <span className="font-mono text-xs text-[#475569] tabular-nums">
                        Essencial agora: <strong className="text-[#0F172A]">{formatCurrencyBRL(catEssentialSum)}</strong>
                      </span>
                    </div>

                    {catItems.length === 0 ? (
                      <div className="p-5 text-sm text-[#64748B]">
                        Nenhum item nesta categoria. Adicione acima se precisar.
                      </div>
                    ) : (
                      <div className="divide-y divide-[#E2E8F0]">
                        {catItems.map((item) => {
                          const isEssential = item.priority === 'essencial';
                          return (
                            <div
                              key={item.id}
                              className="px-5 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
                            >
                              <input
                                type="text"
                                aria-label={`Nome do item ${item.name}`}
                                value={item.name}
                                onChange={(e) =>
                                  handleUpdateItem(item.id, { name: e.target.value })
                                }
                                className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-transparent hover:border-[#E2E8F0] focus:border-[#0D2538] focus:bg-[#F6F7F9] text-sm text-[#0F172A] focus:outline-none"
                              />

                              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                                <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F6F7F9] p-0.5">
                                  <button
                                    type="button"
                                    aria-pressed={isEssential}
                                    onClick={() =>
                                      handleUpdateItem(item.id, { priority: 'essencial' })
                                    }
                                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                                      isEssential
                                        ? 'bg-[#0D2538] text-white'
                                        : 'text-[#475569] hover:text-[#0F172A]'
                                    }`}
                                  >
                                    Essencial agora
                                  </button>
                                  <button
                                    type="button"
                                    aria-pressed={!isEssential}
                                    onClick={() =>
                                      handleUpdateItem(item.id, { priority: 'adiavel' })
                                    }
                                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                                      !isEssential
                                        ? 'bg-[#C8E01E] text-[#0F172A]'
                                        : 'text-[#475569] hover:text-[#0F172A]'
                                    }`}
                                  >
                                    Pode esperar
                                  </button>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-mono text-[#64748B]">R$</span>
                                  <input
                                    type="number"
                                    min={0}
                                    step={10}
                                    aria-label={`Valor de ${item.name}`}
                                    value={item.amount}
                                    onChange={(e) =>
                                      handleUpdateItem(item.id, {
                                        amount: Math.max(0, Number(e.target.value) || 0),
                                      })
                                    }
                                    className="w-24 px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-right font-mono text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                                  />
                                </div>

                                <button
                                  type="button"
                                  aria-label={`Remover ${item.name}`}
                                  onClick={() => handleDeleteItem(item.id)}
                                  className="p-1.5 rounded-lg text-[#64748B] hover:text-red-700 hover:bg-red-50 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              }
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Beginner AI Director */}
      {activeTab === 'ia' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Inputs */}
          <section className="lg:col-span-5 bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-6">
            <div className="space-y-1">
              <div className="font-mono text-xs text-[#475569]">1. Configure seu cenário</div>
              <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
                O que você precisa resolver hoje?
              </h2>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-medium text-[#475569]">Objetivo principal</legend>
              <div className="grid grid-cols-1 gap-2">
                {AI_GOAL_OPTIONS.map((goal) => {
                  const selected = selectedGoal === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedGoal(goal.id)}
                      className={`text-left px-3.5 py-3 rounded-xl border transition-colors ${
                        selected
                          ? 'border-[#0D2538] bg-[#F6F7F9] ring-1 ring-[#0D2538]'
                          : 'border-[#E2E8F0] bg-[#FFFFFF] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#0F172A]">{goal.label}</div>
                      <div className="text-xs text-[#475569] mt-0.5">{goal.hint}</div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-2">
              <label
                htmlFor="ai-business-niche"
                className="block text-xs font-medium text-[#475569]"
              >
                Ramo do seu negócio
              </label>
              <input
                id="ai-business-niche"
                type="text"
                value={businessNiche}
                onChange={(e) => setBusinessNiche(e.target.value)}
                placeholder="Ex.: Cafeteria artesanal, consultoria de RH..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_NICHE_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setBusinessNiche(chip)}
                    className="px-2.5 py-1 rounded-md bg-[#F6F7F9] border border-[#E2E8F0] text-[11px] font-medium text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-medium text-[#475569]">
                Orçamento disponível para ferramentas
              </legend>
              <div className="grid grid-cols-1 gap-2">
                {AI_BUDGET_OPTIONS.map((tier) => {
                  const selected = budgetTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setBudgetTier(tier.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                        selected
                          ? 'border-[#0D2538] bg-[#F6F7F9] ring-1 ring-[#0D2538]'
                          : 'border-[#E2E8F0] bg-[#FFFFFF] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <span className="text-sm font-medium text-[#0F172A]">{tier.label}</span>
                      <span className="text-xs text-[#475569]">{tier.detail}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </section>

          {/* Right Column: Recommendation + Copyable Prompt */}
          <section className="lg:col-span-7 space-y-5">
            <div className="bg-[#0D2538] text-white rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="font-mono text-xs text-[#C8E01E]">
                Recomendação prática · {aiRecommendation.goalLabel}
              </div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-white">
                {aiRecommendation.primaryTool}
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                {aiRecommendation.whyThisChoice}
              </p>

              <div className="pt-3 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-slate-400">Custo: </span>
                  <span className="text-[#C8E01E] font-medium">
                    {aiRecommendation.costSummary}
                  </span>
                </div>
                <div className="text-slate-300">
                  Apoio: {aiRecommendation.supportingTools.join(' · ')}
                </div>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-base font-semibold text-[#0F172A]">
                Como aplicar em 3 passos
              </h3>
              <ol className="space-y-2.5">
                {aiRecommendation.nextSteps.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-3 text-sm text-[#475569]">
                    <span className="font-mono text-xs font-semibold text-[#0D2538] shrink-0">
                      0{index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs text-[#475569]">Pronto para colar</div>
                  <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
                    Prompt personalizado
                  </h3>
                </div>

                <button
                  type="button"
                  data-testid="copy-ai-prompt-btn"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D2538] text-white hover:bg-[#14354F] text-sm font-medium transition-colors"
                >
                  {promptCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C8E01E]" />
                      <span>Prompt copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar prompt</span>
                    </>
                  )}
                </button>
              </div>

              <pre
                data-testid="generated-ai-prompt"
                className="whitespace-pre-wrap font-sans text-sm text-[#0F172A] leading-relaxed bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 sm:p-5"
              >
                {aiRecommendation.prompt}
              </pre>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
