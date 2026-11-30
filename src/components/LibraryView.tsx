import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { LIBRARY_TOPICS } from '../data/libraryContent';
import { GamificationSummary, ModuleId } from '../types/course';

interface LibraryViewProps {
  summary: GamificationSummary;
  onOpenModule: (id: ModuleId) => void;
}

const PHASE_FILTERS: { id: 'all' | ModuleId; label: string }[] = [
  { id: 'all', label: 'Todas (23)' },
  { id: 1, label: 'Fase 01' },
  { id: 2, label: 'Fase 02' },
  { id: 3, label: 'Fase 03' },
  { id: 4, label: 'Fase 04' },
  { id: 5, label: 'Fase 05' },
];

export function LibraryView({ summary, onOpenModule }: LibraryViewProps) {
  const [selectedPhase, setSelectedPhase] = useState<'all' | ModuleId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'lib-f1-proposito': true,
  });

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LIBRARY_TOPICS.filter((topic) => {
      if (selectedPhase !== 'all' && topic.moduleId !== selectedPhase) {
        return false;
      }
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.shortDefinition.toLowerCase().includes(q) ||
        topic.definition.toLowerCase().includes(q) ||
        topic.physicalExample.toLowerCase().includes(q) ||
        topic.digitalExample.toLowerCase().includes(q) ||
        topic.commonMistake.toLowerCase().includes(q) ||
        topic.phaseLabel.toLowerCase().includes(q)
      );
    });
  }, [selectedPhase, searchQuery]);

  const allExpanded =
    filteredTopics.length > 0 &&
    filteredTopics.every((topic) => Boolean(expandedIds[topic.id]));

  const toggleTopic = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleToggleExpandAll = () => {
    const nextValue = !allExpanded;
    const nextMap: Record<string, boolean> = { ...expandedIds };
    for (const topic of filteredTopics) {
      nextMap[topic.id] = nextValue;
    }
    setExpandedIds(nextMap);
  };

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <header className="space-y-3 border-b border-[#E2E8F0] pb-7">
        <div className="font-mono text-xs text-[#475569]">
          Guia de consulta rápida · 5 fases · 23 conceitos
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0F172A]">
          Biblioteca do Empreendedor
        </h1>
        <p className="text-base text-[#475569] leading-[1.65] max-w-2xl">
          Consulte rapidamente o que cada conceito do curso significa na prática, com exemplos para negócios físicos e digitais e o erro mais comum a evitar.
        </p>
      </header>

      {/* Search & Phase Filters */}
      <section
        aria-label="Filtros da biblioteca"
        className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 space-y-5"
      >
        <div className="relative">
          <label htmlFor="library-search" className="sr-only">
            Buscar tema na biblioteca
          </label>
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            id="library-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar conceito ou dúvida (ex.: INPI, CAPEX, MVP, NPS, tráfego...)"
            className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-[#CBD5E1] bg-[#F6F7F9] text-sm text-[#0F172A] placeholder-[#64748B] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0D2538] focus:border-[#0D2538]"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/50"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filtrar por fase do curso"
            className="flex flex-wrap items-center gap-2"
          >
            {PHASE_FILTERS.map((filter) => {
              const active = selectedPhase === filter.id;
              return (
                <button
                  key={String(filter.id)}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedPhase(filter.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#0D2538] text-white'
                      : 'bg-[#F6F7F9] text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 text-xs text-[#475569]">
            <span className="font-mono tabular-nums">
              {filteredTopics.length}{' '}
              {filteredTopics.length === 1 ? 'tema encontrado' : 'temas encontrados'}
            </span>
            {filteredTopics.length > 0 && (
              <button
                type="button"
                onClick={handleToggleExpandAll}
                className="font-medium text-[#0D2538] hover:underline underline-offset-4"
              >
                {allExpanded ? 'Recolher tudo' : 'Expandir tudo'}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Expandable Topic Cards */}
      {filteredTopics.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-3">
          <p className="text-base font-medium text-[#0F172A]">
            Nenhum tema encontrado para "{searchQuery}".
          </p>
          <p className="text-sm text-[#475569]">
            Tente buscar outro termo ou limpar o filtro de fase.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedPhase('all');
            }}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#0D2538] text-white text-sm font-medium hover:bg-[#14354F] transition-colors"
          >
            Mostrar todos os 23 temas
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTopics.map((topic) => {
            const isOpen = Boolean(expandedIds[topic.id]);
            const moduleUnlocked = summary.moduleSummaries[topic.moduleId].isUnlocked;

            return (
              <article
                key={topic.id}
                data-testid={`library-topic-${topic.id}`}
                className={`bg-[#FFFFFF] border rounded-2xl transition-colors ${
                  isOpen ? 'border-[#0D2538]/35' : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${topic.id}`}
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#F6F7F9] border border-[#E2E8F0] font-mono text-[11px] font-medium text-[#0D2538]">
                        {topic.phaseLabel}
                      </span>
                      {isOpen && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#C8E01E]"
                        />
                      )}
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
                      {topic.title}
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {topic.shortDefinition}
                    </p>
                  </div>

                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-[#475569] shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0D2538]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`panel-${topic.id}`}
                    className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#E2E8F0] space-y-5"
                  >
                    <div className="space-y-1.5">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#475569]">
                        Definição direta
                      </div>
                      <p className="text-[15px] text-[#0F172A] leading-[1.68]">
                        {topic.definition}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 space-y-1">
                        <div className="font-mono text-[11px] font-medium text-[#0D2538]">
                          Exemplo — Negócio Físico
                        </div>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {topic.physicalExample}
                        </p>
                      </div>

                      <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 space-y-1">
                        <div className="font-mono text-[11px] font-medium text-[#0D2538]">
                          Exemplo — Negócio Digital
                        </div>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {topic.digitalExample}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-2 border-[#C8E01E] bg-[#F6F7F9]/65 rounded-r-xl px-4 py-3">
                      <div className="space-y-0.5">
                        <div className="font-mono text-[11px] font-semibold text-[#0F172A]">
                          Erro comum a evitar
                        </div>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {topic.commonMistake}
                        </p>
                      </div>

                      {moduleUnlocked && (
                        <button
                          type="button"
                          onClick={() => onOpenModule(topic.moduleId)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0D2538] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          <span>Aplicar na {topic.phaseLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
