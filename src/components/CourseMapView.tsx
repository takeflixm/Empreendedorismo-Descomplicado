import { motion, useReducedMotion, type Variants } from 'motion/react';
import { ArrowRight, Check, Lock, Unlock } from 'lucide-react';
import {
  CHECKPOINT_UNLOCK_THRESHOLD,
  COURSE_MODULES,
  COURSE_REFERENCES,
} from '../data/courseContent';
import {
  CourseProgressState,
  GamificationSummary,
  MainView,
  ModuleId,
} from '../types/course';
import { CourseProgressTimeline } from './CourseProgressTimeline';
import { DiagonalCtaButton } from './DotMatrixEmblem';

interface CourseMapViewProps {
  state: CourseProgressState;
  summary: GamificationSummary;
  onOpenModule: (id: ModuleId) => void;
  onToggleFreeNavigation: () => void;
  onNavigateView: (view: MainView) => void;
  onLoadDemoProject: () => void;
}

const FORMAT_LABELS = {
  digital: 'Negócio Digital',
  fisico: 'Negócio Físico',
  hibrido: 'Modelo Híbrido',
} as const;

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const modulesContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.09,
    },
  },
};

const moduleCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: EDITORIAL_EASE,
    },
  },
};

export function CourseMapView({
  state,
  summary,
  onOpenModule,
  onToggleFreeNavigation,
  onNavigateView,
  onLoadDemoProject,
}: CourseMapViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const profile = state.profile;
  const completedPhases = summary.unlockedBadges.length;
  const activePhaseCode = `0${summary.recommendedModuleId}/05`;

  return (
    <div className="space-y-12">
      {/* 1. Punctual Editorial Navy Hero — Focused & Uncrowded */}
      <section className="bg-[#0D2538] text-white rounded-2xl p-7 sm:p-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono">
            <span className="text-white font-medium">
              {profile?.businessName || 'Minha Empresa'}
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-500">
              ·
            </span>
            <span>{profile ? FORMAT_LABELS[profile.format] : 'Modelo Digital'}</span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-500">
              ·
            </span>
            <span className="text-[#C8E01E] tabular-nums">Fase {activePhaseCode}</span>
          </div>

          <button
            type="button"
            onClick={onToggleFreeNavigation}
            aria-pressed={state.freeNavigationMode}
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
          >
            {state.freeNavigationMode ? (
              <>
                <Unlock className="w-3.5 h-3.5 text-[#C8E01E]" />
                <span>Navegação livre ativa</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Modo sequencial (liberar todas)</span>
              </>
            )}
          </button>
        </div>

        <div className="max-w-2xl space-y-3">
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.08] text-white">
            Ideia, método e lançamento sem ruído.
          </h1>
          <p className="text-base sm:text-[17px] text-slate-300 leading-[1.65]">
            Olá, <span className="text-white font-medium">{profile?.name || 'Fundador'}</span>. Avance pelas 5 etapas no seu ritmo, responda às reflexões e conclua os entregáveis do seu negócio.
          </p>
        </div>

        {/* Subtle Mature Progress Bar + Single Primary CTA */}
        <div className="pt-2 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/15">
          <div className="w-full max-w-md space-y-2.5 pt-4">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="text-slate-300">
                {completedPhases}/5 fases concluídas
              </span>
              <span className="text-[#C8E01E] font-medium">
                {summary.overallProgressPct}% concluído
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Progresso geral do curso"
              aria-valuenow={summary.overallProgressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden"
            >
              <motion.div
                data-testid="hero-xp-progress-fill"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: Math.max(0.02, summary.overallProgressPct / 100) }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full w-full bg-[#C8E01E] origin-left rounded-full"
              />
            </div>
            <p className="text-xs text-slate-300">
              {summary.finalRewardUnlocked
                ? 'Todas as fases validadas. Dossiê Executivo e Certificado liberados.'
                : `Checkpoint de ${CHECKPOINT_UNLOCK_THRESHOLD}% na Fase 0${summary.recommendedModuleId} libera a etapa seguinte.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            {summary.totalXp === 0 && (
              <button
                type="button"
                onClick={onLoadDemoProject}
                className="text-xs font-medium text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                Carregar exemplo concluído
              </button>
            )}

            <DiagonalCtaButton
              label={
                summary.finalRewardUnlocked
                  ? 'Ver dossiê final'
                  : summary.totalXp === 0
                  ? 'Começar Fase 01'
                  : `Continuar Fase 0${summary.recommendedModuleId}`
              }
              tone="lime"
              arrow="right"
              size="lg"
              onClick={() =>
                summary.finalRewardUnlocked
                  ? onNavigateView('dossie')
                  : onOpenModule(summary.recommendedModuleId)
              }
            />
          </div>
        </div>
      </section>

      {/* 2. Clean 5-Phase Sequential Track */}
      <section aria-labelledby="phases-list-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="font-mono text-xs text-[#475569]">Trilha do estudante</div>
            <h2
              id="phases-list-heading"
              className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#0F172A] mt-0.5"
            >
              As 5 fases do método
            </h2>
          </div>
          <span className="text-xs font-mono text-[#475569] tabular-nums">
            Meta por checkpoint: {CHECKPOINT_UNLOCK_THRESHOLD}%
          </span>
        </div>

        <motion.div
          data-testid="modules-carousel"
          variants={prefersReducedMotion ? undefined : modulesContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl divide-y divide-[#E2E8F0] overflow-hidden"
        >
          {COURSE_MODULES.map((mod, idx) => {
            const ms = summary.moduleSummaries[mod.id];
            const locked = !ms.isUnlocked;
            const completed = ms.isCheckpointReached;

            return (
              <motion.article
                key={mod.id}
                data-testid={`module-card-${mod.id}`}
                variants={prefersReducedMotion ? undefined : moduleCardVariants}
                className={`p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors ${
                  locked ? 'bg-[#F6F7F9]/55' : 'hover:bg-[#F6F7F9]/50'
                }`}
              >
                <div className="flex items-start gap-4 sm:gap-5 min-w-0 flex-1">
                  {/* Phase Number */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-semibold tabular-nums shrink-0 mt-0.5 ${
                      completed
                        ? 'bg-[#C8E01E] text-[#0F172A]'
                        : locked
                        ? 'bg-[#F6F7F9] border border-[#E2E8F0] text-[#94A3B8]'
                        : 'bg-[#0D2538] text-white'
                    }`}
                  >
                    {completed ? <Check className="w-4 h-4 stroke-[2.5]" /> : `0${mod.id}`}
                  </div>

                  {/* Phase Title & Essential Summary */}
                  <div className="min-w-0 space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#475569]">
                      <span className="font-mono tabular-nums">0{mod.id}/05</span>
                      <span aria-hidden="true" className="hidden sm:inline">·</span>
                      <span>{mod.estimatedTime}</span>
                      <span aria-hidden="true" className="hidden sm:inline">·</span>
                      <span>{mod.deliverableTitle}</span>
                    </div>

                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
                      {mod.shortTitle}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed max-w-2xl">
                      {mod.objective}
                    </p>

                    {/* Subtle Thin Progress Bar */}
                    <div className="pt-2 flex items-center gap-3 max-w-sm">
                      <div className="flex-1 h-1 bg-[#E2E8F0] rounded-full overflow-hidden">
                        <motion.div
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: ms.overallPct / 100 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.55,
                            delay: prefersReducedMotion ? 0 : 0.16 + idx * 0.09,
                            ease: EDITORIAL_EASE,
                          }}
                          className="h-full bg-[#C8E01E] origin-left"
                        />
                      </div>
                      <span className="font-mono text-xs text-[#475569] tabular-nums">
                        {ms.overallPct}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Single Clean Action */}
                <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pl-14 md:pl-0">
                  {locked ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Conclua a Fase 0{mod.id - 1}</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      aria-label={`Abrir Fase 0${mod.id}: ${mod.title}`}
                      onClick={() => onOpenModule(mod.id)}
                      className={`group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                        completed
                          ? 'bg-[#F6F7F9] text-[#0F172A] border border-[#E2E8F0] hover:border-[#0D2538]/40'
                          : 'bg-[#0D2538] text-white hover:bg-[#14354F]'
                      }`}
                    >
                      <span>{completed ? 'Revisar fase' : 'Abrir fase'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      {/* 3. Subtle Milestone Timeline & Heatmap */}
      <div id="gamificacao-section" className="scroll-mt-24">
        <CourseProgressTimeline
          summary={summary}
          onOpenModule={onOpenModule}
          onNavigateView={onNavigateView}
        />
      </div>

      {/* 4. Focused Secondary Utility Links */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs text-[#475569]">Diagnóstico rápido</div>
            <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
              Quiz de decisões reais
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Cinco cenários práticos baseados nas 5 fases para identificar onde seu negócio precisa de mais atenção agora.
            </p>
          </div>
          <div>
            <DiagonalCtaButton
              label="Abrir quiz diagnóstico"
              tone="ghost"
              arrow="right"
              onClick={() => onNavigateView('quiz')}
            />
          </div>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs text-[#475569]">Ferramentas bônus</div>
            <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
              Orçamento inicial e IA
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Planilha de custos essenciais para abrir com capital de giro 3× e direcionador de IA gratuita com prompts prontos.
            </p>
          </div>
          <div>
            <DiagonalCtaButton
              label="Acessar ferramentas bônus"
              tone="ghost"
              arrow="right"
              onClick={() => onNavigateView('bonus')}
            />
          </div>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs text-[#475569]">Consolidação</div>
            <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
              Dossiê executivo e certificado
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Todo o seu Canvas, ponto de equilíbrio, MVP, lançamento e plano NPS reunidos em um documento pronto para PDF.
            </p>
          </div>
          <div>
            <DiagonalCtaButton
              label="Abrir meu dossiê"
              tone="ghost"
              arrow="right"
              onClick={() => onNavigateView('dossie')}
            />
          </div>
        </div>
      </section>

      {/* 5. Quiet Editorial References */}
      <section
        aria-labelledby="references-heading"
        className="pt-4 border-t border-[#E2E8F0] space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="font-mono text-xs text-[#475569]">Base teórica</div>
            <h2
              id="references-heading"
              className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A] mt-0.5"
            >
              Referências e leituras recomendadas
            </h2>
          </div>
          <p className="text-xs text-[#475569] max-w-md">
            As 5 obras que fundamentam as aulas, reflexões e entregáveis do curso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {COURSE_REFERENCES.map((refItem) => (
            <article
              key={refItem.id}
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="font-mono text-[11px] text-[#475569]">
                  0{refItem.id} · {refItem.authorOrSource}
                </div>
                <h3 className="font-display text-sm font-semibold text-[#0F172A] leading-snug">
                  {refItem.title}
                </h3>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">{refItem.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
