import { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, LogOut, Menu, User, X } from 'lucide-react';
import { GamificationSummary, MainView, StudentProfile } from '../types/course';

interface TopNavProps {
  activeView: MainView;
  profile: StudentProfile;
  onChangeView: (view: MainView) => void;
  onJumpToGamification: () => void;
  onResetProgress: () => void;
  summary: GamificationSummary;
}

export function TopNav({
  activeView,
  profile,
  onChangeView,
  onJumpToGamification,
  onResetProgress,
  summary,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const completedPhases = summary.unlockedBadges.length;

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [profileMenuOpen]);

  const handleNavClick = (view: MainView) => {
    onChangeView(view);
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  };

  const handleProgressClick = () => {
    onJumpToGamification();
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  };

  const handleLogoutClick = () => {
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
    onResetProgress();
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E2E8F0] no-print">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1 md:flex-initial">
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F6F7F9] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('trilha')}
            className="font-display text-sm sm:text-[17px] font-semibold tracking-[-0.02em] text-[#0F172A] truncate min-w-0 text-left hover:text-[#0D2538] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D2538]"
          >
            Empreendedorismo Descomplicado
          </button>
        </div>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Navegação principal do curso"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium"
        >
          <button
            type="button"
            aria-current={activeView === 'trilha' || activeView === 'modulo' ? 'page' : undefined}
            onClick={() => handleNavClick('trilha')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activeView === 'trilha' || activeView === 'modulo'
                ? 'text-[#0F172A] border-[#C8E01E]'
                : 'text-[#475569] border-transparent hover:text-[#0F172A]'
            }`}
          >
            Fases
          </button>
          <button
            type="button"
            onClick={handleProgressClick}
            className="py-1 whitespace-nowrap shrink-0 text-[#475569] border-b-2 border-transparent hover:text-[#0F172A] transition-colors"
          >
            Progresso
          </button>
          <button
            type="button"
            aria-current={activeView === 'quiz' ? 'page' : undefined}
            onClick={() => handleNavClick('quiz')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activeView === 'quiz'
                ? 'text-[#0F172A] border-[#C8E01E]'
                : 'text-[#475569] border-transparent hover:text-[#0F172A]'
            }`}
          >
            Quiz
          </button>
          <button
            type="button"
            aria-current={activeView === 'bonus' ? 'page' : undefined}
            onClick={() => handleNavClick('bonus')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activeView === 'bonus'
                ? 'text-[#0F172A] border-[#C8E01E]'
                : 'text-[#475569] border-transparent hover:text-[#0F172A]'
            }`}
          >
            Bônus
          </button>
          <button
            type="button"
            aria-current={activeView === 'biblioteca' ? 'page' : undefined}
            onClick={() => handleNavClick('biblioteca')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activeView === 'biblioteca'
                ? 'text-[#0F172A] border-[#C8E01E]'
                : 'text-[#475569] border-transparent hover:text-[#0F172A]'
            }`}
          >
            Biblioteca
          </button>
        </nav>

        {/* Zone 3: Minimalist User Profile Menu */}
        <div ref={profileMenuRef} className="relative flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              setProfileMenuOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-expanded={profileMenuOpen}
            aria-haspopup="menu"
            aria-label={`Menu do perfil de ${profile.name}`}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2538] ${
              profileMenuOpen || activeView === 'dossie'
                ? 'bg-[#FFFFFF] text-[#0F172A] border-[#0D2538]/40'
                : 'bg-[#F6F7F9] text-[#0F172A] border-[#E2E8F0] hover:border-[#CBD5E1]'
            }`}
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0D2538] text-white shrink-0">
              <User className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="max-w-[96px] sm:max-w-[140px] truncate text-[#0F172A]">
              {profile.name}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`w-3.5 h-3.5 text-[#475569] transition-transform duration-150 ${
                profileMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {profileMenuOpen && (
            <div
              role="menu"
              aria-label="Opções da conta do aluno"
              className="absolute right-0 top-full mt-2 w-64 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl shadow-sm py-2 z-40"
            >
              <div className="px-4 py-2.5 border-b border-[#E2E8F0] space-y-0.5">
                <div className="text-sm font-semibold text-[#0F172A] truncate">
                  {profile.name}
                </div>
                <div className="text-xs text-[#475569] truncate">
                  {profile.businessName}
                </div>
                <div className="font-mono text-[11px] text-[#64748B] pt-1 tabular-nums">
                  0{completedPhases}/05 fases concluídas
                </div>
              </div>

              <div className="py-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavClick('dossie')}
                  className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 transition-colors ${
                    activeView === 'dossie'
                      ? 'bg-[#F6F7F9] text-[#0F172A] font-medium'
                      : 'text-[#0F172A] hover:bg-[#F6F7F9]'
                  }`}
                >
                  <FileText className="w-4 h-4 text-[#0D2538] shrink-0" aria-hidden="true" />
                  <span>Meu Dossiê & Certificado</span>
                </button>
              </div>

              <div className="border-t border-[#E2E8F0] my-1" />

              <div className="py-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogoutClick}
                  className="w-full text-left px-4 py-2 text-sm text-[#475569] hover:text-[#0F172A] hover:bg-[#F6F7F9] flex items-center gap-2.5 transition-colors"
                >
                  <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Sair / Trocar aluno</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu móvel do curso"
          className="md:hidden border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 space-y-1"
        >
          <button
            type="button"
            onClick={() => handleNavClick('trilha')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeView === 'trilha' || activeView === 'modulo'
                ? 'bg-[#F6F7F9] text-[#0F172A]'
                : 'text-[#475569]'
            }`}
          >
            Fases do curso
          </button>
          <button
            type="button"
            onClick={handleProgressClick}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#475569] hover:bg-[#F6F7F9]"
          >
            Progresso e mapa
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('quiz')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeView === 'quiz' ? 'bg-[#F6F7F9] text-[#0F172A]' : 'text-[#475569]'
            }`}
          >
            Quiz diagnóstico
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('bonus')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeView === 'bonus' ? 'bg-[#F6F7F9] text-[#0F172A]' : 'text-[#475569]'
            }`}
          >
            Bônus
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('biblioteca')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeView === 'biblioteca' ? 'bg-[#F6F7F9] text-[#0F172A]' : 'text-[#475569]'
            }`}
          >
            Biblioteca
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('dossie')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeView === 'dossie' ? 'bg-[#F6F7F9] text-[#0F172A]' : 'text-[#475569]'
            }`}
          >
            Dossiê e certificado
          </button>
        </nav>
      )}
    </header>
  );
}
