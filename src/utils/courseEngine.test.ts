import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCourseMilestoneTimeline,
  calculateFinancialModel,
  calculateNpsMetrics,
  getGamificationSummary,
  getHeatmapIntensity,
  mergeSavedState,
} from './courseEngine';
import {
  createDemoCompletedState,
  createEmptyCourseState,
} from '../data/courseContent';

test('initial empty state unlocks only Module 1 and starts at level 1 with 0 XP', () => {
  const state = createEmptyCourseState();
  const summary = getGamificationSummary(state);

  assert.equal(summary.totalXp, 0);
  assert.equal(summary.overallProgressPct, 0);
  assert.equal(summary.moduleSummaries[1].isUnlocked, true);
  assert.equal(summary.moduleSummaries[2].isUnlocked, false);
  assert.equal(summary.moduleSummaries[2].deliverableProgressPct, 0);
  assert.equal(summary.moduleSummaries[5].isUnlocked, false);
  assert.equal(summary.levelNumber, 1);
  assert.equal(summary.finalRewardUnlocked, false);
  assert.equal(summary.unlockedBadges.length, 0);
});

test('completing Module 1 checkpoint (>= 70%) unlocks Module 2 and awards Badge 1', () => {
  const state = createEmptyCourseState();
  state.completedLessons['m1-l1'] = true;
  state.completedLessons['m1-l2'] = true;
  state.completedLessons['m1-l3'] = true;
  state.completedLessons['m1-l4'] = true;
  state.reflectionAnswers['m1-r1'] = 'Clientes de cafés especiais do bairro perderiam curadoria prática.';
  state.reflectionAnswers['m1-r2'] = 'Escolhi ser peixe grande no nicho de escritórios remotos locais.';
  state.completedMissions['m1-ms1'] = true;
  state.completedMissions['m1-ms2'] = true;
  state.canvas.propostaValor = 'Café recém-torrado com entrega rápida';
  state.canvas.segmentoClientes = 'Jovens em trabalho remoto';
  state.canvas.canais = 'Instagram e WhatsApp';
  state.canvas.relacionamento = 'Clube mensal no WhatsApp';
  state.canvas.fontesReceita = 'Assinatura mensal recorrente';

  const summary = getGamificationSummary(state);
  assert.equal(summary.moduleSummaries[1].isCheckpointReached, true);
  assert.equal(summary.moduleSummaries[2].isUnlocked, true);
  assert.equal(summary.moduleSummaries[3].isUnlocked, false);
  assert.equal(summary.unlockedBadges.length, 1);
  assert.equal(summary.unlockedBadges[0].name, 'Arquiteto de Negócio');
  assert.equal(summary.recommendedModuleId, 2);
});

test('freeNavigationMode unlocks all 5 modules without granting unearned badges', () => {
  const state = createEmptyCourseState();
  state.freeNavigationMode = true;
  const summary = getGamificationSummary(state);

  assert.equal(summary.moduleSummaries[1].isUnlocked, true);
  assert.equal(summary.moduleSummaries[5].isUnlocked, true);
  assert.equal(summary.unlockedBadges.length, 0);
  assert.equal(summary.finalRewardUnlocked, false);
});

test('demo completed state reaches 100%, earns all 5 badges, and unlocks final reward', () => {
  const state = createDemoCompletedState();
  const summary = getGamificationSummary(state);

  assert.equal(summary.unlockedBadges.length, 5);
  assert.equal(summary.finalRewardUnlocked, true);
  assert.equal(summary.overallProgressPct, 100);
  assert.equal(summary.levelNumber, 5);
});

test('financial model calculates CAPEX split, fixed cost, break-even and working capital accurately', () => {
  const result = calculateFinancialModel({
    capexItems: [
      { id: '1', name: 'Essencial', cost: 1000, priority: 'preciso' },
      { id: '2', name: 'Opcional', cost: 2500, priority: 'bom' },
    ],
    fixedCosts: {
      contabilidadeCnpj: 200,
      ferramentasSoftware: 100,
      aluguelInfra: 500,
      terceirosMarketing: 200,
      proLaboreEquipe: 1000,
    },
    unitPrice: 200,
    unitVariableCost: 50,
    reserveMonths: 3,
  });

  assert.equal(result.capexEssential, 1000);
  assert.equal(result.capexOptional, 2500);
  assert.equal(result.monthlyFixedCost, 2000);
  assert.equal(result.unitContributionMargin, 150);
  assert.equal(result.contributionMarginPct, 75);
  assert.equal(result.breakEvenUnits, 14);
  assert.equal(result.breakEvenRevenue, 2800);
  assert.equal(result.recommendedWorkingCapital, 6000);
  assert.equal(result.initialCashNeeded, 7000);
  assert.equal(result.viability, 'saudavel');
});

test('financial model flags critical state when unit price does not cover variable cost', () => {
  const result = calculateFinancialModel({
    capexItems: [],
    fixedCosts: {
      contabilidadeCnpj: 200,
      ferramentasSoftware: 0,
      aluguelInfra: 0,
      terceirosMarketing: 0,
      proLaboreEquipe: 0,
    },
    unitPrice: 40,
    unitVariableCost: 55,
    reserveMonths: 3,
  });

  assert.equal(result.viability, 'critico');
  assert.equal(result.breakEvenUnits, null);
});

test('NPS calculation follows Fred Reichheld formula and classifies zones properly', () => {
  const excellence = calculateNpsMetrics(16, 3, 1); // 80% - 5% = 75
  assert.equal(excellence.score, 75);
  assert.equal(excellence.zone, 'excelencia');

  const quality = calculateNpsMetrics(14, 4, 2); // 70% - 10% = 60
  assert.equal(quality.score, 60);
  assert.equal(quality.zone, 'qualidade');

  const critical = calculateNpsMetrics(2, 3, 15); // 10% - 75% = -65
  assert.equal(critical.score, -65);
  assert.equal(critical.zone, 'critica');

  const empty = calculateNpsMetrics(0, 0, 0);
  assert.equal(empty.score, null);
  assert.equal(empty.zone, 'sem_dados');
});

test('mergeSavedState safely recovers from corrupted or partial storage payload', () => {
  const recovered = mergeSavedState({ freeNavigationMode: true, canvas: { dominioVerificado: true } });
  assert.equal(recovered.freeNavigationMode, true);
  assert.equal(recovered.canvas.dominioVerificado, true);
  assert.equal(recovered.canvas.inpiVerificado, false);
  assert.ok(recovered.financial.capexItems.length > 0);
});

test('getHeatmapIntensity maps completion percentages to 5 distinct intensity buckets', () => {
  assert.equal(getHeatmapIntensity(0), 0);
  assert.equal(getHeatmapIntensity(25), 1);
  assert.equal(getHeatmapIntensity(50), 2);
  assert.equal(getHeatmapIntensity(70), 3);
  assert.equal(getHeatmapIntensity(99), 3);
  assert.equal(getHeatmapIntensity(100), 4);
});

test('buildCourseMilestoneTimeline reflects empty, partial, and 100% completed states accurately', () => {
  const emptySummary = getGamificationSummary(createEmptyCourseState());
  const emptyTimeline = buildCourseMilestoneTimeline(emptySummary);

  assert.equal(emptyTimeline.milestones.length, 6);
  assert.equal(emptyTimeline.completedMilestonesCount, 0);
  assert.equal(emptyTimeline.timelineFillRatio, 0);
  assert.equal(emptyTimeline.activeMilestoneId, 'milestone-m1');
  assert.equal(emptyTimeline.heatmapRows.length, 5);
  assert.equal(emptyTimeline.heatmapRows[0].cells.length, 5);
  assert.equal(emptyTimeline.heatmapAveragePct, 0);

  const partialState = createEmptyCourseState();
  partialState.completedLessons['m1-l1'] = true;
  partialState.completedLessons['m1-l2'] = true;
  partialState.completedLessons['m1-l3'] = true;
  partialState.completedLessons['m1-l4'] = true;
  partialState.reflectionAnswers['m1-r1'] = 'Clientes de cafés especiais do bairro perderiam curadoria prática.';
  partialState.reflectionAnswers['m1-r2'] = 'Escolhi ser peixe grande no nicho de escritórios remotos locais.';
  partialState.completedMissions['m1-ms1'] = true;
  partialState.completedMissions['m1-ms2'] = true;
  partialState.canvas.propostaValor = 'Café recém-torrado com entrega rápida';
  partialState.canvas.segmentoClientes = 'Jovens em trabalho remoto';
  partialState.canvas.canais = 'Instagram e WhatsApp';
  partialState.canvas.relacionamento = 'Clube mensal no WhatsApp';
  partialState.canvas.fontesReceita = 'Assinatura mensal recorrente';

  const partialTimeline = buildCourseMilestoneTimeline(getGamificationSummary(partialState));
  assert.equal(partialTimeline.completedMilestonesCount, 1);
  assert.equal(partialTimeline.milestones[0].status, 'completed');
  assert.equal(partialTimeline.milestones[1].status, 'active');
  assert.equal(partialTimeline.milestones[2].status, 'locked');
  assert.equal(partialTimeline.activeMilestoneId, 'milestone-m2');
  assert.equal(partialTimeline.timelineFillRatio, 0.2);

  const completedTimeline = buildCourseMilestoneTimeline(
    getGamificationSummary(createDemoCompletedState())
  );
  assert.equal(completedTimeline.completedMilestonesCount, 6);
  assert.equal(completedTimeline.timelineFillRatio, 1);
  assert.equal(completedTimeline.heatmapAveragePct, 100);
  assert.equal(completedTimeline.milestones[5].status, 'completed');
  assert.equal(
    completedTimeline.heatmapRows.every((row) =>
      row.cells.every((cell) => cell.intensity === 4)
    ),
    true
  );
});
