/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DetectiveAvatarId, Task } from '../types/game';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import { soundEffects } from '../utils/audio';
import {
  MapPin,
  CheckCircle2,
  Navigation,
  Sparkles,
  Thermometer,
  Layers,
  Flame,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Compass,
} from 'lucide-react';

interface ResearchCampusMapViewProps {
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

// 4 Research Stations on the Campus Map (coordinates in percentage)
const MAP_STATIONS = [
  {
    taskIndex: 0,
    x: 24,
    y: 35,
    name: 'Apoláris Extrakciós Állomás',
    subtitle: 'Oldékonyság és sűrűség-fázisok',
    badge: 'Fázis I.',
    color: '#06b6d4',
  },
  {
    taskIndex: 1,
    x: 52,
    y: 28,
    name: 'Frakcionáló Forráspont-Kút',
    subtitle: 'Pentán izomerek forráspont-sorrendje',
    badge: 'Fázis II.',
    color: '#f59e0b',
  },
  {
    taskIndex: 2,
    x: 78,
    y: 42,
    name: 'Kriogén Rácskutató Központ',
    subtitle: 'Neopentán kristályrács és olvadáspont',
    badge: 'Fázis III.',
    color: '#38bdf8',
  },
  {
    taskIndex: 3,
    x: 48,
    y: 72,
    name: 'Szobahőmérsékleti Gázmérő Dóm',
    subtitle: '20 °C-os halmazállapot-teszt',
    badge: 'Fázis IV.',
    color: '#10b981',
  },
];

export const ResearchCampusMapView: React.FC<ResearchCampusMapViewProps> = ({
  characterAvatar,
  tasks,
  taskCompleted,
  taskScores,
  currentTaskIndex,
  onSelectTask,
}) => {
  const [charPos, setCharPos] = useState<{ x: number; y: number }>({ x: 38, y: 55 });
  const [selectedStationIdx, setSelectedStationIdx] = useState<number | null>(null);

  const charInfo = DETECTIVE_AVATARS[characterAvatar] || DETECTIVE_AVATARS.detective_trench;

  const handleStationClick = (idx: number, st: typeof MAP_STATIONS[0]) => {
    soundEffects.playStep();
    setCharPos({ x: st.x, y: st.y + 8 });
    setSelectedStationIdx(idx);
    setTimeout(() => {
      soundEffects.playTerminalOpen();
      onSelectTask(idx);
    }, 280);
  };

  const walkStep = (dx: number, dy: number) => {
    soundEffects.playStep();
    setCharPos((prev) => ({
      x: Math.max(10, Math.min(90, prev.x + dx)),
      y: Math.max(15, Math.min(85, prev.y + dy)),
    }));
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
      {/* Header bar */}
      <div className="bg-slate-950/90 border-b border-slate-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Compass className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase font-bold text-cyan-400 tracking-wider">
              3. Küldetés · Kémiai Intézeti Térkép
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-100">
              Forráspont- és Halmazállapot-Állomások Térképe
            </h3>
          </div>
        </div>

        {/* Station indicator badges */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {tasks.map((task, idx) => {
            const isDone = !!taskCompleted[task.id];
            const isCurrent = currentTaskIndex === idx;
            const st = MAP_STATIONS[idx];

            return (
              <button
                key={task.id}
                type="button"
                onClick={() => handleStationClick(idx, st)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isDone
                    ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300'
                    : isCurrent
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>{idx + 1}. Állomás</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Map Visual Stage */}
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[380px] sm:min-h-[460px] bg-slate-950 select-none overflow-hidden cursor-crosshair"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = ((e.clientX - rect.left) / rect.width) * 100;
          const clickY = ((e.clientY - rect.top) / rect.height) * 100;
          soundEffects.playStep();
          setCharPos({ x: Math.max(10, Math.min(90, clickX)), y: Math.max(15, Math.min(85, clickY)) });
        }}
      >
        {/* Background SVG: Campus Map Roads, Zones & Coordinates */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 580"
          preserveAspectRatio="none"
        >
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#083344" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#020617" stopOpacity="1" />
            </radialGradient>
            <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#164e63" strokeWidth="0.75" strokeOpacity="0.25" />
            </pattern>
          </defs>

          {/* Map Base & Grid */}
          <rect width="1000" height="580" fill="url(#mapGlow)" />
          <rect width="1000" height="580" fill="url(#mapGrid)" />

          {/* Campus Terrain Features (Lake & Green Zones) */}
          <path
            d="M 50 420 Q 180 380 220 480 Q 140 560 50 520 Z"
            fill="#0369a1"
            opacity="0.2"
            stroke="#0ea5e9"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="120" y="465" fill="#38bdf8" fontSize="11" opacity="0.6" fontStyle="italic">
            Hűtőtó (Apoláris fázis-teszt)
          </text>

          {/* Research Campus Roads connecting Stations */}
          {/* Station 0 to 1 */}
          <path d="M 240 203 L 520 162" stroke="#0e7490" strokeWidth="8" strokeLinecap="round" opacity="0.4" />
          <path d="M 240 203 L 520 162" stroke="#22d3ee" strokeWidth="2" strokeDasharray="6 6" opacity="0.8" />

          {/* Station 1 to 2 */}
          <path d="M 520 162 L 780 244" stroke="#0e7490" strokeWidth="8" strokeLinecap="round" opacity="0.4" />
          <path d="M 520 162 L 780 244" stroke="#22d3ee" strokeWidth="2" strokeDasharray="6 6" opacity="0.8" />

          {/* Station 0 to 3 */}
          <path d="M 240 203 L 480 418" stroke="#0e7490" strokeWidth="8" strokeLinecap="round" opacity="0.4" />
          <path d="M 240 203 L 480 418" stroke="#22d3ee" strokeWidth="2" strokeDasharray="6 6" opacity="0.8" />

          {/* Station 2 to 3 */}
          <path d="M 780 244 L 480 418" stroke="#0e7490" strokeWidth="8" strokeLinecap="round" opacity="0.4" />
          <path d="M 780 244 L 480 418" stroke="#22d3ee" strokeWidth="2" strokeDasharray="6 6" opacity="0.8" />

          {/* Compass Rose in Corner */}
          <g transform="translate(80, 80) scale(0.7)" opacity="0.4">
            <circle cx="0" cy="0" r="35" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            <polygon points="0,-30 7,0 0,5 -7,0" fill="#38bdf8" />
            <polygon points="0,30 7,0 0,-5 -7,0" fill="#64748b" />
            <text x="0" y="-36" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">É</text>
            <text x="0" y="48" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle">D</text>
            <text x="44" y="4" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle">K</text>
            <text x="-44" y="4" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle">NY</text>
          </g>
        </svg>

        {/* 4 Interactive Campus Station Pins */}
        {MAP_STATIONS.map((st, idx) => {
          const task = tasks[idx];
          if (!task) return null;
          const isDone = !!taskCompleted[task.id];
          const isCurrent = currentTaskIndex === idx;
          const score = taskScores[task.id] || 0;

          return (
            <div
              key={st.name}
              style={{ left: `${st.x}%`, top: `${st.y}%` }}
              onClick={(e) => {
                e.stopPropagation();
                handleStationClick(idx, st);
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group flex flex-col items-center"
            >
              {/* Pulsing ring for active pin */}
              {isCurrent && (
                <div
                  className="absolute -inset-4 rounded-full animate-ping pointer-events-none opacity-30"
                  style={{ backgroundColor: st.color }}
                />
              )}

              {/* Station Pin Icon */}
              <div
                className={`relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl border-2 transition-all group-hover:scale-110 ${
                  isDone
                    ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                    : isCurrent
                    ? 'bg-cyan-500 border-white text-slate-950 ring-4 ring-cyan-400/30'
                    : 'bg-slate-900 border-cyan-500/40 text-cyan-300 hover:border-cyan-400'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <MapPin className="w-6 h-6" />
                )}
                {/* Station number badge */}
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-950 text-slate-100 border border-slate-700 text-[10px] font-black flex items-center justify-center">
                  {idx + 1}
                </span>
              </div>

              {/* Station Label Card */}
              <div className="mt-2 text-center bg-slate-950/90 border border-slate-800 rounded-lg px-2.5 py-1 shadow-xl max-w-[150px] transition-all group-hover:border-cyan-500/60">
                <span className="text-[11px] font-bold text-slate-100 block leading-tight truncate">
                  {st.name}
                </span>
                <span className="text-[10px] text-cyan-400 block leading-tight truncate">
                  {isDone ? `Kész (+${score}p)` : st.badge}
                </span>
              </div>
            </div>
          );
        })}

        {/* Character Marker on the Map */}
        <div
          style={{ left: `${charPos.x}%`, top: `${charPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-full z-30 transition-all duration-300 ease-out pointer-events-none"
        >
          {/* Character speech bubble */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-xl bg-slate-900 text-cyan-300 border border-cyan-500/40 text-[11px] font-semibold shadow-xl">
            <span>Kattints az állomásokra a vizsgálathoz!</span>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-r border-b border-cyan-500/40 transform rotate-45" />
          </div>

          <DetectiveCharacter avatarId={characterAvatar} size={50} showShadow={true} />
        </div>
      </div>

      {/* Bottom Bar: Quick Directional Walking Controls & Info */}
      <div className="bg-slate-950 border-t border-slate-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-base">
            {charInfo.icon}
          </div>
          <div>
            <div className="text-xs font-bold text-slate-200">
              {charInfo.name} · Kutatói Térkép Navigáció
            </div>
            <p className="text-[11px] text-slate-400">
              Kattints bármelyik állomásra vagy térképpontra a járkáláshoz és a vizsgálatok megnyitásához!
            </p>
          </div>
        </div>

        {/* Walking D-pad */}
        <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <div />
          <button
            type="button"
            onClick={() => walkStep(0, -10)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-cyan-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <div />

          <button
            type="button"
            onClick={() => walkStep(-10, 0)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-cyan-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => walkStep(0, 10)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-cyan-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => walkStep(10, 0)}
            className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-cyan-500 active:text-slate-950 text-slate-300 flex items-center justify-center"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
