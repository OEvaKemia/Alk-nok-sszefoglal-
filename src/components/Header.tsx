/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DetectiveAvatarId } from '../types/game';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import { soundEffects } from '../utils/audio';
import {
  Award,
  BookOpen,
  RotateCcw,
  ShieldCheck,
  Compass,
  FileText,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface HeaderProps {
  score: number;
  missionNumber: number;
  evidenceCount: number;
  nickname: string;
  characterAvatar: DetectiveAvatarId;
  viewMode: 'explore' | 'task' | 'lab' | 'maze';
  onToggleViewMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenDossier: () => void;
  onOpenReference: () => void;
  onResetGame: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  score,
  missionNumber,
  evidenceCount,
  nickname,
  characterAvatar,
  viewMode,
  onToggleViewMode,
  soundEnabled,
  onToggleSound,
  onOpenDossier,
  onOpenReference,
  onResetGame,
}) => {
  const charInfo = DETECTIVE_AVATARS[characterAvatar] || DETECTIVE_AVATARS.detective_trench;

  return (
    <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur sticky top-0 z-40 px-3 sm:px-6 py-2.5 sm:py-3 no-print shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
        {/* Zone 1: Character Avatar & Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center p-0.5 shadow-inner"
            title={`${charInfo.name} (${charInfo.title})`}
          >
            <DetectiveCharacter
              avatarId={characterAvatar}
              direction="down"
              size={30}
              showShadow={false}
            />
          </div>

          <div className="flex flex-col">
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-100 whitespace-nowrap flex items-center gap-1.5">
              <span>Alkán Detektív</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold border border-teal-500/30 hidden xs:inline-block">
                10. OSZTÁLY
              </span>
            </span>
            <span className="text-[10px] text-teal-400 font-medium truncate max-w-[120px] sm:max-w-none">
              {nickname} · {charInfo.name}
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation & HUD Metrics */}
        <div className="hidden lg:flex items-center gap-3 text-xs text-slate-400 whitespace-nowrap">
          <span className="text-slate-300 font-medium flex items-center gap-1">
            <span className="text-slate-500">Küldetés:</span>
            <strong className="text-teal-400 font-mono text-sm">{missionNumber}/5</strong>
          </span>

          <span aria-hidden="true" className="text-slate-700">·</span>

          <span className="text-slate-300 flex items-center gap-1">
            <span className="text-slate-500">Bizonyítékok:</span>
            <strong className="text-amber-400 font-mono text-sm">{evidenceCount}/5</strong>
          </span>

          <span aria-hidden="true" className="text-slate-700">·</span>

          <span className="font-mono font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/30 text-sm shadow-sm">
            {score} pont
          </span>
        </div>

        {/* Zone 3: Actions & HUD Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

          {/* Dossier */}
          <button
            type="button"
            onClick={onOpenDossier}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors whitespace-nowrap"
            title="Nyomozati akták és bizonyítékok"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Akták</span>
            <span className="sm:hidden font-mono font-bold">{evidenceCount}/5</span>
          </button>

          {/* Reference Book */}
          <button
            type="button"
            onClick={onOpenReference}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-300 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 rounded-lg transition-colors whitespace-nowrap"
            title="Kémiai kisokos"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Kisokos</span>
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            className={`p-1.5 rounded-lg border transition-colors ${
              soundEnabled
                ? 'text-teal-400 bg-slate-900 border-slate-700 hover:bg-slate-800'
                : 'text-slate-500 bg-slate-950 border-slate-800 hover:text-slate-300'
            }`}
            title={soundEnabled ? 'Hanghatások némítása' : 'Hanghatások bekapcsolása'}
            aria-label="Hanghatások váltása"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Restart Button */}
          <button
            type="button"
            onClick={onResetGame}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
            title="Új játék indítása"
            aria-label="Játék újraindítása"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile state strip */}
      <div className="lg:hidden flex items-center justify-between text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-800/60 font-mono">
        <span>Küldetés: <strong className="text-teal-400 font-bold">{missionNumber}/5</strong></span>
        <span>Bizonyíték: <strong className="text-amber-400 font-bold">{evidenceCount}/5</strong></span>
        <span className="font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          {score} pont
        </span>
      </div>
    </header>
  );
};
