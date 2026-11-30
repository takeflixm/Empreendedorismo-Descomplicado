import { useEffect, useMemo, useState } from 'react';
import { BonusView } from './components/BonusView';
import { CourseMapView } from './components/CourseMapView';
import { DossierCertificateView } from './components/DossierCertificateView';
import { HotmartAccessGate } from './components/HotmartAccessGate';
import { InteractiveQuizView } from './components/InteractiveQuizView';
import { LibraryView } from './components/LibraryView';
import { ModuleWorkspaceView } from './components/ModuleWorkspaceView';
import { TopNav } from './components/TopNav';
import {
  createDemoCompletedState,
  createEmptyCourseState,
} from './data/courseContent';
import {
  BrandMvpData,
  BusinessModelCanvasData,
  CourseProgressState,
  FinancialModelInputs,
  LaunchPlanData,
  MainView,
  ModuleId,
  ScaleNpsData,
  StudentProfile,
} from './types/course';
import { getGamificationSummary, mergeSavedState } from './utils/courseEngine';

const STORAGE_KEY = 'empreendedorismo_descomplicado_state_v1';

function loadInitialState(): CourseProgressState {
  const params = new URLSearchParams(window.location.search);
  const autostart = params.get('autostart') === '1';

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = mergeSavedState(JSON.parse(raw));
      if (parsed.profile || !autostart) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors and start fresh
  }

  const fresh = createEmptyCourseState();
  if (autostart) {
    fresh.profile = {
      name: 'Lucas Ferreira',
      businessName: 'Studio Café & Ideias',
      format: 'hibrido',
      accessCode: 'HTM-ED-2026',
      startedAt: new Date().toISOString().slice(0, 10),
    };
  }
  return fresh;
}

export default function App() {
  const [state, setState] = useState<CourseProgressState>(() => loadInitialState());
  const [activeView, setActiveView] = useState<MainView>('trilha');
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>(1);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const summary = useMemo(() => getGamificationSummary(state), [state]);

  const handleStartCourse = (profile: StudentProfile) => {
    setState((prev) => ({ ...prev, profile }));
    setActiveView('trilha');
    setActiveModuleId(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadDemoProject = (targetView: MainView = 'trilha') => {
    const safeView: MainView =
      targetView === 'trilha' ||
      targetView === 'modulo' ||
      targetView === 'quiz' ||
      targetView === 'bonus' ||
      targetView === 'biblioteca' ||
      targetView === 'dossie'
        ? targetView
        : 'trilha';
    const demo = createDemoCompletedState();
    setState(demo);
    setActiveView(safeView);
    setActiveModuleId(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewLibraryDirectly = () => {
    setState((prev) => ({
      ...prev,
      profile: prev.profile ?? {
        name: 'Visitante',
        businessName: 'Meu Novo Negócio',
        format: 'digital',
        accessCode: 'HTM-ED-2026',
        startedAt: new Date().toISOString().slice(0, 10),
      },
    }));
    setActiveView('biblioteca');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModule = (id: ModuleId) => {
    if (!summary.moduleSummaries[id].isUnlocked) return;
    setActiveModuleId(id);
    setActiveView('modulo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeView = (view: MainView) => {
    if (view === 'modulo' && !summary.moduleSummaries[activeModuleId].isUnlocked) {
      setActiveModuleId(summary.recommendedModuleId);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToGamification = () => {
    setActiveView('trilha');
    window.setTimeout(() => {
      document
        .getElementById('gamificacao-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleToggleFreeNavigation = () => {
    setState((prev) => ({ ...prev, freeNavigationMode: !prev.freeNavigationMode }));
  };

  const handleToggleLesson = (lessonId: string) => {
    setState((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: !prev.completedLessons[lessonId],
      },
    }));
  };

  const handleUpdateReflection = (reflectionId: string, value: string) => {
    setState((prev) => ({
      ...prev,
      reflectionAnswers: {
        ...prev.reflectionAnswers,
        [reflectionId]: value,
      },
    }));
  };

  const handleToggleMission = (missionId: string) => {
    setState((prev) => ({
      ...prev,
      completedMissions: {
        ...prev.completedMissions,
        [missionId]: !prev.completedMissions[missionId],
      },
    }));
  };

  const handleUpdateCanvas = (patch: Partial<BusinessModelCanvasData>) => {
    setState((prev) => ({
      ...prev,
      canvas: { ...prev.canvas, ...patch },
    }));
  };

  const handleUpdateFinancial = (
    updater: (prev: FinancialModelInputs) => FinancialModelInputs
  ) => {
    setState((prev) => ({
      ...prev,
      financial: updater(prev.financial),
      financialCalibrated: true,
    }));
  };

  const handleUpdateBrandMvp = (patch: Partial<BrandMvpData>) => {
    setState((prev) => ({
      ...prev,
      brandMvp: { ...prev.brandMvp, ...patch },
    }));
  };

  const handleUpdateLaunchPlan = (patch: Partial<LaunchPlanData>) => {
    setState((prev) => ({
      ...prev,
      launchPlan: { ...prev.launchPlan, ...patch },
    }));
  };

  const handleUpdateScaleNps = (patch: Partial<ScaleNpsData>) => {
    setState((prev) => ({
      ...prev,
      scaleNps: { ...prev.scaleNps, ...patch },
      npsCalibrated: true,
    }));
  };

  const handleResetProgress = () => {
    const fresh = createEmptyCourseState();
    setState(fresh);
    setActiveModuleId(1);
    setActiveView('trilha');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  if (!state.profile) {
    return (
      <HotmartAccessGate
        onStartCourse={handleStartCourse}
        onLoadDemoProject={() => handleLoadDemoProject('trilha')}
        onViewLibraryDirectly={handleViewLibraryDirectly}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0F172A] flex flex-col overflow-x-clip">
      <TopNav
        activeView={activeView}
        profile={state.profile}
        onChangeView={handleChangeView}
        onJumpToGamification={handleJumpToGamification}
        onResetProgress={handleResetProgress}
        summary={summary}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeView === 'trilha' && (
          <CourseMapView
            state={state}
            summary={summary}
            onOpenModule={handleOpenModule}
            onToggleFreeNavigation={handleToggleFreeNavigation}
            onNavigateView={handleChangeView}
            onLoadDemoProject={() => handleLoadDemoProject('trilha')}
          />
        )}

        {activeView === 'modulo' && (
          <ModuleWorkspaceView
            moduleId={activeModuleId}
            state={state}
            summary={summary}
            onSelectModule={handleOpenModule}
            onBackToMap={() => handleChangeView('trilha')}
            onGoToDossier={() => handleChangeView('dossie')}
            onToggleLesson={handleToggleLesson}
            onUpdateReflection={handleUpdateReflection}
            onToggleMission={handleToggleMission}
            onUpdateCanvas={handleUpdateCanvas}
            onUpdateFinancial={handleUpdateFinancial}
            onUpdateBrandMvp={handleUpdateBrandMvp}
            onUpdateLaunchPlan={handleUpdateLaunchPlan}
            onUpdateScaleNps={handleUpdateScaleNps}
          />
        )}

        {activeView === 'quiz' && (
          <InteractiveQuizView
            summary={summary}
            onOpenModule={handleOpenModule}
            onBackToMap={() => handleChangeView('trilha')}
          />
        )}

        {activeView === 'bonus' && (
          <BonusView businessName={state.profile.businessName} />
        )}

        {activeView === 'biblioteca' && (
          <LibraryView summary={summary} onOpenModule={handleOpenModule} />
        )}

        {activeView === 'dossie' && (
          <DossierCertificateView
            state={state}
            summary={summary}
            onOpenModule={handleOpenModule}
            onLoadDemoProject={() => handleLoadDemoProject('dossie')}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <footer className="bg-[#0D2538] text-white border-t-2 border-[#C8E01E] mt-16 no-print">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <div className="leading-relaxed">
            <span className="font-display font-medium text-white">
              Empreendedorismo Descomplicado
            </span>{' '}
            · Do Zero ao Lançamento · Progresso salvo localmente ·{' '}
            <span className="text-slate-200 font-medium">Produzido por GJ Inova</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleChangeView('quiz')}
              className="hover:text-[#C8E01E] transition-colors"
            >
              Quiz diagnóstico
            </button>
            <button
              type="button"
              onClick={() => handleChangeView('bonus')}
              className="hover:text-[#C8E01E] transition-colors"
            >
              Bônus
            </button>
            <button
              type="button"
              onClick={() => handleChangeView('biblioteca')}
              className="hover:text-[#C8E01E] transition-colors"
            >
              Biblioteca
            </button>
            <button
              type="button"
              onClick={() => handleChangeView('dossie')}
              className="hover:text-[#C8E01E] transition-colors"
            >
              Meu dossiê
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
