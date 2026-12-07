/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DetectiveAvatarId, Task } from '../types/game';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import { soundEffects } from '../utils/audio';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Sparkles,
  FileSearch,
  FolderLock,
  Key,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Briefcase,
} from 'lucide-react';

interface ForensicArchiveViewProps {
  missionId: number;
  missionTitle: string;
  characterAvatar: DetectiveAvatarId;
  tasks: Task[];
  taskCompleted: Record<string, boolean>;
  taskScores: Record<string, number>;
  currentTaskIndex: number;
  onSelectTask: (taskIndex: number) => void;
  collectedFlasks: string[];
  onCollectFlask: (flaskId: string) => void;
}

const ARCHIVE_FILES = [
  {
    taskIndex: 0,
    x: 22,
    y: 35,
    name: '1. Ipari Petrolkémiai Dosszié',
    sub: 'Szintézisgáz és oktánszám akták',
    type: 'dossier',
    badge: 'Akták #1',
    color: '#eab308',
  },
  {
    taskIndex: 1,
    x: 48,
    y: 32,
    name: '2. Bányabiztonsági Jegyzőkönyv',
    sub: 'Metán robbanási határai & klímahatás',
    type: 'dossier',
    badge: 'Akták #2',
    color: '#f59e0b',
  },
  {
    taskIndex: 2,
    x: 26,
    y: 70,
    name: '3. Finomítói Frakcionáló Ív',
    sub: 'Kőolajlepárlási forráspont-sorrend',
    type: 'dossier',
    badge: 'Akták #3',
    color: '#10b981',
  },
  {
    taskIndex: 3,
    x: 76,
    y: 52,
    name: '4. TITKOS SZÉF: A VÉGSŐ DEDUKCIÓ',
    sub: 'Az ismeretlen minta azonosítása',
    type: 'vault',
    badge: 'FŐSZÉF',
    color: '#a855f7',
  },
];

export const ForensicArchiveView: React.FC<ForensicArchiveViewProps> = ({
  characterAvatar,
  tasks,
  taskCompleted,
  taskScores,
  currentTaskIndex,
  onSelectTask,
}) => {
  const [charPos, setCharPos] = useState<{ x: number; y: number }>({ x: 50, y: 65 });
  const charInfo = DETECTIVE_AVATARS[characterAvatar] || DETECTIVE_AVATARS.detective_trench;

  const handleFileClick = (idx: number, item: typeof ARCHIVE_FILES[0]) => {
    soundEffects.playStep();
    setCharPos({ x: item.x, y: Math.min(82, item.y + 12) });
    setTimeout(() => {
      soundEffects.playTerminalOpen();
      onSelectTask(idx);
    }, 280);
  };

  const walkStep = (dx: number, dy: number) => {
    soundEffects.playStep();
    setCharPos((prev) => ({
      x: Math.max(10, Math.min(90, prev.x + dx)),
      y: Math.max(30, Math.min(84, prev.y + dy)),
    }));
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
      {/* Header bar */}
      <div className="bg-slate-950/90 border-b border-slate-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <FileSearch className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase font-bold text-amber-400 tracking-wider">
              5. Küldetés · Bűnügyi & Kémiai Archívum
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-100">
              Központi Vizsgálati Iroda & Titkos Bűnjeltár Széf
            </h3>
          </div>
        </div>

        {/* Dossier quick buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {tasks.map((task, idx) => {
            const isDone = !!taskCompleted[task.id];
            const isCurrent = currentTaskIndex === idx;
            const file = ARCHIVE_FILES[idx];

            return (
              <button
                key={task.id}
                type="button"
                onClick={() => handleFileClick(idx, file)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isDone
                    ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300'
                    : isCurrent
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>{file.type === 'vault' ? '🔒 Végső Széf' : `${idx + 1}. Akta`}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Canvas: Detective Office & Vault */}
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[380px] sm:min-h-[460px] bg-slate-950 select-none overflow-hidden cursor-crosshair"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = ((e.clientX - rect.left) / rect.width) * 100;
          const clickY = ((e.clientY - rect.top) / rect.height) * 100;
          soundEffects.playStep();
          setCharPos({ x: Math.max(10, Math.min(90, clickX)), y: Math.max(30, Math.min(84, clickY)) });
        }}
      >
        {/* Background SVG: Corkboard with red strings, file cabinets, vault door */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 580"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="officeWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="corkboard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
            <linearGradient id="vaultSteel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>

          {/* Wall */}
          <rect width="1000" height="420" fill="url(#officeWall)" />
          {/* Wood floor */}
          <rect y="420" width="1000" height="160" fill="#1e1b18" />
          <line x1="0" y1="420" x2="1000" y2="420" stroke="#78350f" strokeWidth="3" />

          {/* Detective Corkboard on left */}
          <rect x="40" y="40" width="560" height="230" rx="8" fill="url(#corkboard)" stroke="#b45309" strokeWidth="5" />
          {/* Pinned notes on corkboard */}
          <rect x="60" y="60" width="110" height="70" fill="#fef08a" opacity="0.9" rx="2" />
          <text x="70" y="80" fill="#713f12" fontSize="9" fontWeight="bold">1. C₅H₁₂ KÉPLET</text>
          <text x="70" y="95" fill="#713f12" fontSize="8">M = 72,15 g/mol</text>

          <rect x="220" y="60" width="120" height="70" fill="#fed7aa" opacity="0.9" rx="2" />
          <text x="230" y="80" fill="#7c2d12" fontSize="9" fontWeight="bold">2. KVATERNER C</text>
          <text x="230" y="95" fill="#7c2d12" fontSize="8">4 metilcsoport kötve</text>

          <rect x="390" y="60" width="120" height="70" fill="#bfdbfe" opacity="0.9" rx="2" />
          <text x="400" y="80" fill="#1e3a8a" fontSize="9" fontWeight="bold">3. FORRÁSPONT</text>
          <text x="400" y="95" fill="#1e3a8a" fontSize="8">Fp: +9,5 °C (gáz)</text>

          {/* Red investigation string lines */}
          <line x1="170" y1="95" x2="220" y2="95" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="340" y1="95" x2="390" y2="95" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="510" y1="95" x2="720" y2="280" stroke="#ef4444" strokeWidth="2.5" />

          {/* Vault Door (Széf) on right side */}
          <g transform="translate(680, 140)">
            <rect x="0" y="0" width="160" height="230" rx="16" fill="url(#vaultSteel)" stroke="#94a3b8" strokeWidth="4" />
            <circle cx="80" cy="115" r="50" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4" />
            <circle cx="80" cy="115" r="20" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
            <rect x="76" y="80" width="8" height="70" fill="#f8fafc" />
            <rect x="45" y="111" width="70" height="8" fill="#f8fafc" />
            <text x="80" y="40" fill="#f1f5f9" fontSize="11" fontWeight="black" textAnchor="middle" letterSpacing="2">
              TITKOS SZÉF
            </text>
          </g>
        </svg>

        {/* 4 Interactive Elements */}
        {ARCHIVE_FILES.map((file, idx) => {
          const task = tasks[idx];
          if (!task) return null;
          const isDone = !!taskCompleted[task.id];
          const isCurrent = currentTaskIndex === idx;
          const score = taskScores[task.id] || 0;

          return (
            <div
              key={file.name}
              style={{ left: `${file.x}%`, top: `${file.y}%` }}
              onClick={(e) => {
                e.stopPropagation();
                handleFileClick(idx, file);
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group flex flex-col items-center"
            >
              {file.type === 'vault' ? (
                /* Master Vault Interactive Icon */
                <div
                  className={`relative w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center shadow-2xl transition-all group-hover:scale-110 ${
                    isDone
                      ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                      : isCurrent
                      ? 'bg-purple-900 border-amber-400 text-amber-300 ring-4 ring-amber-400/40 animate-pulse'
                      : 'bg-slate-900 border-purple-500/50 text-purple-300 hover:border-amber-400'
                  }`}
                >
                  <Lock className="w-8 h-8 text-amber-400" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-200 mt-1">
                    SZÉFNYITÁS
                  </span>
                </div>
              ) : (
                /* Dossier Folder Icon */
                <div
                  className={`relative w-14 h-16 rounded-xl border-2 flex flex-col items-center justify-between p-1.5 shadow-2xl transition-all group-hover:scale-105 ${
                    isDone
                      ? 'bg-emerald-950/90 border-emerald-500 text-emerald-300'
                      : isCurrent
                      ? 'bg-amber-950/90 border-amber-400 text-amber-200 ring-4 ring-amber-400/30'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400'
                  }`}
                >
                  <FolderLock className="w-5 h-5 text-amber-400" />
                  <span className="text-[9px] font-mono font-black">{file.badge}</span>
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  )}
                </div>
              )}

              {/* Station Label */}
              <div className="mt-2 text-center bg-slate-950/90 border border-slate-800 rounded-lg px-2.5 py-1 shadow-xl max-w-[160px]">
                <span className="text-[11px] font-bold text-slate-100 block leading-tight truncate">
                  {file.name}
                </span>
                <span className="text-[10px] text-amber-400 block leading-tight truncate">
                  {isDone ? `Lezárva (+${score}p)` : file.sub}
                </span>
              </div>
            </div>
          );
        })}

        {/* Character Marker */}
        <div
          style={{ left: `${charPos.x}%`, top: `${charPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-full z-30 transition-all duration-300 ease-out pointer-events-none"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-xl bg-slate-900 text-amber-300 border border-amber-500/40 text-[11px] font-semibold shadow-xl">
            <span>Nyisd meg a dossziékat és a széfet a végső dedukcióhoz!</span>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-r border-b border-amber-500/40 transform rotate-45" />
          </div>

          <DetectiveCharacter avatarId={characterAvatar} size={54} showShadow={true} />
        </div>
      </div>

      {/* Bottom Bar: Walking Controls */}
      <div className="bg-slate-950 border-t border-slate-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-base">
            {charInfo.icon}
          </div>
          <div>
            <div className="text-xs font-bold text-slate-200">
              {charInfo.name} · Főnyomozói Zárójelentés
            </div>
            <p className="text-[11px] text-slate-400">
              Vizsgáld át a bűnügyi dossziékat, majd nyisd ki a Titkos Széfet az ismeretlen minta azonosításához!
            </p>
          </div>
        </div>

        {/* Walking D-pad */}
        <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <div />
          <button
            type="button"
            onClick={() => walkStep(0, -10)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <div />

          <button
            type="button"
            onClick={() => walkStep(-10, 0)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => walkStep(0, 10)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => walkStep(10, 0)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
