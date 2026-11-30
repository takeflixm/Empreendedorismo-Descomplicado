import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Lock,
} from 'lucide-react';
import {
  CHECKPOINT_UNLOCK_THRESHOLD,
  COURSE_MODULES,
  MIN_REFLECTION_LENGTH,
} from '../data/courseContent';
import {
  BrandMvpData,
  BusinessModelCanvasData,
  CourseProgressState,
  FinancialModelInputs,
  GamificationSummary,
  LaunchPlanData,
  ModuleId,
  ScaleNpsData,
} from '../types/course';
import { isMeaningfulText } from '../utils/courseEngine';
import { DiagonalCtaButton } from './DotMatrixEmblem';
import { ModuleDeliverables } from './ModuleDeliverables';

type WorkspaceTab = 'conteudo' | 'reflexoes' | 'entregavel';

interface ModuleWorkspaceViewProps {
  moduleId: ModuleId;
  state: CourseProgressState;
  summary: GamificationSummary;
  onSelectModule: (id: ModuleId) => void;
  onBackToMap: () => void;
  onGoToDossier: () => void;
  onToggleLesson: (lessonId: string) => void;
  onUpdateReflection: (reflectionId: string, value: string) => void;
  onToggleMission: (missionId: string) => void;
  onUpdateCanvas: (patch: Partial<BusinessModelCanvasData>) => void;
  onUpdateFinancial: (updater: (prev: FinancialModelInputs) => FinancialModelInputs) => void;
  onUpdateBrandMvp: (patch: Partial<BrandMvpData>) => void;
  onUpdateLaunchPlan: (patch: Partial<LaunchPlanData>) => void;
  onUpdateScaleNps: (patch: Partial<ScaleNpsData>) => void;
}

export function ModuleWorkspaceView({
  moduleId,
  state,
  summary,
  onSelectModule,
  onBackToMap,
  onGoToDossier,
  onToggleLesson,
  onUpdateReflection,
  onToggleMission,
  onUpdateCanvas,
  onUpdateFinancial,
  onUpdateBrandMvp,
  onUpdateLaunchPlan,
  onUpdateScaleNps,
}: ModuleWorkspaceViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('conteudo');
  const [reflectionIndex, setReflectionIndex] = useState<number>(0);

  const moduleData = COURSE_MODULES.find((m) => m.id === moduleId) ?? COURSE_MODULES[0];
  const modSummary = summary.moduleSummaries[moduleId];
  const nextModuleId = moduleId < 5 ? ((moduleId + 1) as ModuleId) : null;
  const nextModuleUnlocked = nextModuleId
    ? summary.moduleSummaries[nextModuleId].isUnlocked
    : false;

  useEffect(() => {
    setReflectionIndex(0);
  }, [moduleId]);

  const handleSwitchModule = (id: ModuleId) => {
    onSelectModule(id);
    setActiveTab('conteudo');
    setReflectionIndex(0);
  };

  const currentReflection =
    moduleData.reflections[reflectionIndex] ?? moduleData.reflections[0];
  const currentReflectionValue = currentReflection
    ? state.reflectionAnswers[currentReflection.id] ?? ''
    : '';
  const currentReflectionValid = isMeaningfulText(currentReflectionValue);

  return (
    <div className="space-y-8">
      {/* Top Quiet Navigation + Phase Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar à trilha</span>
        </button>

        <div
          role="navigation"
          aria-label="Seletor rápido de fases"
          className="flex flex-wrap items-center gap-1 bg-[#FFFFFF] border border-[#E2E8F0] p-1 rounded-xl"
        >
          {COURSE_MODULES.map((m) => {
            const ms = summary.moduleSummaries[m.id];
            const active = m.id === moduleId;
            return (
              <button
                key={m.id}
                type="button"
                disabled={!ms.isUnlocked}
                onClick={() => handleSwitchModule(m.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0D2538] text-white'
                    : ms.isUnlocked
                    ? 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F6F7F9]'
                    : 'text-[#94A3B8] cursor-not-allowed'
                }`}
              >
                {!ms.isUnlocked && <Lock className="w-3 h-3" />}
                {ms.isCheckpointReached && !active && (
                  <Check className="w-3.5 h-3.5 text-[#0D2538]" />
                )}
                <span>0{m.id}. {m.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused Editorial Module Header (Notion / Linear inspired) */}
      <section className="max-w-[720px] mx-auto space-y-5 pt-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569] tabular-nums">
          <span className="text-[#0D2538] font-semibold">0{moduleData.id}/05</span>
          <span aria-hidden="true">·</span>
          <span>{moduleData.estimatedTime}</span>
          <span aria-hidden="true">·</span>
          <span className="font-sans">{moduleData.theoreticalBase}</span>
        </div>

        <div className="space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0F172A] leading-[1.12]">
            {moduleData.title}
          </h1>
          <p className="editorial-prose text-[#475569]">{moduleData.objective}</p>
        </div>

        {/* Thin Mature Progress Bar */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs font-mono text-[#475569] tabular-nums">
            <span>
              Progresso da fase: <strong className="text-[#0F172A]">{modSummary.overallPct}%</strong>
            </span>
            <span>
              {modSummary.isCheckpointReached
                ? `Checkpoint concluído · Selo: ${moduleData.badge.name}`
                : `Meta do checkpoint: ${CHECKPOINT_UNLOCK_THRESHOLD}%`}
            </span>
          </div>
          <div className="h-1 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C8E01E] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${modSummary.overallPct / 100})` }}
            />
          </div>
        </div>

        {/* Clean 3-Step Tab Strip */}
        <div
          role="tablist"
          aria-label="Etapas internas do módulo"
          className="flex flex-wrap items-center gap-6 border-b border-[#E2E8F0] pt-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'conteudo'}
            onClick={() => setActiveTab('conteudo')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'conteudo'
                ? 'border-[#0D2538] text-[#0F172A]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            1. Leitura essencial ({modSummary.lessonsDone}/{modSummary.lessonsTotal})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reflexoes'}
            onClick={() => setActiveTab('reflexoes')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'reflexoes'
                ? 'border-[#0D2538] text-[#0F172A]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            2. Reflexões ({modSummary.reflectionsDone}/{modSummary.reflectionsTotal})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'entregavel'}
            onClick={() => setActiveTab('entregavel')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'entregavel'
                ? 'border-[#0D2538] text-[#0F172A]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            3. Missões e entregável ({modSummary.missionsDone}/{modSummary.missionsTotal})
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* TAB 1: FOCUSED EDITORIAL READING (max-width: 720px, Notion style) */}
      {/* ================================================================= */}
      {activeTab === 'conteudo' && (
        <div className="max-w-[720px] mx-auto space-y-8">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl divide-y divide-[#E2E8F0]">
            {moduleData.lessons.map((lesson, idx) => {
              const done = Boolean(state.completedLessons[lesson.id]);
              return (
                <article key={lesson.id} className="p-6 sm:p-9 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-mono text-[#475569] flex flex-wrap items-center gap-2">
                      <span className="text-[#0D2538] font-semibold">
                        Lição 0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{lesson.reference}</span>
                    </div>

                    <button
                      type="button"
                      aria-pressed={done}
                      aria-label={
                        done
                          ? `Desmarcar Lição 0${idx + 1}: ${lesson.title}`
                          : `Marcar Lição 0${idx + 1} como lida: ${lesson.title}`
                      }
                      onClick={() => onToggleLesson(lesson.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                        done
                          ? 'bg-[#C8E01E] border-[#B4CB19] text-[#0F172A]'
                          : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0F172A] hover:border-[#0D2538]'
                      }`}
                    >
                      {done ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Concluída</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5 text-[#94A3B8]" />
                          <span>Marcar como lida</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0F172A] leading-snug">
                    {lesson.title}
                  </h2>

                  <p className="editorial-prose text-[#0F172A]">{lesson.summary}</p>

                  <ul className="space-y-2.5 text-[15px] sm:text-base text-[#475569] leading-[1.65]">
                    {lesson.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#0D2538] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 sm:p-5 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                    <span className="font-semibold text-[#0F172A]">Na prática: </span>
                    {lesson.practicalExample}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex items-center justify-end">
            <DiagonalCtaButton
              label="Continuar para reflexões"
              tone="navy"
              arrow="right"
              size="lg"
              onClick={() => setActiveTab('reflexoes')}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: INTERACTIVE REFLECTIONS — ONE AT A TIME (max-width: 720px) */}
      {/* ================================================================= */}
      {activeTab === 'reflexoes' && currentReflection && (
        <div className="max-w-[720px] mx-auto space-y-6">
          {/* Step Progress Strip */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {moduleData.reflections.map((item, idx) => {
                const answered = isMeaningfulText(state.reflectionAnswers[item.id]);
                const isCurrent = idx === reflectionIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setReflectionIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono tabular-nums border transition-colors ${
                      isCurrent
                        ? 'bg-[#0D2538] border-[#0D2538] text-white'
                        : answered
                        ? 'bg-[#C8E01E]/35 border-[#B4CB19] text-[#0F172A]'
                        : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-mono text-[#475569] tabular-nums">
              Pergunta {reflectionIndex + 1} de {moduleData.reflections.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentReflection.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-9 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                <span>{currentReflection.referenceTag}</span>
                <span className="font-mono tabular-nums">
                  {currentReflectionValid
                    ? 'Registrada no dossiê'
                    : `${currentReflectionValue.trim().length}/${MIN_REFLECTION_LENGTH} caracteres`}
                </span>
              </div>

              <label
                htmlFor={`reflection-${currentReflection.id}`}
                className="block font-display text-2xl sm:text-[26px] font-medium tracking-[-0.02em] text-[#0F172A] leading-snug"
              >
                {currentReflection.question}
              </label>

              <p className="editorial-prose text-[#475569]">
                {currentReflection.context}
              </p>

              <textarea
                id={`reflection-${currentReflection.id}`}
                rows={5}
                value={currentReflectionValue}
                onChange={(e) => onUpdateReflection(currentReflection.id, e.target.value)}
                placeholder={currentReflection.placeholder}
                className="w-full px-4 py-3 text-base text-[#0F172A] placeholder-[#94A3B8] bg-[#F6F7F9] border border-[#CBD5E1] rounded-xl leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0D2538] focus:bg-[#FFFFFF]"
              />

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  disabled={reflectionIndex === 0}
                  onClick={() => setReflectionIndex((prev) => Math.max(0, prev - 1))}
                  className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    reflectionIndex === 0
                      ? 'text-[#CBD5E1] cursor-not-allowed'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                {reflectionIndex < moduleData.reflections.length - 1 ? (
                  <DiagonalCtaButton
                    label="Próxima reflexão"
                    tone="navy"
                    arrow="right"
                    onClick={() =>
                      setReflectionIndex((prev) =>
                        Math.min(moduleData.reflections.length - 1, prev + 1)
                      )
                    }
                  />
                ) : (
                  <DiagonalCtaButton
                    label="Seguir para entregável"
                    tone="navy"
                    arrow="right"
                    onClick={() => setActiveTab('entregavel')}
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: PRACTICAL MISSIONS & DELIVERABLE + CHECKPOINT               */}
      {/* ================================================================= */}
      {activeTab === 'entregavel' && (
        <div className="max-w-4xl mx-auto space-y-8">
          <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
              <div>
                <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
                  Missões práticas da Fase 0{moduleId}
                </h2>
                <p className="text-sm text-[#475569] mt-0.5">
                  Ações concretas fora da tela para validar sua empresa.
                </p>
              </div>
              <span className="font-mono text-xs text-[#475569] tabular-nums">
                {modSummary.missionsDone}/{modSummary.missionsTotal} concluídas
              </span>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {moduleData.missions.map((mission) => {
                const checked = Boolean(state.completedMissions[mission.id]);
                return (
                  <label
                    key={mission.id}
                    className="py-4 first:pt-1 last:pb-1 flex items-start gap-3.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleMission(mission.id)}
                      className="mt-1 w-4 h-4 rounded border-[#CBD5E1] accent-[#0D2538]"
                    />
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-medium text-[#0F172A]">
                        {mission.title}
                      </div>
                      <div className="text-sm text-[#475569] mt-0.5 leading-relaxed">
                        {mission.description}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
              <div>
                <div className="font-mono text-xs text-[#475569]">Entregável prático</div>
                <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0F172A] mt-0.5">
                  {moduleData.deliverableTitle}
                </h2>
                <p className="text-sm text-[#475569] mt-1">
                  {moduleData.deliverableDescription}
                </p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <div className="font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                  {modSummary.deliverableProgressPct}%
                </div>
                <div className="text-xs text-[#475569]">
                  {modSummary.deliverableDone ? 'Validado' : 'Em preenchimento'}
                </div>
              </div>
            </div>

            <ModuleDeliverables
              moduleId={moduleId}
              state={state}
              onUpdateCanvas={onUpdateCanvas}
              onUpdateFinancial={onUpdateFinancial}
              onUpdateBrandMvp={onUpdateBrandMvp}
              onUpdateLaunchPlan={onUpdateLaunchPlan}
              onUpdateScaleNps={onUpdateScaleNps}
            />
          </section>
        </div>
      )}

      {/* Clean Phase Checkpoint Completion Bar */}
      {modSummary.isCheckpointReached && (
        <section className="max-w-4xl mx-auto bg-[#0D2538] text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-xs text-[#C8E01E]">
              Checkpoint da Fase 0{moduleId} concluído
            </div>
            <p className="text-sm sm:text-base text-slate-200">
              {nextModuleId
                ? `Selo "${moduleData.badge.name}" conquistado. A Fase 0${nextModuleId} está pronta para você.`
                : 'Todas as 5 fases concluídas. Seu Dossiê Executivo e Certificado estão liberados.'}
            </p>
          </div>

          {nextModuleId && nextModuleUnlocked ? (
            <DiagonalCtaButton
              label={`Avançar fase 0${nextModuleId}`}
              tone="lime"
              arrow="up-right"
              onClick={() => handleSwitchModule(nextModuleId)}
            />
          ) : (
            <DiagonalCtaButton
              label="Abrir dossiê e certificado"
              tone="lime"
              arrow="up-right"
              onClick={onGoToDossier}
            />
          )}
        </section>
      )}
    </div>
  );
}
