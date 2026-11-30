import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Grid2x2, Lock, Milestone } from 'lucide-react';
import {
  CourseMilestoneNode,
  GamificationSummary,
  HeatmapCellData,
  HeatmapIntensity,
  MainView,
  ModuleId,
} from '../types/course';
import { buildCourseMilestoneTimeline } from '../utils/courseEngine';

interface CourseProgressTimelineProps {
  summary: GamificationSummary;
  onOpenModule: (id: ModuleId) => void;
  onNavigateView: (view: MainView) => void;
}

type VizMode = 'timeline' | 'heatmap';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const INTENSITY_STYLES: Record<
  HeatmapIntensity,
  { cell: string; valueText: string; pctText: string; label: string }
> = {
  0: {
    cell: 'bg-[#F6F7F9] border-[#E2E8F0] hover:border-[#CBD5E1]',
    valueText: 'text-[#64748B]',
    pctText: 'text-[#94A3B8]',
    label: '0% Vazio',
  },
  1: {
    cell: 'bg-[#E2E8F0]/70 border-[#CBD5E1] hover:border-[#94A3B8]',
    valueText: 'text-[#0F172A]',
    pctText: 'text-[#475569]',
    label: '1–34% Início',
  },
  2: {
    cell: 'bg-[#CBD5E1]/75 border-[#94A3B8] hover:border-[#0D2538]',
    valueText: 'text-[#0F172A]',
    pctText: 'text-[#0F172A]/80',
    label: '35–69% Em avanço',
  },
  3: {
    cell: 'bg-[#0D2538] border-[#0D2538] hover:border-[#0F172A]',
    valueText: 'text-white',
    pctText: 'text-[#C8E01E]',
    label: '70–99% Checkpoint',
  },
  4: {
    cell: 'bg-[#C8E01E] border-[#B4CB19] hover:border-[#0F172A]',
    valueText: 'text-[#0F172A]',
    pctText: 'text-[#0F172A]',
    label: '100% Domínio',
  },
};

export function CourseProgressTimeline({
  summary,
  onOpenModule,
  onNavigateView,
}: CourseProgressTimelineProps) {
  const prefersReducedMotion = useReducedMotion();
  const data = useMemo(() => buildCourseMilestoneTimeline(summary), [summary]);

  const [mode, setMode] = useState<VizMode>('timeline');
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(data.activeMilestoneId);
  const [selectedCellId, setSelectedCellId] = useState<string>('m1-lessons');

  useEffect(() => {
    setSelectedMilestoneId(data.activeMilestoneId);
  }, [data.activeMilestoneId]);

  const selectedMilestone: CourseMilestoneNode = useMemo(() => {
    return (
      data.milestones.find((m) => m.id === selectedMilestoneId) ??
      data.milestones.find((m) => m.id === data.activeMilestoneId) ??
      data.milestones[0]
    );
  }, [data.milestones, data.activeMilestoneId, selectedMilestoneId]);

  const selectedCell: HeatmapCellData = useMemo(() => {
    const allCells = data.heatmapRows.flatMap((row) => row.cells);
    return allCells.find((c) => c.id === selectedCellId) ?? allCells[0];
  }, [data.heatmapRows, selectedCellId]);

  const selectedCellRow = useMemo(() => {
    return (
      data.heatmapRows.find((r) => r.moduleId === selectedCell.moduleId) ??
      data.heatmapRows[0]
    );
  }, [data.heatmapRows, selectedCell.moduleId]);

  const handleMilestoneAction = (milestone: CourseMilestoneNode) => {
    if (milestone.isFinalReward) {
      onNavigateView('dossie');
      return;
    }
    if (milestone.moduleId && milestone.status !== 'locked') {
      onOpenModule(milestone.moduleId);
    }
  };

  return (
    <section
      aria-labelledby="progress-timeline-heading"
      data-testid="course-progress-timeline"
      className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8"
    >
      {/* Clean Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569] tabular-nums">
            <span>
              {data.completedMilestonesCount}/{data.totalMilestonesCount} marcos concluídos
            </span>
            <span aria-hidden="true">·</span>
            <span>Média geral {data.heatmapAveragePct}%</span>
          </div>

          <h2
            id="progress-timeline-heading"
            className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0F172A]"
          >
            Progresso por marcos e etapas
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Modo de visualização de progresso"
          className="inline-flex items-center p-1 bg-[#F6F7F9] border border-[#E2E8F0] rounded-lg self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'timeline'}
            onClick={() => setMode('timeline')}
            className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'timeline' ? 'text-[#0F172A]' : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {mode === 'timeline' && (
              <motion.span
                layoutId="course-progress-viz-tab"
                transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EASE_OUT_EXPO }}
                className="absolute inset-0 bg-[#FFFFFF] border border-[#E2E8F0] rounded-md shadow-xs"
              />
            )}
            <Milestone className="w-3.5 h-3.5 relative z-10" />
            <span className="relative z-10">Marcos</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'heatmap'}
            onClick={() => setMode('heatmap')}
            className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'heatmap' ? 'text-[#0F172A]' : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {mode === 'heatmap' && (
              <motion.span
                layoutId="course-progress-viz-tab"
                transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EASE_OUT_EXPO }}
                className="absolute inset-0 bg-[#FFFFFF] border border-[#E2E8F0] rounded-md shadow-xs"
              />
            )}
            <Grid2x2 className="w-3.5 h-3.5 relative z-10" />
            <span className="relative z-10">Mapa de calor</span>
          </button>
        </div>
      </div>

      {/* Main Dynamic Visualization Area */}
      <div className="pt-6">
        <AnimatePresence mode="wait" initial={false}>
          {mode === 'timeline' ? (
            <motion.div
              key="timeline-view"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="space-y-6"
            >
              {/* Horizontal Milestone Rail */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-[8.3%] right-[8.3%] top-8 -translate-y-1/2 h-0.5 bg-[#E2E8F0] rounded-full overflow-hidden"
                >
                  <motion.div
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: data.timelineFillRatio }}
                    transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                    className="h-full w-full bg-[#C8E01E] origin-left"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative z-10">
                  {data.milestones.map((milestone, idx) => {
                    const isSelected = selectedMilestone.id === milestone.id;
                    const isCompleted = milestone.status === 'completed';
                    const isActive = milestone.status === 'active';

                    return (
                      <motion.button
                        key={milestone.id}
                        type="button"
                        onClick={() => setSelectedMilestoneId(milestone.id)}
                        aria-pressed={isSelected}
                        aria-label={`Inspecionar marco ${milestone.code}: ${milestone.title} (${
                          isCompleted ? 'Concluído' : isActive ? 'Em foco' : 'Bloqueado'
                        })`}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: prefersReducedMotion ? 0 : idx * 0.04,
                          ease: EASE_OUT_EXPO,
                        }}
                        className={`text-left lg:text-center rounded-xl p-3.5 border transition-colors flex lg:flex-col items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2538] ${
                          isSelected
                            ? 'bg-[#F6F7F9] border-[#0D2538]'
                            : 'bg-[#FFFFFF] border-[#E2E8F0] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                            isCompleted
                              ? 'bg-[#C8E01E] border-[#B4CB19] text-[#0F172A]'
                              : isActive
                              ? 'bg-[#0D2538] border-[#0D2538] text-white'
                              : 'bg-[#F6F7F9] border-[#CBD5E1] text-[#64748B]'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-4 h-4 stroke-[2.5]" />
                          ) : isActive ? (
                            <span className="font-mono text-[11px] font-semibold tabular-nums">
                              {milestone.code}
                            </span>
                          ) : (
                            <Lock className="w-3.5 h-3.5" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1 lg:w-full">
                          <div className="font-mono text-[11px] text-[#475569] tabular-nums">
                            {milestone.code} · {milestone.progressPct}%
                          </div>
                          <div className="font-display text-sm font-medium text-[#0F172A] mt-0.5 leading-snug">
                            {milestone.title}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Milestone Inspector */}
              <div className="pt-5 border-t border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="font-mono text-xs text-[#475569] tabular-nums">
                    {selectedMilestone.subtitle} · {selectedMilestone.progressPct}% concluído
                  </div>
                  <p className="text-sm text-[#0F172A] leading-relaxed">
                    {selectedMilestone.celebrationNote}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={
                    !selectedMilestone.isFinalReward && selectedMilestone.status === 'locked'
                  }
                  onClick={() => handleMilestoneAction(selectedMilestone)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    !selectedMilestone.isFinalReward && selectedMilestone.status === 'locked'
                      ? 'bg-[#F6F7F9] border border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                      : 'bg-[#0D2538] text-white hover:bg-[#14354F]'
                  }`}
                >
                  <span>{selectedMilestone.actionLabel}</span>
                  {(selectedMilestone.status !== 'locked' || selectedMilestone.isFinalReward) && (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="heatmap-view"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="space-y-5"
            >
              <div className="overflow-x-auto -mx-1">
                <div className="min-w-[620px] space-y-2 p-1">
                  <div className="grid grid-cols-[190px_repeat(5,minmax(0,1fr))] gap-2 text-xs font-mono text-[#475569] pb-1">
                    <div>Fase</div>
                    <div className="text-center">Lições</div>
                    <div className="text-center">Reflexões</div>
                    <div className="text-center">Missões</div>
                    <div className="text-center">Entregável</div>
                    <div className="text-center">Checkpoint</div>
                  </div>

                  {data.heatmapRows.map((row) => (
                    <div
                      key={row.moduleId}
                      className="grid grid-cols-[190px_repeat(5,minmax(0,1fr))] gap-2 items-center"
                    >
                      <div className="pr-2 min-w-0">
                        <div className="text-xs font-semibold text-[#0F172A] truncate">
                          0{row.moduleId}. {row.shortTitle}
                        </div>
                        <div className="text-[11px] font-mono text-[#475569] tabular-nums">
                          {row.overallPct}%
                        </div>
                      </div>

                      {row.cells.map((cell) => {
                        const style = INTENSITY_STYLES[cell.intensity];
                        const isSelected = selectedCell.id === cell.id;

                        return (
                          <button
                            key={cell.id}
                            type="button"
                            onClick={() => setSelectedCellId(cell.id)}
                            aria-pressed={isSelected}
                            aria-label={`${row.phaseLabel} — ${cell.dimensionLabel}: ${cell.pct}% (${cell.statusLabel})`}
                            className={`rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D2538] ${
                              style.cell
                            } ${isSelected ? 'ring-2 ring-[#0D2538] ring-offset-1' : ''}`}
                          >
                            <div
                              className={`font-mono text-xs font-medium tabular-nums ${style.valueText}`}
                            >
                              {cell.statusLabel}
                            </div>
                            <div className={`font-mono text-[11px] tabular-nums ${style.pctText}`}>
                              {cell.pct}%
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
                <div className="flex flex-wrap items-center gap-3">
                  <span>Intensidade:</span>
                  {([0, 1, 2, 3, 4] as HeatmapIntensity[]).map((level) => (
                    <span key={level} className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`w-3 h-3 rounded-xs border ${INTENSITY_STYLES[level].cell}`}
                      />
                      <span className="font-mono text-[11px]">{INTENSITY_STYLES[level].label}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Inspector */}
              <div className="pt-4 border-t border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="font-mono text-xs text-[#475569]">
                    {selectedCellRow.phaseLabel} · {selectedCell.dimensionLabel} ({selectedCell.pct}%)
                  </div>
                  <p className="text-sm text-[#0F172A] leading-relaxed">
                    {selectedCell.detailText}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!selectedCellRow.isUnlocked}
                  onClick={() => onOpenModule(selectedCellRow.moduleId)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    selectedCellRow.isUnlocked
                      ? 'bg-[#0D2538] text-white hover:bg-[#14354F]'
                      : 'bg-[#F6F7F9] border border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                  }`}
                >
                  {selectedCellRow.isUnlocked ? (
                    <>
                      <span>Ir para {selectedCellRow.phaseLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Complete Fase 0{selectedCellRow.moduleId - 1}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
