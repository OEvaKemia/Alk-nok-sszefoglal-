/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Task, DetectiveAvatarId } from '../types/game';
import { MatchingTask } from './tasks/MatchingTask';
import { ReorderTask } from './tasks/ReorderTask';
import { ChoiceTask } from './tasks/ChoiceTask';
import { EquationBalancer } from './EquationBalancer';
import { BoilingPointVisualizer } from './BoilingPointVisualizer';
import { FinalDeductionTask } from './tasks/FinalDeductionTask';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import {
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Award,
  Lightbulb,
  FlaskConical,
  RotateCcw,
} from 'lucide-react';

interface TaskContainerProps {
  task: Task;
  allTasks?: Task[];
  currentTaskIndex: number;
  characterAvatar?: DetectiveAvatarId;
  attempts: number;
  score: number;
  isCompleted: boolean;
  taskCompletedMap?: Record<string, boolean>;
  taskScoresMap?: Record<string, number>;
  onResolveTask: (finalScore: number, attemptsCount: number, answerPayload: any) => void;
  onNextTask: () => void;
  onPrevTask?: () => void;
  onSelectTaskIndex?: (index: number) => void;
  onBackToLab?: () => void;
}

export const TaskContainer: React.FC<TaskContainerProps> = ({
  task,
  allTasks = [],
  currentTaskIndex,
  characterAvatar = 'detective_trench',
  attempts,
  score,
  isCompleted,
  taskCompletedMap = {},
  taskScoresMap = {},
  onResolveTask,
  onNextTask,
  onPrevTask,
  onSelectTaskIndex,
  onBackToLab,
}) => {
  // Local task attempt tracker
  const [localAttempts, setLocalAttempts] = useState(attempts);
  const [taskState, setTaskState] = useState<'idle' | 'failed_try1' | 'success' | 'failed_try2'>(
    isCompleted ? (score > 0 ? 'success' : 'failed_try2') : 'idle'
  );
  const [earnedPoints, setEarnedPoints] = useState(score);

  const characterInfo = DETECTIVE_AVATARS[characterAvatar] || DETECTIVE_AVATARS.detective_trench;

  useEffect(() => {
    setLocalAttempts(attempts);
    setTaskState(isCompleted ? (score > 0 ? 'success' : 'failed_try2') : 'idle');
    setEarnedPoints(score);
  }, [task.id, attempts, score, isCompleted]);

  const handleVerify = (isCorrect: boolean, answerPayload: any) => {
    if (isCompleted) return;

    if (isCorrect) {
      // Correct!
      const finalScore = localAttempts === 0 ? 10 : 5;
      const totalAttempts = localAttempts + 1;
      setEarnedPoints(finalScore);
      setLocalAttempts(totalAttempts);
      setTaskState('success');
      onResolveTask(finalScore, totalAttempts, answerPayload);
    } else {
      // Incorrect
      const currentAttempt = localAttempts + 1;
      setLocalAttempts(currentAttempt);

      if (currentAttempt === 1) {
        // First mistake: give targeted hint & allow retry
        setTaskState('failed_try1');
      } else {
        // Second mistake: 0 points, reveal full solution and allow progress
        setEarnedPoints(0);
        setTaskState('failed_try2');
        onResolveTask(0, currentAttempt, answerPayload);
      }
    }
  };

  const handleRetryAfterFirstAttempt = () => {
    setTaskState('idle');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-7 shadow-xl flex flex-col">
      {/* ====================================================
          TOP NAVIGATION BAR: Kizárólag a Visszatérés a laborasztalra gomb
         ==================================================== */}
      <div className="flex items-center justify-between gap-2.5 pb-3 mb-4 border-b border-slate-800">
        {onBackToLab && (
          <button
            type="button"
            onClick={onBackToLab}
            className="px-3.5 py-1.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 text-teal-300 hover:text-teal-200 font-bold text-xs flex items-center gap-2 transition-all border border-teal-500/40 shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>
              {task.missionId === 1 && 'Vissza a Laborasztalhoz'}
              {task.missionId === 2 && 'Vissza a Labirintusba'}
              {task.missionId === 3 && 'Vissza a Térképhez'}
              {task.missionId === 4 && 'Vissza a Reaktorcsarnokba'}
              {task.missionId === 5 && 'Vissza az Archívumhoz'}
            </span>
          </button>
        )}
      </div>

      {/* Task Header with Character Sprite & Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          {/* Character partner mini sprite */}
          <div className="relative shrink-0">
            <DetectiveCharacter avatarId={characterAvatar} size={44} showShadow={false} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20 font-bold">
                {task.taskNumber}. / 4 Feladat üvege
              </span>
              <span className="text-xs text-slate-400">
                Kísérő: <strong className="text-slate-200">{characterInfo.name}</strong>
              </span>
            </div>
            <h3 className="font-bold text-slate-100 text-base sm:text-lg">{task.title}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Próbálkozás:</span>
          <span className="font-mono font-bold text-slate-200">
            {localAttempts} / 2
          </span>
          {isCompleted && (
            <span
              className={`font-mono font-bold px-2.5 py-1 rounded ${
                earnedPoints > 0
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}
            >
              +{earnedPoints} pont
            </span>
          )}
        </div>
      </div>

      {/* Case scenario note */}
      <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3.5 mb-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
        <HelpCircle className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-teal-300 font-semibold block mb-0.5">Nyomozati jegyzet:</strong>
          {task.caseNote}
        </div>
      </div>

      {/* Task Prompt */}
      <p className="text-slate-200 font-medium text-sm sm:text-base mb-2">{task.prompt}</p>

      {/* Specific Interactive Sub-Component */}
      {task.type === 'matching' && task.data.pairs && (
        <MatchingTask
          pairs={task.data.pairs}
          onVerify={handleVerify}
          disabled={taskState === 'success' || taskState === 'failed_try2'}
        />
      )}

      {task.type === 'reorder' && task.data.reorderItems && (
        <ReorderTask
          items={task.data.reorderItems}
          instruction={task.data.orderInstruction}
          onVerify={handleVerify}
          disabled={taskState === 'success' || taskState === 'failed_try2'}
        />
      )}

      {(task.type === 'fill_blank' ||
        task.type === 'fix_error' ||
        task.type === 'reasoning' ||
        task.type === 'visual_identify') &&
        task.data.options && (
          <ChoiceTask
            question={task.data.question}
            options={task.data.options}
            visualType={task.data.visualType}
            onVerify={handleVerify}
            disabled={taskState === 'success' || taskState === 'failed_try2'}
          />
        )}

      {task.type === 'equation_balance' && task.data.equation && (
        <EquationBalancer
          onVerify={handleVerify}
          disabled={taskState === 'success' || taskState === 'failed_try2'}
        />
      )}

      {task.type === 'final_deduction' &&
        task.data.clues &&
        task.data.candidateMolecules && (
          <FinalDeductionTask
            clues={task.data.clues}
            candidates={task.data.candidateMolecules}
            onVerify={handleVerify}
            disabled={taskState === 'success' || taskState === 'failed_try2'}
          />
        )}

      {/* Pedagogical Interactive Deep-Dive for Mission 3 */}
      {task.id === 'm3_t2' && <BoilingPointVisualizer />}

      {/* Feedback Panels */}

      {/* State 1: Failed 1st Attempt -> Supportive Hint and Retry */}
      {taskState === 'failed_try1' && (
        <div className="mt-5 p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 text-slate-200 animate-in fade-in">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-amber-300 text-sm">
                Nem egészen! De ne csüggedj, még van egy próbálkozásod (5 pontért)!
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                <strong className="text-amber-200">Detektív tipp:</strong> {task.hintFirstTry}
              </p>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleRetryAfterFirstAttempt}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Újrapróbálkozás</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* State 2: Success (10 or 5 points) */}
      {taskState === 'success' && (
        <div className="mt-5 p-4 sm:p-5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-slate-200 animate-in fade-in">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-emerald-300 text-base flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>{earnedPoints === 10 ? 'Pazar munka! Elsőre hibátlan megoldás!' : 'Ügyes korrekció! A válasz most már pontos!'}</span>
                </h4>
                <span className="font-mono text-xs font-bold text-emerald-300 px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-500/30">
                  +{earnedPoints} Pont
                </span>
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <strong className="text-teal-300 block mb-1">Szakmai magyarázat:</strong>
                {task.explanation}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                {onPrevTask && currentTaskIndex > 0 ? (
                  <button
                    type="button"
                    onClick={onPrevTask}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Előző feladathoz</span>
                  </button>
                ) : <div />}

                <button
                  type="button"
                  onClick={onNextTask}
                  className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-lg shadow-md transition-colors flex items-center gap-2"
                >
                  <span>Tovább a következő feladatra</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* State 3: Failed 2nd Attempt -> 0 points, reveal full solution and allow progress */}
      {taskState === 'failed_try2' && (
        <div className="mt-5 p-4 sm:p-5 rounded-xl bg-slate-950 border border-rose-500/40 text-slate-200 animate-in fade-in">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-rose-300 text-base">
                  Két sikertelen próbálkozás. Tanuljunk a megoldásból!
                </h4>
                <span className="font-mono text-xs font-bold text-rose-300 px-2.5 py-1 rounded bg-rose-500/20 border border-rose-500/30">
                  +0 Pont
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                A tudományban a tévedésekből tanulunk a legtöbbet. Olvasd el figyelmesen a pontos magyarázatot:
              </p>
              <div className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed bg-slate-900/90 p-3.5 rounded-lg border border-slate-800">
                <strong className="text-teal-300 block mb-1">Helyes szakmai magyarázat:</strong>
                {task.explanation}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                {onPrevTask && currentTaskIndex > 0 ? (
                  <button
                    type="button"
                    onClick={onPrevTask}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Előző feladathoz</span>
                  </button>
                ) : <div />}

                <button
                  type="button"
                  onClick={onNextTask}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-sm rounded-lg transition-colors flex items-center gap-2"
                >
                  <span>Megértettem, tovább a következő feladatra</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
