import { FormEvent, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COURSE_MODULES } from '../data/courseContent';
import { BusinessFormat, StudentProfile } from '../types/course';
import { DiagonalCtaButton } from './DotMatrixEmblem';

interface HotmartAccessGateProps {
  onStartCourse: (profile: StudentProfile) => void;
  onLoadDemoProject: () => void;
  onViewLibraryDirectly: () => void;
}

const FORMAT_OPTIONS: { value: BusinessFormat; label: string; hint: string }[] = [
  { value: 'digital', label: 'Negócio Digital', hint: 'Infoprodutos, serviços ou SaaS' },
  { value: 'fisico', label: 'Negócio Físico', hint: 'Loja, café ou serviço local' },
  { value: 'hibrido', label: 'Modelo Híbrido', hint: 'Operação física + venda online' },
];

export function HotmartAccessGate({
  onStartCourse,
  onLoadDemoProject,
  onViewLibraryDirectly,
}: HotmartAccessGateProps) {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [format, setFormat] = useState<BusinessFormat>('digital');
  const [accessCode, setAccessCode] = useState('HTM-ED-2026');
  const [errors, setErrors] = useState<{ name?: string; businessName?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; businessName?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para personalizar o curso e o certificado.';
    }
    if (businessName.trim().length < 2) {
      nextErrors.businessName = 'Digite um nome provisório para o seu projeto ou empresa.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onStartCourse({
      name: name.trim(),
      businessName: businessName.trim(),
      format,
      accessCode: accessCode.trim() || 'HTM-ED-2026',
      startedAt: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0F172A] flex flex-col">
      {/* Clean 3-Zone Light Header */}
      <header className="bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={onViewLibraryDirectly}
            className="text-xs sm:text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
          >
            Biblioteca
          </button>

          <span className="font-display text-sm sm:text-[17px] font-semibold tracking-[-0.02em] text-[#0F172A] truncate min-w-0 text-center">
            Empreendedorismo Descomplicado
          </span>

          <button
            type="button"
            onClick={onLoadDemoProject}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0D2538] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Exemplo</span>
            <span className="hidden sm:inline">Explorar exemplo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Punctual Atmospheric Navy Editorial Banner */}
        <section className="bg-[#0D2538] text-white rounded-2xl px-6 sm:px-10 py-8 sm:py-10">
          <div className="max-w-2xl space-y-3">
            <div className="font-mono text-xs text-[#C8E01E]">
              Acesso via Hotmart · 05 fases práticas
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-white">
              Estruture e lance sua empresa com clareza, do zero ao pós-venda.
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Sem aulas intermináveis. Em cada etapa você lê o essencial, responde reflexões guiadas e constrói os entregáveis reais do seu negócio.
            </p>
          </div>
          <div className="mt-7 h-0.5 w-24 bg-[#C8E01E] rounded-full" />
        </section>

        {/* Clean 2-Column Onboarding Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-1 border-b border-[#E2E8F0] pb-4">
              <div className="font-mono text-xs text-[#475569]">Passo inicial</div>
              <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#0F172A]">
                Personalize sua trilha em 20 segundos
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-medium text-[#0F172A] mb-1.5"
                >
                  Seu nome completo
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Ex.: Gabriel Santos"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] placeholder-[#94A3B8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2538] focus:border-[#0D2538]"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="business-name"
                  className="block text-sm font-medium text-[#0F172A] mb-1.5"
                >
                  Nome do projeto (pode ser provisório)
                </label>
                <input
                  id="business-name"
                  type="text"
                  value={businessName}
                  onChange={(e) => {
                    setBusinessName(e.target.value);
                    if (errors.businessName)
                      setErrors((prev) => ({ ...prev, businessName: undefined }));
                  }}
                  placeholder="Ex.: Studio Raiz ou Café do Bairro"
                  aria-invalid={Boolean(errors.businessName)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] placeholder-[#94A3B8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0D2538] focus:border-[#0D2538]"
                />
                {errors.businessName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.businessName}
                  </p>
                )}
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-[#0F172A] mb-2">
                Formato principal do negócio
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {FORMAT_OPTIONS.map((opt) => {
                  const selected = format === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFormat(opt.value)}
                      className={`text-left p-3.5 rounded-xl border transition-colors ${
                        selected
                          ? 'border-[#0D2538] bg-[#F6F7F9] text-[#0F172A] ring-1 ring-[#0D2538]'
                          : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#0F172A]">{opt.label}</div>
                      <div className="text-xs mt-0.5 leading-snug text-[#475569]">
                        {opt.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label
                  htmlFor="hotmart-code"
                  className="block text-xs font-medium text-[#475569] mb-1.5"
                >
                  Código Hotmart (pré-preenchido)
                </label>
                <input
                  id="hotmart-code"
                  type="text"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  className="w-full sm:w-48 px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F6F7F9] text-[#0F172A] font-mono text-xs focus:outline-none focus:ring-2 focus:ring-[#0D2538]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onLoadDemoProject}
                  className="text-sm font-medium text-[#475569] hover:text-[#0F172A] underline underline-offset-4 transition-colors"
                >
                  Carregar exemplo concluído
                </button>
                <DiagonalCtaButton
                  type="submit"
                  label="Começar jornada"
                  tone="navy"
                  arrow="right"
                  size="lg"
                />
              </div>
            </div>
          </form>

          {/* Quiet 5-Phase Roadmap Summary */}
          <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <div className="font-mono text-xs text-[#475569]">01/05 — Visão geral</div>
              <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#0F172A]">
                As 5 fases do percurso
              </h3>
            </div>

            <ol className="divide-y divide-[#E2E8F0]">
              {COURSE_MODULES.map((mod) => (
                <li key={mod.id} className="py-3 first:pt-0 last:pb-0 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[#0D2538] tabular-nums shrink-0">
                    0{mod.id}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0F172A] leading-snug">
                      {mod.shortTitle}
                    </div>
                    <div className="text-xs text-[#475569] mt-0.5 leading-snug">
                      {mod.deliverableTitle}
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <p className="pt-4 border-t border-[#E2E8F0] text-xs text-[#475569] leading-relaxed">
              Ao concluir os 5 checkpoints, você libera seu Dossiê Executivo em PDF e o Certificado Nominal de conclusão.
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}
