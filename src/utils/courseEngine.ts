import {
  CHECKPOINT_UNLOCK_THRESHOLD,
  COURSE_MODULES,
  LAUNCH_CHECKLIST_ITEMS,
  MIN_REFLECTION_LENGTH,
  XP_RULES,
  createEmptyCourseState,
} from '../data/courseContent';
import {
  CourseMilestoneNode,
  CourseProgressState,
  CourseProgressTimelineData,
  FinancialModelInputs,
  FinancialModelResult,
  GamificationSummary,
  HeatmapCellData,
  HeatmapIntensity,
  HeatmapModuleRow,
  ModuleId,
  ModuleProgressSummary,
  NpsResult,
} from '../types/course';

const LEVELS = [
  { level: 1, title: 'Explorador de Ideias', minXp: 0 },
  { level: 2, title: 'Arquiteto de Negócio', minXp: 400 },
  { level: 3, title: 'Estrategista Enxuto', minXp: 900 },
  { level: 4, title: 'Lançador de Mercado', minXp: 1450 },
  { level: 5, title: 'Fundador Pronto para Escala', minXp: 2000 },
] as const;

export function isMeaningfulText(value: string | undefined, minLen = MIN_REFLECTION_LENGTH): boolean {
  if (!value) return false;
  return value.trim().length >= minLen;
}

export function calculateDeliverableProgress(
  moduleId: ModuleId,
  state: CourseProgressState
): { pct: number; done: boolean } {
  switch (moduleId) {
    case 1: {
      const c = state.canvas;
      const textFields = [
        c.propostaValor,
        c.segmentoClientes,
        c.canais,
        c.relacionamento,
        c.fontesReceita,
        c.recursosChave,
        c.atividadesChave,
        c.parceriasChave,
        c.estruturaCustos,
      ];
      const filledTexts = textFields.filter((f) => isMeaningfulText(f, 8)).length;
      const checks = (c.dominioVerificado ? 1 : 0) + (c.inpiVerificado ? 1 : 0);
      const totalItems = textFields.length + 2;
      const pct = Math.round(((filledTexts + checks) / totalItems) * 100);
      return { pct, done: filledTexts >= 5 };
    }
    case 2: {
      if (!state.financialCalibrated) {
        return { pct: 0, done: false };
      }
      const fin = calculateFinancialModel(state.financial);
      let score = 0;
      if (state.financial.capexItems.length > 0 && fin.capexEssential > 0) score += 1;
      if (fin.monthlyFixedCost > 0) score += 1;
      if (state.financial.unitPrice > 0 && fin.unitContributionMargin > 0) score += 1;
      if (state.financial.reserveMonths >= 1) score += 1;
      const pct = Math.round((score / 4) * 100);
      return { pct, done: score >= 3 };
    }
    case 3: {
      const b = state.brandMvp;
      const checks = [
        isMeaningfulText(b.brandArchetype, 6),
        isMeaningfulText(b.voiceTone, 8),
        isMeaningfulText(b.visualDirection, 8),
        b.primaryChannels.length >= 1,
        isMeaningfulText(b.mvpHypothesis, 12),
        isMeaningfulText(b.customerJourneyNote, 8),
      ];
      const doneCount = checks.filter(Boolean).length;
      const pct = Math.round((doneCount / checks.length) * 100);
      return { pct, done: doneCount >= 4 };
    }
    case 4: {
      const l = state.launchPlan;
      const checklistDone = LAUNCH_CHECKLIST_ITEMS.filter(
        (item) => Boolean(l.launchChecklist[item.id])
      ).length;
      const coreChecks = [
        isMeaningfulText(l.launchDateLabel, 4),
        isMeaningfulText(l.teaserHook, 10),
        isMeaningfulText(l.organicStrategy, 10),
        l.salesChannels.length >= 1,
        isMeaningfulText(l.partnershipTarget, 8),
        checklistDone >= 3,
      ];
      const doneCount = coreChecks.filter(Boolean).length;
      const pct = Math.round((doneCount / coreChecks.length) * 100);
      return { pct, done: doneCount >= 4 };
    }
    case 5: {
      const s = state.scaleNps;
      const nps = calculateNpsMetrics(s.promoters, s.passives, s.detractors);
      const checks = [
        state.npsCalibrated && nps.totalResponses > 0,
        isMeaningfulText(s.csFirstWin, 10),
        isMeaningfulText(s.upsellOffer, 10),
        isMeaningfulText(s.scale10xBottleneck, 10),
        isMeaningfulText(s.scale10xFix, 10),
      ];
      const doneCount = checks.filter(Boolean).length;
      const pct = Math.round((doneCount / checks.length) * 100);
      return { pct, done: doneCount >= 4 };
    }
  }
}

export function calculateFinancialModel(inputs: FinancialModelInputs): FinancialModelResult {
  const capexEssential = inputs.capexItems
    .filter((item) => item.priority === 'preciso')
    .reduce((sum, item) => sum + Math.max(0, Number(item.cost) || 0), 0);

  const capexOptional = inputs.capexItems
    .filter((item) => item.priority === 'bom')
    .reduce((sum, item) => sum + Math.max(0, Number(item.cost) || 0), 0);

  const capexTotal = capexEssential + capexOptional;

  const fc = inputs.fixedCosts;
  const monthlyFixedCost =
    Math.max(0, Number(fc.contabilidadeCnpj) || 0) +
    Math.max(0, Number(fc.ferramentasSoftware) || 0) +
    Math.max(0, Number(fc.aluguelInfra) || 0) +
    Math.max(0, Number(fc.terceirosMarketing) || 0) +
    Math.max(0, Number(fc.proLaboreEquipe) || 0);

  const unitPrice = Math.max(0, Number(inputs.unitPrice) || 0);
  const unitVariableCost = Math.max(0, Number(inputs.unitVariableCost) || 0);
  const unitContributionMargin = unitPrice - unitVariableCost;
  const contributionMarginPct =
    unitPrice > 0 ? Math.round((unitContributionMargin / unitPrice) * 100) : 0;

  const breakEvenUnits =
    unitContributionMargin > 0 && monthlyFixedCost > 0
      ? Math.ceil(monthlyFixedCost / unitContributionMargin)
      : unitContributionMargin > 0 && monthlyFixedCost === 0
      ? 0
      : null;

  const breakEvenRevenue =
    breakEvenUnits !== null ? breakEvenUnits * unitPrice : null;

  const reserveMonths = Math.max(1, Math.min(12, Math.round(Number(inputs.reserveMonths) || 3)));
  const recommendedWorkingCapital = monthlyFixedCost * reserveMonths;
  const initialCashNeeded = capexEssential + recommendedWorkingCapital;

  let viability: FinancialModelResult['viability'] = 'saudavel';
  let viabilityLabel = 'Margem Saudável';
  let viabilityMessage =
    'Sua margem de contribuição sustenta os custos fixos com folga. Foque em manter o CAPEX enxuto e validar as primeiras vendas.';

  if (unitPrice <= 0 || unitContributionMargin <= 0) {
    viability = 'critico';
    viabilityLabel = 'Margem Negativa ou Zerada';
    viabilityMessage =
      'O preço atual não cobre o custo variável por venda. Aumente o preço, reduza custos diretos ou mude o formato da oferta antes de vender.';
  } else if (contributionMarginPct < 35) {
    viability = 'atencao';
    viabilityLabel = 'Margem Apertada';
    viabilityMessage =
      'Margem abaixo de 35% exige alto volume para pagar custos fixos. Avalie agregar valor percebido ou renegociar fornecedores e taxas.';
  }

  return {
    capexEssential,
    capexOptional,
    capexTotal,
    monthlyFixedCost,
    unitContributionMargin,
    contributionMarginPct,
    breakEvenUnits,
    breakEvenRevenue,
    recommendedWorkingCapital,
    initialCashNeeded,
    viability,
    viabilityLabel,
    viabilityMessage,
  };
}

export function calculateNpsMetrics(
  promotersRaw: number,
  passivesRaw: number,
  detractorsRaw: number
): NpsResult {
  const promoters = Math.max(0, Math.round(Number(promotersRaw) || 0));
  const passives = Math.max(0, Math.round(Number(passivesRaw) || 0));
  const detractors = Math.max(0, Math.round(Number(detractorsRaw) || 0));
  const totalResponses = promoters + passives + detractors;

  if (totalResponses === 0) {
    return {
      totalResponses: 0,
      score: null,
      promotersPct: 0,
      passivesPct: 0,
      detractorsPct: 0,
      zone: 'sem_dados',
      zoneLabel: 'Sem respostas ainda',
      recommendation: 'Simule ou insira as notas dos seus primeiros clientes para calcular o NPS.',
    };
  }

  const promotersPct = Math.round((promoters / totalResponses) * 100);
  const passivesPct = Math.round((passives / totalResponses) * 100);
  const detractorsPct = Math.round((detractors / totalResponses) * 100);
  const score = Math.round(((promoters - detractors) / totalResponses) * 100);

  if (score >= 75) {
    return {
      totalResponses,
      score,
      promotersPct,
      passivesPct,
      detractorsPct,
      zone: 'excelencia',
      zoneLabel: 'Zona de Excelência (75 a 100)',
      recommendation:
        'Seus clientes já são promotores ativos. Transforme esses depoimentos em prova social na página da Hotmart e lance programa de indicação.',
    };
  }
  if (score >= 50) {
    return {
      totalResponses,
      score,
      promotersPct,
      passivesPct,
      detractorsPct,
      zone: 'qualidade',
      zoneLabel: 'Zona de Qualidade (50 a 74)',
      recommendation:
        'Operação saudável. Entreviste os clientes neutros (notas 7–8) para descobrir qual ajuste simples os transforma em promotores.',
    };
  }
  if (score >= 0) {
    return {
      totalResponses,
      score,
      promotersPct,
      passivesPct,
      detractorsPct,
      zone: 'aperfeicoamento',
      zoneLabel: 'Zona de Aperfeiçoamento (0 a 49)',
      recommendation:
        'Antes de acelerar anúncios, resolva a principal reclamação dos detratores e reforce o onboarding de Customer Success.',
    };
  }
  return {
    totalResponses,
    score,
    promotersPct,
    passivesPct,
    detractorsPct,
    zone: 'critica',
    zoneLabel: 'Zona Crítica (-100 a -1)',
    recommendation:
      'Sinal vermelho de retenção. Pause gastos de aquisição, converse pessoalmente com cada detrator e corrija a entrega principal.',
  };
}

export function getGamificationSummary(state: CourseProgressState): GamificationSummary {
  const moduleSummaries = {} as Record<ModuleId, ModuleProgressSummary>;
  const unlockedBadges = [];
  let totalXp = 0;
  let maxXp = 0;

  let previousCheckpointReached = true;

  for (const mod of COURSE_MODULES) {
    const lessonsTotal = mod.lessons.length;
    const lessonsDone = mod.lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;

    const reflectionsTotal = mod.reflections.length;
    const reflectionsDone = mod.reflections.filter((r) =>
      isMeaningfulText(state.reflectionAnswers[r.id])
    ).length;

    const missionsTotal = mod.missions.length;
    const missionsDone = mod.missions.filter((m) => Boolean(state.completedMissions[m.id])).length;

    const deliverable = calculateDeliverableProgress(mod.id, state);

    const lessonsXp = lessonsDone * XP_RULES.lesson;
    const reflectionsXp = reflectionsDone * XP_RULES.reflection;
    const missionsXp = mod.missions
      .filter((m) => Boolean(state.completedMissions[m.id]))
      .reduce((acc, m) => acc + m.xp, 0);
    const deliverableXp = deliverable.done ? XP_RULES.deliverable : 0;

    const totalPossibleWithoutBonus =
      lessonsTotal * XP_RULES.lesson +
      reflectionsTotal * XP_RULES.reflection +
      mod.missions.reduce((acc, m) => acc + m.xp, 0) +
      XP_RULES.deliverable;

    const rawEarned = lessonsXp + reflectionsXp + missionsXp + deliverableXp;
    const overallPct = Math.min(
      100,
      Math.round((rawEarned / totalPossibleWithoutBonus) * 100)
    );

    const isCheckpointReached = overallPct >= CHECKPOINT_UNLOCK_THRESHOLD;
    const isFullyCompleted = overallPct === 100;
    const bonusXp = isCheckpointReached ? XP_RULES.moduleCompletionBonus : 0;

    const xpEarned = rawEarned + bonusXp;
    const xpPossible = totalPossibleWithoutBonus + XP_RULES.moduleCompletionBonus;

    const isUnlocked =
      mod.id === 1 || state.freeNavigationMode || previousCheckpointReached;

    if (isCheckpointReached) {
      unlockedBadges.push(mod.badge);
    }

    moduleSummaries[mod.id] = {
      moduleId: mod.id,
      lessonsDone,
      lessonsTotal,
      reflectionsDone,
      reflectionsTotal,
      missionsDone,
      missionsTotal,
      deliverableDone: deliverable.done,
      deliverableProgressPct: deliverable.pct,
      overallPct,
      xpEarned,
      xpPossible,
      isUnlocked,
      isCheckpointReached,
      isFullyCompleted,
    };

    totalXp += xpEarned;
    maxXp += xpPossible;
    previousCheckpointReached = isCheckpointReached;
  }

  const overallProgressPct = maxXp > 0 ? Math.round((totalXp / maxXp) * 100) : 0;

  let currentLevelIndex = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (totalXp >= LEVELS[i].minXp) {
      currentLevelIndex = i;
    }
  }
  const currentLevel = LEVELS[currentLevelIndex];
  const nextLevel = LEVELS[currentLevelIndex + 1] ?? null;

  const levelProgressPct = nextLevel
    ? Math.min(
        100,
        Math.round(
          ((totalXp - currentLevel.minXp) / (nextLevel.minXp - currentLevel.minXp)) * 100
        )
      )
    : 100;

  const finalRewardUnlocked = COURSE_MODULES.every(
    (mod) => moduleSummaries[mod.id].isCheckpointReached
  );

  let recommendedModuleId: ModuleId = 1;
  for (const mod of COURSE_MODULES) {
    const summary = moduleSummaries[mod.id];
    if (summary.isUnlocked && !summary.isCheckpointReached) {
      recommendedModuleId = mod.id;
      break;
    }
    if (summary.isUnlocked) {
      recommendedModuleId = mod.id;
    }
  }

  return {
    totalXp,
    maxXp,
    overallProgressPct,
    levelNumber: currentLevel.level,
    levelTitle: currentLevel.title,
    nextLevelXp: nextLevel ? nextLevel.minXp : null,
    levelProgressPct,
    unlockedBadges,
    moduleSummaries,
    finalRewardUnlocked,
    recommendedModuleId,
  };
}

export function mergeSavedState(raw: unknown): CourseProgressState {
  const base = createEmptyCourseState();
  if (!raw || typeof raw !== 'object') {
    return base;
  }
  const candidate = raw as Partial<CourseProgressState>;
  return {
    ...base,
    ...candidate,
    completedLessons: { ...base.completedLessons, ...(candidate.completedLessons ?? {}) },
    reflectionAnswers: { ...base.reflectionAnswers, ...(candidate.reflectionAnswers ?? {}) },
    completedMissions: { ...base.completedMissions, ...(candidate.completedMissions ?? {}) },
    canvas: { ...base.canvas, ...(candidate.canvas ?? {}) },
    financial: {
      ...base.financial,
      ...(candidate.financial ?? {}),
      fixedCosts: {
        ...base.financial.fixedCosts,
        ...(candidate.financial?.fixedCosts ?? {}),
      },
      capexItems: Array.isArray(candidate.financial?.capexItems)
        ? candidate.financial.capexItems
        : base.financial.capexItems,
    },
    brandMvp: {
      ...base.brandMvp,
      ...(candidate.brandMvp ?? {}),
      primaryChannels: Array.isArray(candidate.brandMvp?.primaryChannels)
        ? candidate.brandMvp.primaryChannels
        : base.brandMvp.primaryChannels,
    },
    launchPlan: {
      ...base.launchPlan,
      ...(candidate.launchPlan ?? {}),
      salesChannels: Array.isArray(candidate.launchPlan?.salesChannels)
        ? candidate.launchPlan.salesChannels
        : base.launchPlan.salesChannels,
      launchChecklist: {
        ...base.launchPlan.launchChecklist,
        ...(candidate.launchPlan?.launchChecklist ?? {}),
      },
    },
    scaleNps: { ...base.scaleNps, ...(candidate.scaleNps ?? {}) },
  };
}

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export function getHeatmapIntensity(pct: number): HeatmapIntensity {
  if (pct <= 0) return 0;
  if (pct < 35) return 1;
  if (pct < CHECKPOINT_UNLOCK_THRESHOLD) return 2;
  if (pct < 100) return 3;
  return 4;
}

export function buildCourseMilestoneTimeline(
  summary: GamificationSummary
): CourseProgressTimelineData {
  const heatmapRows: HeatmapModuleRow[] = COURSE_MODULES.map((mod) => {
    const ms = summary.moduleSummaries[mod.id];
    const lessonsPct =
      ms.lessonsTotal > 0 ? Math.round((ms.lessonsDone / ms.lessonsTotal) * 100) : 0;
    const reflectionsPct =
      ms.reflectionsTotal > 0
        ? Math.round((ms.reflectionsDone / ms.reflectionsTotal) * 100)
        : 0;
    const missionsPct =
      ms.missionsTotal > 0 ? Math.round((ms.missionsDone / ms.missionsTotal) * 100) : 0;
    const deliverablePct = ms.deliverableProgressPct;
    const checkpointPct = ms.overallPct;

    const cells: HeatmapCellData[] = [
      {
        id: `m${mod.id}-lessons`,
        moduleId: mod.id,
        dimension: 'lessons',
        dimensionLabel: 'Lições',
        pct: lessonsPct,
        doneCount: ms.lessonsDone,
        totalCount: ms.lessonsTotal,
        intensity: getHeatmapIntensity(lessonsPct),
        statusLabel: `${ms.lessonsDone}/${ms.lessonsTotal}`,
        detailText: `${ms.lessonsDone} de ${ms.lessonsTotal} lições essenciais concluídas na ${mod.phaseLabel}.`,
      },
      {
        id: `m${mod.id}-reflections`,
        moduleId: mod.id,
        dimension: 'reflections',
        dimensionLabel: 'Reflexões',
        pct: reflectionsPct,
        doneCount: ms.reflectionsDone,
        totalCount: ms.reflectionsTotal,
        intensity: getHeatmapIntensity(reflectionsPct),
        statusLabel: `${ms.reflectionsDone}/${ms.reflectionsTotal}`,
        detailText: `${ms.reflectionsDone} de ${ms.reflectionsTotal} perguntas reflexivas respondidas com profundidade.`,
      },
      {
        id: `m${mod.id}-missions`,
        moduleId: mod.id,
        dimension: 'missions',
        dimensionLabel: 'Missões',
        pct: missionsPct,
        doneCount: ms.missionsDone,
        totalCount: ms.missionsTotal,
        intensity: getHeatmapIntensity(missionsPct),
        statusLabel: `${ms.missionsDone}/${ms.missionsTotal}`,
        detailText: `${ms.missionsDone} de ${ms.missionsTotal} missões práticas aplicadas no negócio.`,
      },
      {
        id: `m${mod.id}-deliverable`,
        moduleId: mod.id,
        dimension: 'deliverable',
        dimensionLabel: 'Entregável',
        pct: deliverablePct,
        doneCount: ms.deliverableDone ? 1 : 0,
        totalCount: 1,
        intensity: getHeatmapIntensity(deliverablePct),
        statusLabel: ms.deliverableDone ? 'OK' : `${deliverablePct}%`,
        detailText: ms.deliverableDone
          ? `${mod.deliverableTitle} validado e pronto para o Dossiê Executivo.`
          : `${mod.deliverableTitle}: ${deliverablePct}% preenchido.`,
      },
      {
        id: `m${mod.id}-checkpoint`,
        moduleId: mod.id,
        dimension: 'checkpoint',
        dimensionLabel: 'Checkpoint',
        pct: checkpointPct,
        doneCount: ms.isCheckpointReached ? 1 : 0,
        totalCount: 1,
        intensity: ms.isCheckpointReached
          ? checkpointPct === 100
            ? 4
            : 3
          : getHeatmapIntensity(checkpointPct),
        statusLabel: ms.isCheckpointReached ? 'Selo' : `${checkpointPct}%`,
        detailText: ms.isCheckpointReached
          ? `Checkpoint atingido (${checkpointPct}%): selo "${mod.badge.name}" conquistado.`
          : `Faltam ${Math.max(0, CHECKPOINT_UNLOCK_THRESHOLD - checkpointPct)}% para atingir o checkpoint de ${CHECKPOINT_UNLOCK_THRESHOLD}% e liberar o selo.`,
      },
    ];

    return {
      moduleId: mod.id,
      phaseLabel: mod.phaseLabel,
      shortTitle: mod.shortTitle,
      isUnlocked: ms.isUnlocked,
      isCheckpointReached: ms.isCheckpointReached,
      overallPct: ms.overallPct,
      cells,
    };
  });

  const moduleMilestones: CourseMilestoneNode[] = COURSE_MODULES.map((mod) => {
    const ms = summary.moduleSummaries[mod.id];
    const status = ms.isCheckpointReached
      ? 'completed'
      : ms.isUnlocked
      ? 'active'
      : 'locked';

    return {
      id: `milestone-m${mod.id}`,
      order: mod.id,
      code: `0${mod.id}`,
      title: mod.badge.name,
      subtitle: `${mod.phaseLabel} · ${mod.shortTitle}`,
      badgeName: mod.badge.name,
      moduleId: mod.id,
      isFinalReward: false,
      status,
      progressPct: ms.overallPct,
      xpLabel: `${ms.xpEarned}/${ms.xpPossible} XP`,
      celebrationNote: ms.isCheckpointReached
        ? `Checkpoint da ${mod.phaseLabel} concluído (${ms.overallPct}%). Entregável "${mod.deliverableTitle}" integrado ao seu plano.`
        : ms.isUnlocked
        ? `Em foco: atinja ${CHECKPOINT_UNLOCK_THRESHOLD}% na ${mod.phaseLabel} para conquistar o selo "${mod.badge.name}" e liberar o próximo marco.`
        : `Bloqueado até atingir ${CHECKPOINT_UNLOCK_THRESHOLD}% no checkpoint da Fase 0${mod.id - 1}.`,
      actionLabel: ms.isCheckpointReached
        ? `Revisar Fase 0${mod.id}`
        : ms.isUnlocked
        ? `Avançar na Fase 0${mod.id}`
        : `Bloqueado`,
    };
  });

  const completedModuleCount = moduleMilestones.filter((m) => m.status === 'completed').length;
  const finalMilestone: CourseMilestoneNode = {
    id: 'milestone-final',
    order: 6,
    code: 'FIM',
    title: 'Dossiê & Certificado',
    subtitle: 'Recompensa Final · 5 Fases',
    badgeName: 'Fundador Certificado',
    moduleId: null,
    isFinalReward: true,
    status: summary.finalRewardUnlocked
      ? 'completed'
      : completedModuleCount === 4
      ? 'active'
      : 'locked',
    progressPct: Math.round((completedModuleCount / COURSE_MODULES.length) * 100),
    xpLabel: `${summary.totalXp} XP`,
    celebrationNote: summary.finalRewardUnlocked
      ? 'Todos os 5 checkpoints foram superados! Seu Dossiê Executivo completo e o Certificado Nominal estão prontos para exportar em PDF.'
      : `Conclua os 5 checkpoints de fase (${completedModuleCount}/5 prontos) para liberar o Certificado Nominal e o Dossiê Executivo final.`,
    actionLabel: summary.finalRewardUnlocked ? 'Abrir Dossiê & Certificado' : 'Ver Prévia do Dossiê',
  };

  const milestones: CourseMilestoneNode[] = [...moduleMilestones, finalMilestone];
  const completedMilestonesCount = milestones.filter((m) => m.status === 'completed').length;
  const totalMilestonesCount = milestones.length;

  // Timeline progress rail spans between node 1 and node 6 (5 intervals)
  const timelineFillRatio = summary.finalRewardUnlocked
    ? 1
    : Math.min(1, completedModuleCount / COURSE_MODULES.length);

  const activeNode =
    milestones.find((m) => m.status === 'active') ??
    (summary.finalRewardUnlocked ? finalMilestone : milestones[0]);

  const allCellPcts = heatmapRows.flatMap((row) => row.cells.map((c) => c.pct));
  const heatmapAveragePct =
    allCellPcts.length > 0
      ? Math.round(allCellPcts.reduce((acc, v) => acc + v, 0) / allCellPcts.length)
      : 0;

  return {
    heatmapRows,
    milestones,
    completedMilestonesCount,
    totalMilestonesCount,
    timelineFillRatio,
    activeMilestoneId: activeNode.id,
    heatmapAveragePct,
  };
}
