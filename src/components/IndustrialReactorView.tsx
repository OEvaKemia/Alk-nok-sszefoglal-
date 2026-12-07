/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DetectiveAvatarId, Task } from '../types/game';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import { soundEffects } from '../utils/audio';
import {
  Flame,
  CheckCircle2,
  Gauge,
  Sparkles,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Factory,
  Zap,
} from 'lucide-react';

interface IndustrialReactorViewProps {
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

const REACTOR_UNITS = [
  {
    taskIndex: 0,
    x: 20,
    y: 38,
    name: '1. Égéskamra Reaktoregység',
    sub: 'Propán égésegyenlet mérleg',
    color: '#f97316',
    valveLabel: 'SZELEP-1',
  },
  {
    taskIndex: 1,
    x: 44,
    y: 65,
    name: '2. Reakcióvezérlő Reaktor',
    sub: 'Jellegzetes alkán reakcióegyenletek',
    color: '#eab308',
    valveLabel: 'SZELEP-2',
  },
  {
    taskIndex: 2,
    x: 72,
    y: 36,
    name: '3. Ipari Levegőadagoló Pult',
    sub: 'Bután égési sztöchiometria',
    color: '#ef4444',
    valveLabel: 'SZELEP-3',
  },
  {
    taskIndex: 3,
    x: 82,
    y: 70,
    name: '4. Klórszármazék Frakcionáló',
    sub: 'C₅H₁₁Cl izomerek szétválasztása',
    color: '#8b5cf6',
    valveLabel: 'SZELEP-4',
  },
];

export const IndustrialReactorView: React.FC<IndustrialReactorViewProps> = ({
  characterAvatar,
  tasks,
  taskCompleted,
  taskScores,
  currentTaskIndex,
  onSelectTask,
}) => {
  const [charPos, setCharPos] = useState<{ x: number; y: number }>({ x: 35, y: 72 });
  const charInfo = DETECTIVE_AVATARS[characterAvatar] || DETECTIVE_AVATARS.detective_trench;

  const handleUnitClick = (idx: number, unit: typeof REACTOR_UNITS[0]) => {
    soundEffects.playStep();
    setCharPos({ x: unit.x, y: Math.min(80, unit.y + 12) });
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
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
            <Factory className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase font-bold text-orange-400 tracking-wider">
              4. Küldetés · Ipari Reaktor & Krakkoló Csarnok
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-100">
              Petrolkémiai Reakció- és Szelepvezérlő Csarnok
            </h3>
          </div>
        </div>

        {/* Valve selector buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {tasks.map((task, idx) => {
            const isDone = !!taskCompleted[task.id];
            const isCurrent = currentTaskIndex === idx;
            const unit = REACTOR_UNITS[idx];

            return (
              <button
                key={task.id}
                type="button"
                onClick={() => handleUnitClick(idx, unit)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isDone
                    ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300'
                    : isCurrent
                    ? 'bg-orange-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>{idx + 1}. Reaktor</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Industrial Visual Canvas */}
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
        {/* Background SVG: Factory Furnace, Pipes, Steam */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 580"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="furnaceGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="60%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
            <pattern id="metalFloor" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="#18181b" />
              <line x1="0" y1="0" x2="40" y2="40" stroke="#27272a" strokeWidth="1" />
              <line x1="40" y1="0" x2="0" y2="40" stroke="#27272a" strokeWidth="1" />
            </pattern>
          </defs>

          {/* Wall & Floor */}
          <rect width="1000" height="400" fill="url(#furnaceGlow)" />
          <rect y="400" width="1000" height="180" fill="url(#metalFloor)" />

          {/* Yellow Hazard stripes */}
          <rect y="390" width="1000" height="10" fill="#eab308" opacity="0.6" />
          <line x1="0" y1="395" x2="1000" y2="395" stroke="#000" strokeWidth="4" strokeDasharray="16 16" />

          {/* Industrial Pipes */}
          <path d="M 0 120 L 1000 120" stroke="#3f3f46" strokeWidth="16" />
          <path d="M 0 120 L 1000 120" stroke="#71717a" strokeWidth="2" strokeDasharray="40 10" />

          <path d="M 200 120 L 200 240" stroke="#52525b" strokeWidth="12" />
          <path d="M 440 120 L 440 360" stroke="#52525b" strokeWidth="12" />
          <path d="M 720 120 L 720 220" stroke="#52525b" strokeWidth="12" />
          <path d="M 820 120 L 820 380" stroke="#52525b" strokeWidth="12" />

          {/* Thermal Cracking Tower Silhouette */}
          <g transform="translate(560, 60)" opacity="0.4">
            <rect x="0" y="0" width="80" height="280" rx="10" fill="#27272a" stroke="#71717a" strokeWidth="2" />
            <line x1="0" y1="70" x2="80" y2="70" stroke="#ea580c" strokeWidth="3" />
            <line x1="0" y1="140" x2="80" y2="140" stroke="#ea580c" strokeWidth="3" />
            <line x1="0" y1="210" x2="80" y2="210" stroke="#ea580c" strokeWidth="3" />
            <text x="40" y="110" fill="#fdba74" fontSize="10" textAnchor="middle" fontWeight="bold">600 °C</text>
            <text x="40" y="180" fill="#fdba74" fontSize="10" textAnchor="middle" fontWeight="bold">KRAKKOLÁS</text>
          </g>
        </svg>

        {/* 4 Interactive Reactor Stations with Valves */}
        {REACTOR_UNITS.map((unit, idx) => {
          const task = tasks[idx];
          if (!task) return null;
          const isDone = !!taskCompleted[task.id];
          const isCurrent = currentTaskIndex === idx;
          const score = taskScores[task.id] || 0;

          return (
            <div
              key={unit.name}
              style={{ left: `${unit.x}%`, top: `${unit.y}%` }}
              onClick={(e) => {
                e.stopPropagation();
                handleUnitClick(idx, unit);
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group flex flex-col items-center"
            >
              {/* Unit Tank / Valve assembly */}
              <div
                className={`relative w-16 h-20 rounded-xl border-2 flex flex-col items-center justify-between p-1.5 shadow-2xl transition-all group-hover:scale-105 ${
                  isDone
                    ? 'bg-emerald-950/90 border-emerald-500 text-emerald-300'
                    : isCurrent
                    ? 'bg-orange-950/90 border-orange-400 text-orange-200 ring-4 ring-orange-500/30'
                    : 'bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-orange-500'
                }`}
              >
                {/* Rotating Valve wheel on top */}
                <div
                  className="w-8 h-8 rounded-full border-2 border-orange-400 flex items-center justify-center bg-zinc-950 shadow-md group-hover:rotate-45 transition-transform"
                  style={{ borderColor: unit.color }}
                >
                  <Gauge className="w-4 h-4" style={{ color: unit.color }} />
                </div>

                {/* Valve Label */}
                <div className="font-mono text-[9px] font-black uppercase tracking-tighter text-center">
                  {unit.valveLabel}
                </div>

                {/* Status indicator */}
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <div className="flex items-center gap-1 text-[9px] font-bold text-orange-400">
                    <Flame className="w-3.5 h-3.5 animate-pulse" />
                    <span>AKTÍV</span>
                  </div>
                )}
              </div>

              {/* Station Label */}
              <div className="mt-2 text-center bg-slate-950/90 border border-slate-800 rounded-lg px-2.5 py-1 shadow-xl max-w-[150px]">
                <span className="text-[11px] font-bold text-slate-100 block leading-tight truncate">
                  {unit.name}
                </span>
                <span className="text-[10px] text-orange-400 block leading-tight truncate">
                  {isDone ? `Megoldva (+${score}p)` : unit.sub}
                </span>
              </div>
            </div>
          );
        })}

        {/* Character on the Factory Floor */}
        <div
          style={{ left: `${charPos.x}%`, top: `${charPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-full z-30 transition-all duration-300 ease-out pointer-events-none"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-xl bg-zinc-900 text-orange-300 border border-orange-500/40 text-[11px] font-semibold shadow-xl">
            <span>Kattints a reaktorszelepekre a feladat megnyitásához!</span>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-zinc-900 border-r border-b border-orange-500/40 transform rotate-45" />
          </div>

          <DetectiveCharacter avatarId={characterAvatar} size={52} showShadow={true} />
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
              {charInfo.name} · Üzemi Biztonsági Felügyelő
            </div>
            <p className="text-[11px] text-slate-400">
              Nyisd meg a 4 ipari reaktor és égéskamra szelepét a kísérleti adatok leolvasásához!
            </p>
          </div>
        </div>

        {/* Walking D-pad */}
        <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <div />
          <button
            type="button"
            onClick={() => walkStep(0, -10)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-orange-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <div />

          <button
            type="button"
            onClick={() => walkStep(-10, 0)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-orange-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => walkStep(0, 10)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-orange-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => walkStep(10, 0)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-orange-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
