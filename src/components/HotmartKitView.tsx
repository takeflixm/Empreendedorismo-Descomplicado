import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  CHECKPOINT_UNLOCK_THRESHOLD,
  COURSE_MODULES,
  HOTMART_COPY_BLOCKS,
  STUDENT_JOURNEY_STEPS,
} from '../data/courseContent';
import { HotmartCopyBlock } from '../types/course';

type CopyFilter = 'todos' | HotmartCopyBlock['category'];

const BRAND_SWATCHES = [
  { hex: '#FFFFFF', name: 'Branco Limpo', role: 'Superfície de leitura e cartões', darkText: true },
  { hex: '#F6F7F9', name: 'Cinza Gelo', role: 'Fundo principal arejado', darkText: true },
  { hex: '#0F172A', name: 'Azul-Marinho Profundo', role: 'Títulos e leitura principal', darkText: false },
  { hex: '#475569', name: 'Cinza Grafite', role: 'Textos secundários e notas', darkText: false },
  { hex: '#0D2538', name: 'Azul-Marinho Editorial', role: 'Blocos pontuais de contraste', darkText: false },
  { hex: '#C8E01E', name: 'Verde-Limão Sutil', role: 'Progresso e micro-destaques', darkText: true },
] as const;

export function HotmartKitView() {
  const [copyFilter, setCopyFilter] = useState<CopyFilter>('todos');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleCopyBlocks =
    copyFilter === 'todos'
      ? HOTMART_COPY_BLOCKS
      : HOTMART_COPY_BLOCKS.filter((block) => block.category === copyFilter);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2200);
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="max-w-3xl space-y-2.5">
        <div className="font-mono text-xs text-[#475569]">
          Arquitetura de produto · Hotmart + Instagram + Linktree
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0F172A] leading-[1.1]">
          Roteiro, identidade visual e kit Hotmart
        </h1>
        <p className="editorial-prose text-[#475569]">
          Mantenha a mesma linguagem clara e editorial no ambiente de estudo, na página de vendas da Hotmart e nos materiais de divulgação no Instagram e Linktree.
        </p>
      </section>

      {/* 01. Identidade Visual & Prévias */}
      <section aria-labelledby="brand-identity-heading" className="space-y-6">
        <h2
          id="brand-identity-heading"
          className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0F172A]"
        >
          01. Paleta editorial clara e prévias de canais
        </h2>

        {/* Palette Swatches */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {BRAND_SWATCHES.map((swatch) => {
            const isCopied = copiedId === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => copyText(swatch.hex, swatch.hex)}
                aria-label={`Copiar cor ${swatch.name} ${swatch.hex}`}
                className="text-left bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#0D2538]/50 transition-colors"
              >
                <div
                  className="h-14 w-full flex items-end justify-between p-3 border-b border-[#E2E8F0]"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      swatch.darkText ? 'text-[#0F172A]' : 'text-white'
                    }`}
                  >
                    {isCopied ? 'Copiado' : swatch.hex}
                  </span>
                </div>
                <div className="p-3">
                  <div className="text-xs font-semibold text-[#0F172A]">{swatch.name}</div>
                  <div className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                    {swatch.role}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3 Channel Visual Previews */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Preview 1: Instagram Post Editorial */}
          <article className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-5 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#475569]">
              <span>Carrossel Instagram</span>
              <span>01 / 05</span>
            </div>

            <div className="space-y-4 py-2">
              <div className="text-center font-display text-xl font-medium tracking-[-0.02em] leading-tight text-[#0F172A]">
                Ideia sem método é só ruído.
              </div>

              <div className="relative py-2">
                <div
                  aria-hidden="true"
                  className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-0.5 bg-[#C8E01E]"
                />
                <div className="relative z-10 grid grid-cols-5 gap-1.5">
                  {['01 Base', '02 Caixa', '03 MVP', '04 GTM', '05 NPS'].map((step) => {
                    const [num, label] = step.split(' ');
                    return (
                      <div
                        key={step}
                        className="bg-[#F6F7F9] border border-[#E2E8F0] text-[#0F172A] rounded-lg p-2 text-center"
                      >
                        <div className="font-mono text-[10px] font-semibold text-[#0D2538]">
                          {num}
                        </div>
                        <div className="font-display text-[11px] font-medium mt-0.5">
                          {label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] text-xs text-[#475569]">
              Fundo <span className="font-mono text-[#0F172A]">#FFFFFF</span> e sequência ligada por linha{' '}
              <span className="font-mono text-[#0F172A]">#C8E01E</span>.
            </div>
          </article>

          {/* Preview 2: Linktree Hub */}
          <article className="bg-[#0D2538] text-white rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
              <span>Linktree da Bio</span>
              <span>@empreendedorismo</span>
            </div>

            <div className="space-y-2.5 my-1">
              <div className="text-center mb-3">
                <div className="font-display text-base font-medium tracking-[-0.02em] text-white">
                  Empreendedorismo Descomplicado
                </div>
                <div className="text-xs text-slate-300">
                  Do Zero ao Lançamento em 5 Fases Práticas
                </div>
              </div>

              <div className="w-full py-2.5 px-3.5 rounded-lg bg-[#C8E01E] text-[#0F172A] text-xs font-semibold flex items-center justify-between">
                <span>Entrar no Curso Interativo (Hotmart)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="w-full py-2.5 px-3.5 rounded-lg bg-white/10 border border-white/15 text-white text-xs font-medium text-center">
                Já sou aluno — Acessar via link Hotmart
              </div>
              <div className="w-full py-2.5 px-3.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-medium text-center">
                Checklist gratuito: Nome & INPI
              </div>
            </div>

            <div className="pt-3 border-t border-white/15 text-xs text-slate-300">
              Bloco de destaque em <span className="font-mono text-white">#0D2538</span> com ação principal limpa.
            </div>
          </article>

          {/* Preview 3: Hotmart Sales Page Hero Block */}
          <article className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#475569]">
              <span>Dobra Página Hotmart</span>
              <span>Checkout + Link</span>
            </div>

            <div className="space-y-3">
              <div className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A] leading-snug">
                Não compre mais um curso de vídeos soltos. Construa sua empresa passo a passo.
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                A compra na Hotmart libera seu link exclusivo para a trilha de 5 fases com Canvas, calculadora financeira, plano de lançamento e certificado.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0D2538] text-white text-xs font-medium">
                <span>Liberar meu acesso</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] text-xs text-[#475569]">
              Tipografia Outfit + Manrope em fundo claro para leitura sem fadiga.
            </div>
          </article>
        </div>
      </section>

      {/* 02. Roteiro de Fluxo do Aluno */}
      <section aria-labelledby="journey-flow-heading" className="space-y-5">
        <h2
          id="journey-flow-heading"
          className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0F172A]"
        >
          02. Fluxo do aluno (da descoberta ao certificado)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STUDENT_JOURNEY_STEPS.map((item) => (
            <article
              key={item.step}
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#475569] mb-2">
                  <span className="font-mono font-semibold text-[#0D2538]">
                    Etapa {item.step}
                  </span>
                  <span>{item.channel}</span>
                </div>
                <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] text-xs text-[#475569]">
                <span className="font-semibold text-[#0F172A]">Ação do aluno: </span>
                {item.studentAction}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 03. Estrutura das 5 Fases */}
      <section aria-labelledby="gamification-rules-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2
            id="gamification-rules-heading"
            className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0F172A]"
          >
            03. Mapa das 5 fases e checkpoints ({CHECKPOINT_UNLOCK_THRESHOLD}% por etapa)
          </h2>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F6F7F9] border-b border-[#E2E8F0] text-xs font-semibold text-[#475569]">
                  <th className="py-3.5 px-4">Fase & Módulo</th>
                  <th className="py-3.5 px-4">Referência Teórica</th>
                  <th className="py-3.5 px-4">Entregável Prático</th>
                  <th className="py-3.5 px-4">Checkpoint</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {COURSE_MODULES.map((mod) => (
                  <tr key={mod.id} className="align-top">
                    <td className="py-3.5 px-4 font-medium text-[#0F172A]">
                      <span className="font-mono text-xs text-[#0D2538] mr-1.5">0{mod.id}</span>
                      {mod.title}
                    </td>
                    <td className="py-3.5 px-4 text-[#475569]">{mod.theoreticalBase}</td>
                    <td className="py-3.5 px-4 text-[#0F172A]">{mod.deliverableTitle}</td>
                    <td className="py-3.5 px-4 font-medium text-[#0D2538] whitespace-nowrap">
                      {mod.badge.name}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04. Textos Curtos Prontos para Página da Hotmart */}
      <section aria-labelledby="hotmart-copy-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2
              id="hotmart-copy-heading"
              className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0F172A]"
            >
              04. Textos curtos de apoio para Hotmart e divulgação
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Copie diretamente para a página de vendas da Hotmart, e-mail pós-compra e bio do Instagram.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar textos de apoio"
            className="flex items-center gap-1 p-1 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl self-start"
          >
            {(
              [
                ['todos', 'Todos'],
                ['pagina_vendas', 'Página Hotmart'],
                ['acesso_link', 'Acesso & FAQ'],
                ['divulgacao', 'Instagram/Linktree'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={copyFilter === value}
                onClick={() => setCopyFilter(value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  copyFilter === value
                    ? 'bg-[#0D2538] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibleCopyBlocks.map((block) => {
            const isCopied = copiedId === block.id;
            return (
              <article
                key={block.id}
                className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-medium text-[#0F172A]">
                        {block.label}
                      </h3>
                      <p className="text-xs text-[#475569] mt-0.5">{block.usageHint}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(block.id, block.content)}
                      aria-label={`Copiar texto: ${block.label}`}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        isCopied
                          ? 'bg-[#C8E01E] border-[#B4CB19] text-[#0F172A]'
                          : 'bg-[#F6F7F9] border-[#CBD5E1] text-[#0F172A] hover:border-[#0D2538]'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="bg-[#F6F7F9] border border-[#E2E8F0] rounded-xl p-4 text-sm text-[#475569] whitespace-pre-line leading-relaxed">
                    {block.content}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
