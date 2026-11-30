import {
  CheckCircle2,
  Download,
  Lock,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { COURSE_MODULES } from '../data/courseContent';
import {
  CourseProgressState,
  GamificationSummary,
  ModuleId,
} from '../types/course';
import {
  calculateFinancialModel,
  calculateNpsMetrics,
  formatCurrencyBRL,
} from '../utils/courseEngine';

interface DossierCertificateViewProps {
  state: CourseProgressState;
  summary: GamificationSummary;
  onOpenModule: (id: ModuleId) => void;
  onLoadDemoProject: () => void;
  onResetProgress: () => void;
}

export function DossierCertificateView({
  state,
  summary,
  onOpenModule,
  onLoadDemoProject,
  onResetProgress,
}: DossierCertificateViewProps) {
  const fin = calculateFinancialModel(state.financial);
  const nps = calculateNpsMetrics(
    state.scaleNps.promoters,
    state.scaleNps.passives,
    state.scaleNps.detractors
  );
  const profile = state.profile;

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dossie-${(profile?.businessName || 'minha-empresa')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header & Actions */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 no-print">
        <div>
          <p className="font-mono text-xs text-[#475569] mb-1">
            Consolidação executiva · {profile?.businessName || 'Minha Empresa'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0F172A]">
            Dossiê do Negócio & Certificado
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-1 max-w-2xl leading-relaxed">
            Resumo consolidado das 5 fases em formato limpo para salvar em PDF ou compartilhar com sócios e mentores.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0D2538] rounded-lg hover:bg-[#14354F] transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / Salvar PDF</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium text-[#0F172A] bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg hover:border-[#0D2538]/40 transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Exportar JSON</span>
          </button>

          {!summary.finalRewardUnlocked && (
            <button
              type="button"
              onClick={onLoadDemoProject}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#0F172A] bg-[#F6F7F9] border border-[#CBD5E1] rounded-lg hover:bg-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              <span>Simular concluído</span>
            </button>
          )}

          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </section>

      {/* Final Certificate */}
      <section className="print-break-inside-avoid">
        {summary.finalRewardUnlocked ? (
          <div className="bg-[#FFFFFF] text-[#0F172A] border border-[#CBD5E1] rounded-2xl overflow-hidden">
            <div className="bg-[#0D2538] text-white px-8 sm:px-10 py-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#C8E01E]">
              <div>
                <div className="font-mono text-xs text-[#C8E01E]">
                  Certificado de conclusão · 05/05 fases
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white mt-1">
                  Empreendedorismo Descomplicado
                </h2>
              </div>
              <div className="font-mono text-xs text-slate-300">
                Hotmart {profile?.accessCode || 'HTM-ED-2026'}
              </div>
            </div>

            <div className="p-8 sm:p-10 space-y-6">
              <div className="space-y-2.5">
                <p className="text-sm text-[#475569]">Certificamos que</p>
                <p className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                  {profile?.name || 'Aluno Concluinte'}
                </p>
                <p className="editorial-prose text-[#475569] max-w-3xl">
                  concluiu as 5 fases práticas do curso{' '}
                  <strong className="text-[#0F172A]">
                    Empreendedorismo Descomplicado: Como Abrir Sua Empresa do Zero ao Lançamento
                  </strong>
                  , estruturando o projeto{' '}
                  <strong className="text-[#0D2538]">
                    {profile?.businessName || 'Minha Empresa'}
                  </strong>{' '}
                  com Business Model Canvas, modelagem financeira, plano de marca e MVP, estratégia Go-to-Market e plano de pós-venda e escala com NPS.
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <div className="text-[#475569]">Aproveitamento</div>
                  <div className="font-mono font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                    100% · Nível {summary.levelNumber}
                  </div>
                </div>
                <div>
                  <div className="text-[#475569]">Checkpoints</div>
                  <div className="font-mono font-semibold text-[#0D2538] mt-0.5 tabular-nums">
                    5 de 5 fases
                  </div>
                </div>
                <div>
                  <div className="text-[#475569]">Registro Hotmart</div>
                  <div className="font-mono font-semibold text-[#0F172A] mt-0.5">
                    {profile?.accessCode || 'HTM-ED-2026'}
                  </div>
                </div>
                <div>
                  <div className="text-[#475569]">Data de emissão</div>
                  <div className="font-mono font-semibold text-[#0F172A] mt-0.5">
                    {new Date().toLocaleDateString('pt-BR')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F6F7F9] border border-[#E2E8F0] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-[#0D2538]" />
              </div>
              <div>
                <h2 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
                  Certificado Nominal bloqueado ({summary.unlockedBadges.length}/5 fases validadas)
                </h2>
                <p className="text-sm text-[#475569] mt-1 max-w-2xl">
                  Conclua o checkpoint (≥ 70%) de todas as 5 fases para desbloquear automaticamente seu Certificado Nominal em PDF.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenModule(summary.recommendedModuleId)}
              className="px-4 py-2.5 text-sm font-medium text-white bg-[#0D2538] rounded-lg hover:bg-[#14354F] transition-colors whitespace-nowrap shrink-0"
            >
              Continuar Fase 0{summary.recommendedModuleId}
            </button>
          </div>
        )}
      </section>

      {/* Consolidated Executive Business Blueprint */}
      <div className="space-y-6">
        {/* Phase 1 Summary */}
        <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 print-surface-light print-break-inside-avoid">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#E2E8F0] mb-4">
            <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
              <span className="font-mono text-[#0D2538] mr-2">01.</span>
              Identidade do Negócio & Business Model Canvas
            </h3>
            <span className="text-xs font-mono text-[#475569]">
              Domínio: {state.canvas.dominioVerificado ? 'Validado' : 'Pendente'} · INPI:{' '}
              {state.canvas.inpiVerificado ? 'Validado' : 'Pendente'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
            <div>
              <div className="text-xs font-semibold text-[#475569]">Proposta de Valor</div>
              <p className="text-[#0F172A] mt-1 leading-relaxed">
                {state.canvas.propostaValor || 'Ainda não preenchido na Fase 01.'}
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#475569]">Segmento & Persona</div>
              <p className="text-[#0F172A] mt-1 leading-relaxed">
                {state.canvas.segmentoClientes || 'Ainda não preenchido na Fase 01.'}
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#475569]">Fontes de Receita</div>
              <p className="text-[#0F172A] mt-1 leading-relaxed">
                {state.canvas.fontesReceita || 'Ainda não preenchido na Fase 01.'}
              </p>
            </div>
          </div>

          {state.reflectionAnswers['m1-r1'] && (
            <div className="mt-4 pt-4 border-t border-[#E2E8F0] text-sm">
              <span className="text-xs font-semibold text-[#0D2538]">
                Propósito (Quem sentiria falta se fechasse amanhã):
              </span>
              <p className="text-[#475569] mt-1 leading-relaxed">
                {state.reflectionAnswers['m1-r1']}
              </p>
            </div>
          )}
        </section>

        {/* Phase 2 Summary */}
        <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 print-surface-light print-break-inside-avoid">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#E2E8F0] mb-4">
            <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
              <span className="font-mono text-[#0D2538] mr-2">02.</span>
              Estrutura Financeira, Ponto de Equilíbrio & Capital de Giro
            </h3>
            <span className="text-xs font-medium text-[#0D2538]">{fin.viabilityLabel}</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="text-xs text-[#475569]">CAPEX Essencial</div>
              <div className="font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                {formatCurrencyBRL(fin.capexEssential)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#475569]">Custo Fixo Mensal</div>
              <div className="font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                {formatCurrencyBRL(fin.monthlyFixedCost)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#475569]">Ponto de Equilíbrio</div>
              <div className="font-mono text-lg font-semibold text-[#0D2538] tabular-nums">
                {fin.breakEvenUnits !== null ? `${fin.breakEvenUnits} un./mês` : 'Ajustar margem'}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#475569]">Caixa Inicial Recomendado</div>
              <div className="font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                {formatCurrencyBRL(fin.initialCashNeeded)}
              </div>
            </div>
          </div>
        </section>

        {/* Phase 3 & 4 Summary */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 print-break-inside-avoid">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-3 print-surface-light">
            <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A] pb-3 border-b border-[#E2E8F0]">
              <span className="font-mono text-[#0D2538] mr-2">03.</span>
              Marca, Comunicação & MVP
            </h3>
            <div className="text-sm space-y-2.5">
              <div>
                <span className="text-xs font-semibold text-[#475569]">Personalidade & Voz: </span>
                <span className="text-[#0F172A]">
                  {state.brandMvp.brandArchetype || 'Pendente'}
                  {state.brandMvp.voiceTone ? ` — ${state.brandMvp.voiceTone}` : ''}
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#475569]">Canais Prioritários: </span>
                <span className="text-[#0F172A]">
                  {state.brandMvp.primaryChannels.join(', ') || 'Nenhum selecionado'}
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#475569]">Hipótese de MVP: </span>
                <p className="text-[#475569] mt-0.5 leading-relaxed">
                  {state.brandMvp.mvpHypothesis || 'Ainda não definida na Fase 03.'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-3 print-surface-light">
            <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A] pb-3 border-b border-[#E2E8F0]">
              <span className="font-mono text-[#0D2538] mr-2">04.</span>
              Lançamento (Go-to-Market)
            </h3>
            <div className="text-sm space-y-2.5">
              <div>
                <span className="text-xs font-semibold text-[#475569]">Janela de Lançamento: </span>
                <span className="text-[#0F172A]">
                  {state.launchPlan.launchDateLabel || 'Pendente'}
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#475569]">Canais de Venda: </span>
                <span className="text-[#0F172A]">
                  {state.launchPlan.salesChannels.join(', ') || 'Pendente'} · Verba pago:{' '}
                  <span className="font-mono tabular-nums text-[#0D2538] font-medium">
                    {formatCurrencyBRL(state.launchPlan.paidBudget)}
                  </span>
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#475569]">Gancho Teaser: </span>
                <p className="text-[#475569] mt-0.5 leading-relaxed">
                  {state.launchPlan.teaserHook || 'Ainda não definido na Fase 04.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 5 Summary */}
        <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 print-surface-light print-break-inside-avoid">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#E2E8F0] mb-4">
            <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
              <span className="font-mono text-[#0D2538] mr-2">05.</span>
              Pós-Venda, NPS & Plano de Escala 10x
            </h3>
            <span className="font-mono text-sm font-semibold text-[#0D2538] tabular-nums">
              NPS: {nps.score !== null ? (nps.score > 0 ? `+${nps.score}` : nps.score) : '—'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
            <div>
              <div className="text-xs font-semibold text-[#475569]">
                Primeira Vitória (Customer Success)
              </div>
              <p className="text-[#0F172A] mt-1 leading-relaxed">
                {state.scaleNps.csFirstWin || 'Ainda não preenchido na Fase 05.'}
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#475569]">Gargalo no Teste 10x</div>
              <p className="text-[#0F172A] mt-1 leading-relaxed">
                {state.scaleNps.scale10xBottleneck || 'Ainda não preenchido na Fase 05.'}
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#475569]">Ação Preventiva & Upsell</div>
              <p className="text-[#0F172A] mt-1 leading-relaxed">
                {state.scaleNps.scale10xFix || 'Ainda não preenchido na Fase 05.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-4 text-xs text-[#475569]">
            {COURSE_MODULES.map((m) => {
              const earned = summary.moduleSummaries[m.id].isCheckpointReached;
              return (
                <span key={m.id} className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${earned ? 'text-[#0D2538]' : 'text-[#CBD5E1]'}`}
                  />
                  <span>{m.badge.name}</span>
                </span>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
