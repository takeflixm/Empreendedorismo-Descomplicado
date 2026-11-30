export type ModuleId = 1 | 2 | 3 | 4 | 5;

export type BusinessFormat = 'digital' | 'fisico' | 'hibrido';

export type MainView = 'trilha' | 'modulo' | 'quiz' | 'bonus' | 'biblioteca' | 'dossie';

export interface StudentProfile {
  name: string;
  businessName: string;
  format: BusinessFormat;
  accessCode: string;
  startedAt: string;
}

export interface LessonItem {
  id: string;
  title: string;
  duration: string;
  reference: string;
  summary: string;
  keyTakeaways: string[];
  practicalExample: string;
}

export interface ReflectionPrompt {
  id: string;
  question: string;
  context: string;
  placeholder: string;
  referenceTag: string;
}

export interface PracticalMission {
  id: string;
  title: string;
  description: string;
  xp: number;
}

export interface ModuleBadge {
  id: string;
  moduleId: ModuleId;
  name: string;
  subtitle: string;
  criteria: string;
}

export interface CourseModuleData {
  id: ModuleId;
  phaseLabel: string;
  title: string;
  shortTitle: string;
  objective: string;
  theoreticalBase: string;
  deliverableTitle: string;
  deliverableDescription: string;
  estimatedTime: string;
  badge: ModuleBadge;
  lessons: LessonItem[];
  reflections: ReflectionPrompt[];
  missions: PracticalMission[];
}

export interface BusinessModelCanvasData {
  propostaValor: string;
  segmentoClientes: string;
  canais: string;
  relacionamento: string;
  fontesReceita: string;
  recursosChave: string;
  atividadesChave: string;
  parceriasChave: string;
  estruturaCustos: string;
  dominioVerificado: boolean;
  inpiVerificado: boolean;
}

export interface CapexItem {
  id: string;
  name: string;
  cost: number;
  priority: 'preciso' | 'bom';
}

export interface FinancialModelInputs {
  capexItems: CapexItem[];
  fixedCosts: {
    contabilidadeCnpj: number;
    ferramentasSoftware: number;
    aluguelInfra: number;
    terceirosMarketing: number;
    proLaboreEquipe: number;
  };
  unitPrice: number;
  unitVariableCost: number;
  reserveMonths: number;
}

export interface FinancialModelResult {
  capexEssential: number;
  capexOptional: number;
  capexTotal: number;
  monthlyFixedCost: number;
  unitContributionMargin: number;
  contributionMarginPct: number;
  breakEvenUnits: number | null;
  breakEvenRevenue: number | null;
  recommendedWorkingCapital: number;
  initialCashNeeded: number;
  viability: 'saudavel' | 'atencao' | 'critico';
  viabilityLabel: string;
  viabilityMessage: string;
}

export interface BrandMvpData {
  brandArchetype: string;
  voiceTone: string;
  visualDirection: string;
  primaryChannels: string[];
  mvpHypothesis: string;
  mvpBudgetLimit: number;
  customerJourneyNote: string;
}

export interface LaunchPlanData {
  launchDateLabel: string;
  teaserHook: string;
  organicStrategy: string;
  paidBudget: number;
  salesChannels: string[];
  partnershipTarget: string;
  launchChecklist: Record<string, boolean>;
}

export interface ScaleNpsData {
  promoters: number;
  passives: number;
  detractors: number;
  csFirstWin: string;
  upsellOffer: string;
  scale10xBottleneck: string;
  scale10xFix: string;
}

export interface NpsResult {
  totalResponses: number;
  score: number | null;
  promotersPct: number;
  passivesPct: number;
  detractorsPct: number;
  zone: 'sem_dados' | 'excelencia' | 'qualidade' | 'aperfeicoamento' | 'critica';
  zoneLabel: string;
  recommendation: string;
}

export interface CourseProgressState {
  profile: StudentProfile | null;
  freeNavigationMode: boolean;
  completedLessons: Record<string, boolean>;
  reflectionAnswers: Record<string, string>;
  completedMissions: Record<string, boolean>;
  canvas: BusinessModelCanvasData;
  financial: FinancialModelInputs;
  financialCalibrated: boolean;
  brandMvp: BrandMvpData;
  launchPlan: LaunchPlanData;
  scaleNps: ScaleNpsData;
  npsCalibrated: boolean;
}

export interface ModuleProgressSummary {
  moduleId: ModuleId;
  lessonsDone: number;
  lessonsTotal: number;
  reflectionsDone: number;
  reflectionsTotal: number;
  missionsDone: number;
  missionsTotal: number;
  deliverableDone: boolean;
  deliverableProgressPct: number;
  overallPct: number;
  xpEarned: number;
  xpPossible: number;
  isUnlocked: boolean;
  isCheckpointReached: boolean;
  isFullyCompleted: boolean;
}

export interface GamificationSummary {
  totalXp: number;
  maxXp: number;
  overallProgressPct: number;
  levelNumber: number;
  levelTitle: string;
  nextLevelXp: number | null;
  levelProgressPct: number;
  unlockedBadges: ModuleBadge[];
  moduleSummaries: Record<ModuleId, ModuleProgressSummary>;
  finalRewardUnlocked: boolean;
  recommendedModuleId: ModuleId;
}

export type HeatmapDimensionKey =
  | 'lessons'
  | 'reflections'
  | 'missions'
  | 'deliverable'
  | 'checkpoint';

export type HeatmapIntensity = 0 | 1 | 2 | 3 | 4;

export interface HeatmapCellData {
  id: string;
  moduleId: ModuleId;
  dimension: HeatmapDimensionKey;
  dimensionLabel: string;
  pct: number;
  doneCount: number;
  totalCount: number;
  intensity: HeatmapIntensity;
  statusLabel: string;
  detailText: string;
}

export interface HeatmapModuleRow {
  moduleId: ModuleId;
  phaseLabel: string;
  shortTitle: string;
  isUnlocked: boolean;
  isCheckpointReached: boolean;
  overallPct: number;
  cells: HeatmapCellData[];
}

export type MilestoneStatus = 'locked' | 'active' | 'completed';

export interface CourseMilestoneNode {
  id: string;
  order: number;
  code: string;
  title: string;
  subtitle: string;
  badgeName: string;
  moduleId: ModuleId | null;
  isFinalReward: boolean;
  status: MilestoneStatus;
  progressPct: number;
  xpLabel: string;
  celebrationNote: string;
  actionLabel: string;
}

export interface CourseProgressTimelineData {
  heatmapRows: HeatmapModuleRow[];
  milestones: CourseMilestoneNode[];
  completedMilestonesCount: number;
  totalMilestonesCount: number;
  timelineFillRatio: number;
  activeMilestoneId: string;
  heatmapAveragePct: number;
}

export interface HotmartCopyBlock {
  id: string;
  category: 'pagina_vendas' | 'acesso_link' | 'divulgacao';
  label: string;
  usageHint: string;
  content: string;
}

export interface StudentJourneyStep {
  step: string;
  channel: string;
  title: string;
  description: string;
  studentAction: string;
}

export interface LibraryTopic {
  id: string;
  moduleId: ModuleId;
  phaseLabel: string;
  title: string;
  shortDefinition: string;
  definition: string;
  physicalExample: string;
  digitalExample: string;
  commonMistake: string;
}

export type BudgetCategory = 'capex' | 'fixed' | 'services_marketing';

export type BudgetPriority = 'essencial' | 'adiavel';

export interface BudgetLineItem {
  id: string;
  name: string;
  category: BudgetCategory;
  amount: number;
  priority: BudgetPriority;
}

export interface InitialBudgetSummary {
  essentialOpenTotal: number;
  essentialCapexTotal: number;
  essentialServicesMarketingTotal: number;
  postponedTotal: number;
  monthlyFixedEssential: number;
  monthlyFixedOptional: number;
  monthlyFixedTotal: number;
  suggestedWorkingCapital: number;
  totalInitialCashNeeded: number;
}

export type AiGoalId =
  | 'naming_branding'
  | 'validate_idea_persona'
  | 'instagram_content'
  | 'whatsapp_sales'
  | 'design_mvp'
  | 'pricing_calc';

export type AiBudgetTier = 'zero' | 'baixo' | 'moderado';

export interface AiPromptRequest {
  goalId: AiGoalId;
  businessNiche: string;
  budgetTier: AiBudgetTier;
  businessName?: string;
}

export interface AiDirectorRecommendation {
  goalLabel: string;
  primaryTool: string;
  supportingTools: string[];
  costSummary: string;
  whyThisChoice: string;
  nextSteps: string[];
  prompt: string;
}

