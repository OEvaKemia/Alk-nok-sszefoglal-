/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserGameState, FinalEvaluation, DetectiveAvatarId } from './types/game';
import { MISSIONS_DATA } from './data/missionsData';
import {
  loadSavedGameState,
  saveGameState,
  clearSavedGameState,
  createInitialGameState,
} from './utils/storage';
import {
  calculateCompletedTasksCount,
  calculateTotalScore,
  evaluateGameResults,
  TOTAL_TASKS_COUNT,
} from './utils/scoring';
import { soundEffects } from './utils/audio';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { MissionIntro } from './components/MissionIntro';
import { TaskContainer } from './components/TaskContainer';
import { FinalResults } from './components/FinalResults';
import { EvidenceDossierModal } from './components/EvidenceDossierModal';
import { ChemistryReferenceModal } from './components/ChemistryReferenceModal';
import { LabEnvironmentScenery } from './components/LabEnvironmentScenery';
import { InteractiveLabView } from './components/InteractiveLabView';
import { LabMazeGame } from './components/LabMazeGame';
import { ResearchCampusMapView } from './components/ResearchCampusMapView';
import { IndustrialReactorView } from './components/IndustrialReactorView';
import { ForensicArchiveView } from './components/ForensicArchiveView';
import {
  ShieldCheck,
  Sparkles,
  X,
  RotateCcw,
  Compass,
  FileText,
  ArrowLeft,
  FlaskConical,
  MapPin,
  Factory,
  FolderLock,
} from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState<UserGameState | null>(null);
  const [showingMissionIntro, setShowingMissionIntro] = useState<boolean>(true);
  const [isDossierOpen, setIsDossierOpen] = useState<boolean>(false);
  const [isReferenceOpen, setIsReferenceOpen] = useState<boolean>(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState<boolean>(false);
  const [unlockedEvidenceToast, setUnlockedEvidenceToast] = useState<string | null>(null);

  // Load game state on mount
  useEffect(() => {
    const saved = loadSavedGameState();
    if (saved) {
      setGameState(saved);
      soundEffects.setEnabled(saved.soundEnabled ?? true);
      // If continuing an active game, check if we are on task 0 of a mission
      if (saved.currentTaskIndex === 0 && !saved.isGameFinished) {
        setShowingMissionIntro(true);
      } else {
        setShowingMissionIntro(false);
      }
    }
  }, []);

  // Save game state whenever it updates
  useEffect(() => {
    if (gameState) {
      saveGameState(gameState);
    }
  }, [gameState]);

  // Current active mission and task
  const currentMission = gameState
    ? MISSIONS_DATA.find((m) => m.id === gameState.currentMissionId) || MISSIONS_DATA[0]
    : MISSIONS_DATA[0];

  const currentTask = currentMission.tasks[gameState?.currentTaskIndex || 0] || currentMission.tasks[0];

  const totalScore = gameState ? calculateTotalScore(gameState.taskScores) : 0;
  const completedTasksCount = gameState ? calculateCompletedTasksCount(gameState.taskCompleted) : 0;

  // Handlers
  const handleStartNewGame = (nickname: string, avatarId: DetectiveAvatarId) => {
    const newState = createInitialGameState(nickname, avatarId);
    setGameState(newState);
    soundEffects.setEnabled(true);
    setShowingMissionIntro(true);
  };

  const handleResumeGame = () => {
    if (gameState) {
      setShowingMissionIntro(gameState.currentTaskIndex === 0);
    }
  };

  const handleToggleSound = () => {
    if (!gameState) return;
    const nextSound = !gameState.soundEnabled;
    soundEffects.setEnabled(nextSound);
    setGameState({ ...gameState, soundEnabled: nextSound });
  };

  const handleToggleViewMode = () => {
    if (!gameState) return;
    const nextMode = gameState.viewMode === 'task' ? 'explore' : 'task';
    setGameState({ ...gameState, viewMode: nextMode });
  };

  const handleResetGamePrompt = () => {
    setIsResetConfirmOpen(true);
  };

  const handleConfirmResetGame = () => {
    clearSavedGameState();
    setGameState(null);
    setShowingMissionIntro(true);
    setIsResetConfirmOpen(false);
  };

  const handleSelectTask = (taskIndex: number) => {
    if (!gameState) return;
    setGameState({
      ...gameState,
      currentTaskIndex: taskIndex,
      viewMode: 'task', // open task view
    });
  };

  const handlePrevTask = () => {
    if (!gameState) return;
    if (gameState.currentTaskIndex > 0) {
      setGameState({
        ...gameState,
        currentTaskIndex: gameState.currentTaskIndex - 1,
        viewMode: 'task',
      });
    } else if (gameState.currentMissionId > 1) {
      // Step back to the last task of previous mission
      const prevMissionId = gameState.currentMissionId - 1;
      const prevMission = MISSIONS_DATA.find((m) => m.id === prevMissionId);
      const lastTaskIdx = prevMission ? prevMission.tasks.length - 1 : 0;
      setGameState({
        ...gameState,
        currentMissionId: prevMissionId,
        currentTaskIndex: lastTaskIdx,
        viewMode: 'task',
      });
    }
  };

  const handleCollectFlask = (flaskKey: string) => {
    if (!gameState) return;
    if (gameState.collectedFlasks.includes(flaskKey)) return;

    // Bonus +5 points for collectible lab flask
    const updatedFlasks = [...gameState.collectedFlasks, flaskKey];
    const updatedScores = { ...gameState.taskScores, [flaskKey]: 5 };

    setGameState({
      ...gameState,
      collectedFlasks: updatedFlasks,
      taskScores: updatedScores,
    });
  };

  const handleResolveTask = (
    finalScore: number,
    attemptsCount: number,
    answerPayload: any
  ) => {
    if (!gameState) return;

    if (finalScore > 0) {
      soundEffects.playSuccess();
    } else {
      soundEffects.playError();
    }

    const taskId = currentTask.id;
    const updatedScores = { ...gameState.taskScores, [taskId]: finalScore };
    const updatedAttempts = { ...gameState.taskAttempts, [taskId]: attemptsCount };
    const updatedCompleted = { ...gameState.taskCompleted, [taskId]: true };
    const updatedAnswers = { ...gameState.taskUserAnswers, [taskId]: answerPayload };

    // Check if all 4 tasks of the current mission are now finished
    const currentMissionTaskIds = currentMission.tasks.map((t) => t.id);
    const allMissionTasksFinished = currentMissionTaskIds.every(
      (id) => id === taskId || updatedCompleted[id]
    );

    const updatedEvidence = [...gameState.unlockedEvidence];
    if (allMissionTasksFinished && !updatedEvidence.includes(currentMission.id)) {
      updatedEvidence.push(currentMission.id);
      soundEffects.playClueUnlock();
      // Show evidence toast
      setUnlockedEvidenceToast(currentMission.evidenceName);
      setTimeout(() => {
        setUnlockedEvidenceToast(null);
      }, 6000);
    }

    setGameState({
      ...gameState,
      taskScores: updatedScores,
      taskAttempts: updatedAttempts,
      taskCompleted: updatedCompleted,
      taskUserAnswers: updatedAnswers,
      unlockedEvidence: updatedEvidence,
    });
  };

  const handleNextTask = () => {
    if (!gameState) return;

    const nextTaskIdx = gameState.currentTaskIndex + 1;

    if (nextTaskIdx < currentMission.tasks.length) {
      // Advance to next task inside same mission and return to station
      setGameState({
        ...gameState,
        currentTaskIndex: nextTaskIdx,
        viewMode: 'explore', // return to that mission's unique station!
      });
    } else {
      // Completed all tasks in current mission!
      if (gameState.currentMissionId < 5) {
        // Advance to next mission
        const nextMissionId = gameState.currentMissionId + 1;
        setGameState({
          ...gameState,
          currentMissionId: nextMissionId,
          currentTaskIndex: 0,
          viewMode: 'explore',
        });
        setShowingMissionIntro(true);
      } else {
        // Completed all 5 missions! Game is finished!
        soundEffects.playClueUnlock();
        setGameState({
          ...gameState,
          isGameFinished: true,
          finishedAt: new Date().toISOString(),
        });
      }
    }
  };

  // If no game is started or user is at welcome screen
  if (!gameState) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
        <WelcomeScreen
          savedState={null}
          onStartNewGame={handleStartNewGame}
          onResumeGame={handleResumeGame}
        />
        <footer className="text-center py-4 text-xs text-slate-600 border-t border-slate-900">
          Alkán Detektív – A szénhidrogének rejtélye · 10. osztályos szerves kémia
        </footer>
      </div>
    );
  }

  // If game is completed -> Final Results screen
  if (gameState.isGameFinished) {
    const evaluation: FinalEvaluation = evaluateGameResults(gameState);
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <FinalResults
          evaluation={evaluation}
          characterAvatar={gameState.characterAvatar}
          onRestart={handleConfirmResetGame}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Top Header */}
      <Header
        score={totalScore}
        missionNumber={gameState.currentMissionId}
        evidenceCount={gameState.unlockedEvidence.length}
        nickname={gameState.nickname}
        characterAvatar={gameState.characterAvatar || 'detective_trench'}
        viewMode={gameState.viewMode || 'maze'}
        onToggleViewMode={handleToggleViewMode}
        soundEnabled={gameState.soundEnabled ?? true}
        onToggleSound={handleToggleSound}
        onOpenDossier={() => setIsDossierOpen(true)}
        onOpenReference={() => setIsReferenceOpen(true)}
        onResetGame={handleResetGamePrompt}
      />

      {/* Progress Bar */}
      <ProgressBar
        completedTasksCount={completedTasksCount}
        totalTasksCount={TOTAL_TASKS_COUNT}
        currentMissionId={gameState.currentMissionId}
        taskScores={gameState.taskScores}
      />

      {/* Main Game Stage */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        {/* Unlocked Evidence Notification Toast */}
        {unlockedEvidenceToast && (
          <div className="mb-5 p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-teal-500/20 to-amber-500/20 border border-amber-500/50 text-slate-100 shadow-2xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-lg">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase font-extrabold text-amber-300 block tracking-wide">
                  Új Bűnügyi & Kémiai Bizonyíték Feloldva!
                </span>
                <span className="font-bold text-sm text-slate-100">{unlockedEvidenceToast}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsDossierOpen(true)}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black rounded-lg transition-colors shrink-0 shadow"
            >
              Akták megtekintése
            </button>
          </div>
        )}

        {/* Themed Video-Game Laboratory Environment Header */}
        <LabEnvironmentScenery missionId={gameState.currentMissionId} className="mb-4" />

        {/* Mission Briefing or Active Game Mode */}
        {showingMissionIntro ? (
          <MissionIntro
            mission={currentMission}
            onStartMission={() => setShowingMissionIntro(false)}
          />
        ) : (
          <div>
            {/* Mission Station World Banner & Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3 p-3 bg-slate-900 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                  {gameState.currentMissionId === 1 && <FlaskConical className="w-4 h-4" />}
                  {gameState.currentMissionId === 2 && <Compass className="w-4 h-4" />}
                  {gameState.currentMissionId === 3 && <MapPin className="w-4 h-4" />}
                  {gameState.currentMissionId === 4 && <Factory className="w-4 h-4" />}
                  {gameState.currentMissionId === 5 && <FolderLock className="w-4 h-4" />}
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase font-bold text-teal-400">
                    {gameState.currentMissionId}. Állomás:{' '}
                    {gameState.currentMissionId === 1 && 'Kémiai Kutatólaboratórium'}
                    {gameState.currentMissionId === 2 && 'Izomer Folyosó-Labirintus'}
                    {gameState.currentMissionId === 3 && 'Intézeti Fázistérkép'}
                    {gameState.currentMissionId === 4 && 'Ipari Reaktor & Krakkoló Üzem'}
                    {gameState.currentMissionId === 5 && 'Kémiai Bűnügyi Archívum & Titkos Széf'}
                  </div>
                  <div className="text-xs text-slate-300">
                    {gameState.viewMode === 'task'
                      ? `Aktuális feladat nyitva: ${currentTask.taskNumber}. / 4 Feladat`
                      : gameState.currentMissionId === 1
                      ? 'Kattints az üvegek dugójára a feladatok kinyitásához!'
                      : gameState.currentMissionId === 2
                      ? 'Irányítsd a figurát a folyosókon a terminálok eléréséhez!'
                      : gameState.currentMissionId === 3
                      ? 'Kattints a kutatóállomások térképtűire a vizsgálatokhoz!'
                      : gameState.currentMissionId === 4
                      ? 'Nyisd meg a reaktorszelepeket a kísérleti adatokhoz!'
                      : 'Vizsgáld át a dossziékat, majd nyisd ki a Végső Dedukció Széfjét!'}
                  </div>
                </div>
              </div>

              {/* Action Buttons: Return to station world or jump to task */}
              <div className="flex items-center gap-2">
                {gameState.viewMode === 'task' ? (
                  <button
                    type="button"
                    onClick={() => setGameState({ ...gameState, viewMode: 'explore' })}
                    className="text-xs text-teal-300 hover:text-teal-200 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/40 transition-colors font-bold shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>
                      {gameState.currentMissionId === 1 && 'Vissza a Laborasztalhoz'}
                      {gameState.currentMissionId === 2 && 'Vissza a Labirintusba'}
                      {gameState.currentMissionId === 3 && 'Vissza a Térképhez'}
                      {gameState.currentMissionId === 4 && 'Vissza a Reaktorcsarnokba'}
                      {gameState.currentMissionId === 5 && 'Vissza az Archívumhoz'}
                    </span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-amber-500/30 text-amber-300 text-xs font-semibold shadow-inner">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
                    <span>
                      {gameState.currentMissionId === 1
                        ? 'Kattints a laborasztalon álló üveg dugójára a feladat megnyitásához!'
                        : gameState.currentMissionId === 2
                        ? 'Juss el a biztonsági ajtókhoz a feladatokért!'
                        : gameState.currentMissionId === 3
                        ? 'Kattints az állomásokra a térképen!'
                        : gameState.currentMissionId === 4
                        ? 'Kattints a reaktorszelepekre a feladatokért!'
                        : 'Kattints a nyomozati dossziékra!'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* =========================================================
                THE 5 DISTINCT, DEDICATED MISSION WORLDS (NO CONFUSION!)
               ========================================================= */}

            {gameState.viewMode !== 'task' && (
              <>
                {/* 1. KÜLDETÉS VILÁGA: KÉMIAI KUTATÓLABORATÓRIUM (Polcok & Vegyszeres üvegek dugóval) */}
                {gameState.currentMissionId === 1 && (
                  <InteractiveLabView
                    missionId={1}
                    missionTitle={currentMission.title}
                    characterAvatar={gameState.characterAvatar || 'detective_trench'}
                    tasks={currentMission.tasks}
                    taskCompleted={gameState.taskCompleted}
                    taskScores={gameState.taskScores}
                    currentTaskIndex={gameState.currentTaskIndex}
                    onSelectTask={handleSelectTask}
                    collectedFlasks={gameState.collectedFlasks || []}
                    onCollectFlask={handleCollectFlask}
                  />
                )}

                {/* 2. KÜLDETÉS VILÁGA: IZOMER FOLYOSÓ-LABIRINTUS (Retro labirintus játék) */}
                {gameState.currentMissionId === 2 && (
                  <LabMazeGame
                    missionId={2}
                    characterAvatar={gameState.characterAvatar || 'detective_trench'}
                    taskCompleted={gameState.taskCompleted}
                    missionTasks={currentMission.tasks}
                    currentTaskIndex={gameState.currentTaskIndex}
                    onSelectTask={handleSelectTask}
                    collectedFlasks={gameState.collectedFlasks || []}
                    onCollectFlask={handleCollectFlask}
                  />
                )}

                {/* 3. KÜLDETÉS VILÁGA: KÉMIAI KUTATÓ-CAMPUS TÉRKÉP (Interaktív intézeti térkép) */}
                {gameState.currentMissionId === 3 && (
                  <ResearchCampusMapView
                    missionId={3}
                    missionTitle={currentMission.title}
                    characterAvatar={gameState.characterAvatar || 'detective_trench'}
                    tasks={currentMission.tasks}
                    taskCompleted={gameState.taskCompleted}
                    taskScores={gameState.taskScores}
                    currentTaskIndex={gameState.currentTaskIndex}
                    onSelectTask={handleSelectTask}
                    collectedFlasks={gameState.collectedFlasks || []}
                    onCollectFlask={handleCollectFlask}
                  />
                )}

                {/* 4. KÜLDETÉS VILÁGA: IPARI REAKTOR & KRAKKOLÓ CSARNOK (Reaktortartályok & Szelepek) */}
                {gameState.currentMissionId === 4 && (
                  <IndustrialReactorView
                    missionId={4}
                    missionTitle={currentMission.title}
                    characterAvatar={gameState.characterAvatar || 'detective_trench'}
                    tasks={currentMission.tasks}
                    taskCompleted={gameState.taskCompleted}
                    taskScores={gameState.taskScores}
                    currentTaskIndex={gameState.currentTaskIndex}
                    onSelectTask={handleSelectTask}
                    collectedFlasks={gameState.collectedFlasks || []}
                    onCollectFlask={handleCollectFlask}
                  />
                )}

                {/* 5. KÜLDETÉS VILÁGA: KRIMINALISZTIKAI ARCHÍVUM & TITKOS SZÉF (Dossziék & Végső Dedukció) */}
                {gameState.currentMissionId === 5 && (
                  <ForensicArchiveView
                    missionId={5}
                    missionTitle={currentMission.title}
                    characterAvatar={gameState.characterAvatar || 'detective_trench'}
                    tasks={currentMission.tasks}
                    taskCompleted={gameState.taskCompleted}
                    taskScores={gameState.taskScores}
                    currentTaskIndex={gameState.currentTaskIndex}
                    onSelectTask={handleSelectTask}
                    collectedFlasks={gameState.collectedFlasks || []}
                    onCollectFlask={handleCollectFlask}
                  />
                )}
              </>
            )}

            {/* =========================================================
                ACTIVE TASK CONTAINER (Shown when a task is opened)
               ========================================================= */}
            {gameState.viewMode === 'task' && (
              <TaskContainer
                task={currentTask}
                allTasks={currentMission.tasks}
                currentTaskIndex={gameState.currentTaskIndex}
                characterAvatar={gameState.characterAvatar || 'detective_trench'}
                attempts={gameState.taskAttempts[currentTask.id] || 0}
                score={gameState.taskScores[currentTask.id] || 0}
                isCompleted={!!gameState.taskCompleted[currentTask.id]}
                taskCompletedMap={gameState.taskCompleted}
                taskScoresMap={gameState.taskScores}
                onResolveTask={handleResolveTask}
                onNextTask={handleNextTask}
                onPrevTask={handlePrevTask}
                onSelectTaskIndex={handleSelectTask}
                onBackToLab={() => setGameState({ ...gameState, viewMode: 'explore' })}
              />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-slate-600 border-t border-slate-900 no-print">
        Alkán Detektív · 10. osztályos szerves kémia oktatójáték · Készítette a Kutatólaboratórium
      </footer>

      {/* Evidence Dossier Modal */}
      <EvidenceDossierModal
        isOpen={isDossierOpen}
        onClose={() => setIsDossierOpen(false)}
        unlockedMissions={gameState.unlockedEvidence}
      />

      {/* Chemistry Reference Modal */}
      <ChemistryReferenceModal
        isOpen={isReferenceOpen}
        onClose={() => setIsReferenceOpen(false)}
      />

      {/* Reset Game Confirmation Modal */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-3">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-center text-slate-100 mb-1">
              Biztosan újraindítod a játékot?
            </h4>
            <p className="text-xs text-slate-400 text-center mb-5">
              Ez törli az eddigi pontszámodat ({totalScore} pont), a feloldott bizonyítékokat és a labirintus előrehaladásodat.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(false)}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl transition-colors"
              >
                Mégse
              </button>
              <button
                type="button"
                onClick={handleConfirmResetGame}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Igen, új játék
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
