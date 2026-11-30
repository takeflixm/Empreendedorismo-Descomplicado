import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BONUS_BUDGET_ITEMS,
  calculateInitialBudgetSummary,
  exportBudgetToCsv,
  formatBudgetSummaryText,
  generateBeginnerAiRecommendation,
} from './bonusTools';
import { LIBRARY_TOPICS } from '../data/libraryContent';

test('calculateInitialBudgetSummary separates essential opening costs, monthly fixed and 3x working capital', () => {
  const summary = calculateInitialBudgetSummary([
    { id: '1', name: 'Domínio', category: 'capex', amount: 100, priority: 'essencial' },
    { id: '2', name: 'Móvel extra', category: 'capex', amount: 900, priority: 'adiavel' },
    { id: '3', name: 'Design mínimo', category: 'services_marketing', amount: 400, priority: 'essencial' },
    { id: '4', name: 'Anúncio opcional', category: 'services_marketing', amount: 600, priority: 'adiavel' },
    { id: '5', name: 'Contabilidade', category: 'fixed', amount: 300, priority: 'essencial' },
    { id: '6', name: 'Ferramentas', category: 'fixed', amount: 200, priority: 'essencial' },
    { id: '7', name: 'Sala maior', category: 'fixed', amount: 500, priority: 'adiavel' },
  ]);

  assert.equal(summary.essentialCapexTotal, 100);
  assert.equal(summary.essentialServicesMarketingTotal, 400);
  assert.equal(summary.essentialOpenTotal, 500);
  assert.equal(summary.monthlyFixedEssential, 500);
  assert.equal(summary.monthlyFixedOptional, 500);
  assert.equal(summary.monthlyFixedTotal, 1000);
  assert.equal(summary.suggestedWorkingCapital, 1500);
  assert.equal(summary.totalInitialCashNeeded, 2000);
  assert.equal(summary.postponedTotal, 2000);
});

test('exportBudgetToCsv and formatBudgetSummaryText include all items and calculated totals', () => {
  const summary = calculateInitialBudgetSummary(DEFAULT_BONUS_BUDGET_ITEMS);
  const csv = exportBudgetToCsv(DEFAULT_BONUS_BUDGET_ITEMS, summary);
  const text = formatBudgetSummaryText(DEFAULT_BONUS_BUDGET_ITEMS, summary, 'Café Raiz');

  assert.ok(csv.includes('Categoria;Item;Prioridade;Valor (BRL)'));
  assert.ok(csv.includes('Total Essencial para Abrir'));
  assert.ok(csv.includes('Capital de Giro Sugerido (3x Custo Fixo)'));
  assert.ok(text.includes('Café Raiz'));
  assert.ok(text.includes('Capital de Giro Sugerido (3x fixo)'));
});

test('generateBeginnerAiRecommendation customizes tool and prompt for niche and zero budget', () => {
  const rec = generateBeginnerAiRecommendation({
    goalId: 'whatsapp_sales',
    businessNiche: 'Confeitaria artesanal',
    budgetTier: 'zero',
    businessName: 'Doce Ponto',
  });

  assert.ok(rec.primaryTool.toLowerCase().includes('whatsapp'));
  assert.ok(rec.costSummary.includes('R$ 0'));
  assert.ok(rec.prompt.includes('Confeitaria artesanal'));
  assert.ok(rec.prompt.includes('Doce Ponto'));
  assert.ok(rec.prompt.includes('orçamento zero'));
});

test('LIBRARY_TOPICS covers all 23 required topics across Phases 1 to 5', () => {
  assert.equal(LIBRARY_TOPICS.length, 23);
  for (const phase of [1, 2, 3, 4, 5] as const) {
    const count = LIBRARY_TOPICS.filter((t) => t.moduleId === phase).length;
    assert.ok(count >= 4, `Phase ${phase} should have at least 4 topics`);
  }
  for (const topic of LIBRARY_TOPICS) {
    assert.ok(topic.definition.length > 20);
    assert.ok(topic.physicalExample.length > 15);
    assert.ok(topic.digitalExample.length > 15);
    assert.ok(topic.commonMistake.length > 15);
  }
});
