/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { DetectiveAvatarId, Task } from '../types/game';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import { soundEffects } from '../utils/audio';
import {
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  FlaskConical,
  Beaker,
  Flame,
  Info,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';

interface InteractiveLabViewProps {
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

// Bottle station coordinates on a 1000x560 laboratory canvas
interface StationSpot {
  taskIndex: number;
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  title: string;
  locationName: string;
  liquidColor: string;
  liquidGlow: string;
  bottleColor: string;
  corkColor: string;
  label: string;
}

const STATION_SPOTS: StationSpot[] = [
  {
    taskIndex: 0,
    x: 18,
    y: 60, // on the laborasztal (left analytical wing)
    title: '1. Feladat üvege',
    locationName: 'Laborasztal – 1. mintaállás (Homológ sor)',
    liquidColor: '#06b6d4',
    liquidGlow: 'rgba(6, 182, 212, 0.4)',
    bottleColor: '#083344',
    corkColor: '#b45309',
    label: 'MINTA-A',
  },
  {
    taskIndex: 1,
    x: 39,
    y: 63, // on the laborasztal (center-left workbench)
    title: '2. Feladat üvege',
    locationName: 'Laborasztal – 2. mintaállás (Alkilcsoportok)',
    liquidColor: '#10b981',
    liquidGlow: 'rgba(16, 185, 129, 0.4)',
    bottleColor: '#064e3b',
    corkColor: '#b45309',
    label: 'MINTA-B',
  },
  {
    taskIndex: 2,
    x: 61,
    y: 63, // on the laborasztal (center-right near burner)
    title: '3. Feladat üvege',
    locationName: 'Laborasztal – 3. mintaállás (Elnevezések)',
    liquidColor: '#f59e0b',
    liquidGlow: 'rgba(245, 158, 11, 0.4)',
    bottleColor: '#78350f',
    corkColor: '#b45309',
    label: 'MINTA-C',
  },
  {
    taskIndex: 3,
    x: 83,
    y: 60, // on the laborasztal (right analytical wing)
    title: '4. Feladat üvege',
    locationName: 'Laborasztal – 4. mintaállás (Szerkezetek)',
    liquidColor: '#8b5cf6',
    liquidGlow: 'rgba(139, 92, 246, 0.4)',
    bottleColor: '#4c1d95',
    corkColor: '#b45309',
    label: 'MINTA-D',
  },
];

// Bonus collectible flask locations
const BONUS_FLASKS = [
  { id: 'bonus_flask_shelf_1', x: 33, y: 31, label: 'Kálium-permanganát reagens', color: '#a855f7' },
  { id: 'bonus_flask_bench_1', x: 58, y: 62, label: 'Brómos víz (Br₂/CCl₄)', color: '#ea580c' },
  { id: 'bonus_flask_hood_1', x: 12, y: 64, label: 'AlCl₃ izomerizációs katalizátor', color: '#38bdf8' },
];

export const InteractiveLabView: React.FC<InteractiveLabViewProps> = ({
  missionId,
  missionTitle,
  characterAvatar,
  tasks,
  taskCompleted,
  taskScores,
  currentTaskIndex,
  onSelectTask,
  collectedFlasks,
  onCollectFlask,
}) => {
  // Character position in percentage (x: 0-100, y: 0-100)
  const [charPos, setCharPos] = useState<{ x: number; y: number }>({ x: 32, y: 68 });
  const [direction, setDirection] = useState<'down' | 'up' | 'left' | 'right'>('right');
  const [isWalking, setIsWalking] = useState(false);
  const [poppingBottleIdx, setPoppingBottleIdx] = useState<number | null>(null);
  const [activeSpeech, setActiveSpeech] = useState<string>(
    'Üdv a laborban! Kattints a polcokon vagy az asztalokon lévő vegyszeres üvegek dugójára a feladatok kinyitásához, vagy sétálj a laborban!'
  );
  const [nearBottleIdx, setNearBottleIdx] = useState<number | null>(null);

  const characterInfo = DETECTIVE_AVATARS[characterAvatar] || DETECTIVE_AVATARS.detective_trench;

  // Move character toward a target coordinate with step sound
  const walkTo = useCallback(
    (targetX: number, targetY: number) => {
      // Clamp coordinates inside safe walking bounds
      const clampedX = Math.max(8, Math.min(92, targetX));
      const clampedY = Math.max(38, Math.min(84, targetY));

      setDirection(clampedX >= charPos.x ? 'right' : 'left');
      setIsWalking(true);
      soundEffects.playFootstep();

      setCharPos({ x: clampedX, y: clampedY });

      setTimeout(() => {
        setIsWalking(false);
      }, 350);
    },
    [charPos]
  );

  // Keyboard navigation for walking around the lab
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const step = 6;
      let dx = 0;
      let dy = 0;

      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        dx = step;
        setDirection('right');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        dx = -step;
        setDirection('left');
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        dy = -step;
        setDirection('up');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        dy = step;
        setDirection('down');
      } else {
        return;
      }

      e.preventDefault();
      setIsWalking(true);
      soundEffects.playFootstep();
      setCharPos((prev) => ({
        x: Math.max(8, Math.min(92, prev.x + dx)),
        y: Math.max(38, Math.min(84, prev.y + dy)),
      }));

      setTimeout(() => {
        setIsWalking(false);
      }, 250);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Check proximity to bottles & bonus items
  useEffect(() => {
    // Check distance to bottles
    let foundNearBottle: number | null = null;
    STATION_SPOTS.forEach((spot, idx) => {
      const dist = Math.hypot(spot.x - charPos.x, spot.y - charPos.y);
      if (dist < 18) {
        foundNearBottle = idx;
      }
    });
    setNearBottleIdx(foundNearBottle);

    if (foundNearBottle !== null) {
      const spot = STATION_SPOTS[foundNearBottle];
      const task = tasks[foundNearBottle];
      const isDone = task && taskCompleted[task.id];
      setActiveSpeech(
        isDone
          ? `A(z) ${spot.title} már sikeresen lezárva (${taskScores[task.id] || 0} pont)! Bármikor újranyithatod ellenőrzésre.`
          : `Itt állunk a(z) ${spot.title} mellett (${spot.locationName})! Kattints a dugóra a felnyitásához!`
      );
    }

    // Check bonus flasks
    BONUS_FLASKS.forEach((flask) => {
      const dist = Math.hypot(flask.x - charPos.x, flask.y - charPos.y);
      if (dist < 10 && !collectedFlasks.includes(flask.id)) {
        onCollectFlask(flask.id);
        soundEffects.playFlaskCollect();
        setActiveSpeech(`Találtál egy bónusz reagenst: ${flask.label}! (+5 bónusz detektív pont)`);
      }
    });
  }, [charPos, tasks, taskCompleted, taskScores, collectedFlasks, onCollectFlask]);

  // Click on a bottle's stopper (dugó) -> Pop cork animation + sound -> open task!
  const handlePopCork = (taskIndex: number, spot: StationSpot) => {
    // Move character near the bottle
    walkTo(spot.x - 4, Math.max(45, spot.y + 12));

    // Play popping sound
    soundEffects.playCorkPop();
    setPoppingBottleIdx(taskIndex);

    const task = tasks[taskIndex];
    setActiveSpeech(`*Pukk!* Felnyitottad a(z) ${taskIndex + 1}. vegyszeres üveg dugóját: „${task?.title}”!`);

    // Allow 450ms for pop animation then transition to task
    setTimeout(() => {
      setPoppingBottleIdx(null);
      onSelectTask(taskIndex);
    }, 450);
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
      {/* Top Mission Lab Station Bar */}
      <div className="bg-slate-950/90 border-b border-slate-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
            <FlaskConical className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase font-bold text-teal-400 tracking-wider">
              {missionId}. Küldetés Kémiai Laboratóriuma
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-100">{missionTitle}</h3>
          </div>
        </div>

        {/* Bottle Status Indicators (Csak tájékoztató jelvények – megnyitás kizárólag a laborasztalon az üveg dugójára kattintva!) */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {tasks.map((task, idx) => {
            const isDone = !!taskCompleted[task.id];
            const score = taskScores[task.id] || 0;

            return (
              <div
                key={task.id}
                title={`${idx + 1}. feladat: ${task.title} (A feladat megnyitásához keresd meg és húzd ki az üveg dugóját a laborasztalon!)`}
                className={`relative px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 select-none ${
                  isDone
                    ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300'
                    : currentTaskIndex === idx
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-400/50 ring-1 ring-amber-400/30'
                    : 'bg-slate-800/80 border border-slate-700/60 text-slate-400'
                }`}
              >
                <span>{idx + 1}. Üveg</span>
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Laboratory Visual Room Stage (Interactive Canvas) */}
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[380px] sm:min-h-[460px] bg-slate-950 select-none overflow-hidden cursor-crosshair"
        onClick={(e) => {
          // Click anywhere on floor to walk there
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = ((e.clientX - rect.left) / rect.width) * 100;
          const clickY = ((e.clientY - rect.top) / rect.height) * 100;
          walkTo(clickX, clickY);
        }}
      >
        {/* =========================================================
            BACKGROUND SVG: Chemistry Research Lab Scenery & Shelves
           ========================================================= */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 580"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Wall gradient */}
            <linearGradient id="labWallGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#09131d" />
              <stop offset="65%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#080f1a" />
            </linearGradient>

            {/* Shelf Wood gradient */}
            <linearGradient id="shelfGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="50%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            {/* Workbench Slate top */}
            <linearGradient id="benchTopGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="30%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Floor tile pattern */}
            <pattern id="labFloorGrid" width="60" height="30" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.45" />
            </pattern>
          </defs>

          {/* Back Wall */}
          <rect x="0" y="0" width="1000" height="380" fill="url(#labWallGrad)" />

          {/* Periodic Table & Safety Posters on Back Wall */}
          <g opacity="0.35">
            {/* Periodic Table mini chart */}
            <rect x="360" y="25" width="280" height="90" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="500" y="42" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle" letterSpacing="2">
              SZERVES KÉMIAI ANALITIKAI TÁBLÁZAT
            </text>
            <text x="500" y="58" fill="#94a3b8" fontSize="9" textAnchor="middle">
              Alkánok homológ sora: CₙH₂ₙ₊₂ · M = 14n + 2
            </text>
            <line x1="380" y1="68" x2="620" y2="68" stroke="#1e293b" strokeWidth="1" />
            <text x="500" y="82" fill="#f59e0b" fontSize="8.5" textAnchor="middle">
              C₁ (gáz) → C₅ (folyadék) → C₁₆ (paraffin) · London erők
            </text>
            <text x="500" y="98" fill="#34d399" fontSize="8" textAnchor="middle">
              Romániai Természettudományok Tanterv · 10. Osztály
            </text>

            {/* NFPA Chemical Hazard Diamond */}
            <g transform="translate(140, 45) scale(0.65)">
              <polygon points="30,0 60,30 30,60 0,30" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              <polygon points="30,0 45,15 30,30 15,15" fill="#dc2626" opacity="0.8" />
              <polygon points="45,15 60,30 45,45 30,30" fill="#2563eb" opacity="0.8" />
              <polygon points="15,15 30,30 15,45 0,30" fill="#eab308" opacity="0.8" />
              <polygon points="30,30 45,45 30,60 15,45" fill="#f8fafc" opacity="0.8" />
              <text x="30" y="22" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">4</text>
              <text x="45" y="36" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              <text x="15" y="36" fill="#000" fontSize="12" fontWeight="bold" textAnchor="middle">0</text>
            </g>
          </g>

          {/* Fume Hood (Elszívó fülke) on the left */}
          <g transform="translate(40, 80)">
            <rect x="0" y="0" width="110" height="150" fill="#082f49" stroke="#0284c7" strokeWidth="2" opacity="0.3" rx="4" />
            <line x1="0" y1="90" x2="110" y2="90" stroke="#0284c7" strokeWidth="3" opacity="0.6" />
            <text x="55" y="22" fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">
              ELSZÍVÓ FÜLKE
            </text>
            {/* Toxic gas filtration indicator */}
            <circle cx="55" cy="50" r="14" fill="#0284c7" opacity="0.15" />
            <path d="M48 50 Q55 42 62 50" stroke="#38bdf8" strokeWidth="1.5" fill="none" opacity="0.5" />
          </g>

          {/* UPPER REAGENT SHELVES (Felső Reagenspolcok) */}
          {/* Shelf 1 (Left - Upper) */}
          <rect x="160" y="150" width="220" height="12" rx="2" fill="url(#shelfGrad)" stroke="#451a03" strokeWidth="1" />
          <line x1="170" y1="162" x2="170" y2="200" stroke="#78350f" strokeWidth="4" />
          <line x1="370" y1="162" x2="370" y2="200" stroke="#78350f" strokeWidth="4" />

          {/* Glass jars on Shelf 1 */}
          <rect x="180" y="122" width="16" height="28" rx="2" fill="rgba(56, 189, 248, 0.25)" stroke="#38bdf8" strokeWidth="1" />
          <rect x="202" y="126" width="14" height="24" rx="2" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1" />
          <rect x="290" y="120" width="18" height="30" rx="2" fill="rgba(168, 85, 247, 0.25)" stroke="#a855f7" strokeWidth="1" />
          <rect x="314" y="124" width="16" height="26" rx="2" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" strokeWidth="1" />

          {/* Shelf 2 (Right - Upper Distillation Rack) */}
          <rect x="680" y="160" width="240" height="12" rx="2" fill="url(#shelfGrad)" stroke="#451a03" strokeWidth="1" />
          <line x1="700" y1="172" x2="700" y2="210" stroke="#78350f" strokeWidth="4" />
          <line x1="900" y1="172" x2="900" y2="210" stroke="#78350f" strokeWidth="4" />

          {/* Distillation apparatus on right shelf */}
          <g transform="translate(710, 80)" opacity="0.75">
            {/* Liebig Condenser Tube */}
            <path d="M 20 50 L 100 20" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
            <path d="M 20 50 L 100 20" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
            {/* Distillation flask */}
            <circle cx="15" cy="55" r="14" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="1.5" />
            {/* Receiving Erlenmeyer */}
            <path d="M 96 26 L 108 50 L 90 50 Z" fill="rgba(6, 182, 212, 0.3)" stroke="#06b6d4" strokeWidth="1.5" />
          </g>

          {/* MAIN CHEMICAL WORKBENCHES (Munkaasztalok) */}
          {/* Central & Lower Granite Workbench Top */}
          <polygon
            points="30,330 970,330 1000,410 0,410"
            fill="url(#benchTopGrad)"
            stroke="#475569"
            strokeWidth="1.5"
          />
          {/* Workbench front fascia */}
          <rect x="0" y="410" width="1000" height="35" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />

          {/* Lab Floor (Tiled) */}
          <rect x="0" y="445" width="1000" height="135" fill="#09101d" />
          <rect x="0" y="445" width="1000" height="135" fill="url(#labFloorGrid)" />

          {/* Floor Safety Demarcation Line */}
          <line x1="40" y1="460" x2="960" y2="460" stroke="#eab308" strokeWidth="2" strokeDasharray="8 6" opacity="0.4" />

          {/* Equipment on Central Workbench */}
          {/* Bunsen Burner with Flame */}
          <g transform="translate(360, 275)">
            <rect x="10" y="40" width="30" height="15" rx="2" fill="#475569" />
            <rect x="22" y="10" width="6" height="30" fill="#94a3b8" />
            {/* Flame */}
            <path
              d="M 25 10 Q 20 -10 25 -20 Q 30 -10 25 10"
              fill="#38bdf8"
              opacity="0.9"
            />
            <path
              d="M 25 8 Q 22 -4 25 -12 Q 28 -4 25 8"
              fill="#67e8f9"
            />
            <circle cx="25" cy="-8" r="16" fill="rgba(56, 189, 248, 0.25)" filter="blur(3px)" />
          </g>

          {/* Test Tube Rack (Kémcsőállvány) */}
          <g transform="translate(620, 285)">
            <rect x="0" y="25" width="85" height="20" rx="3" fill="#92400e" stroke="#78350f" strokeWidth="1.5" />
            {/* 5 Test Tubes with different liquid levels */}
            <rect x="10" y="0" width="8" height="30" rx="4" fill="rgba(6, 182, 212, 0.5)" stroke="#38bdf8" strokeWidth="1" />
            <rect x="24" y="5" width="8" height="25" rx="4" fill="rgba(244, 63, 94, 0.5)" stroke="#fb7185" strokeWidth="1" />
            <rect x="38" y="2" width="8" height="28" rx="4" fill="rgba(16, 185, 129, 0.5)" stroke="#34d399" strokeWidth="1" />
            <rect x="52" y="8" width="8" height="22" rx="4" fill="rgba(234, 179, 8, 0.5)" stroke="#facc15" strokeWidth="1" />
            <rect x="66" y="0" width="8" height="30" rx="4" fill="rgba(168, 85, 247, 0.5)" stroke="#c084fc" strokeWidth="1" />
          </g>
        </svg>

        {/* =========================================================
            BONUS COLLECTIBLE FLASKS (Clickable / Walkable items)
           ========================================================= */}
        {BONUS_FLASKS.map((flask) => {
          const isCollected = collectedFlasks.includes(flask.id);
          if (isCollected) return null;

          return (
            <div
              key={flask.id}
              onClick={(e) => {
                e.stopPropagation();
                onCollectFlask(flask.id);
                soundEffects.playFlaskCollect();
                setActiveSpeech(`Bónusz vegyszer begyűjtve: ${flask.label}! (+5 bónusz pont)`);
              }}
              style={{ left: `${flask.x}%`, top: `${flask.y}%` }}
              title={`Kattints a bónusz reagensért: ${flask.label}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer group"
            >
              <div className="relative animate-bounce">
                <div
                  className="w-7 h-8 rounded-b-md flex items-center justify-center shadow-lg border border-white/40"
                  style={{ backgroundColor: flask.color }}
                >
                  <FlaskConical className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-2 bg-slate-700 rounded-t-sm" />
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-900/90 text-amber-300 border border-amber-500/30 opacity-0 group-hover:opacity-100 transition-opacity">
                  +5 Bónusz
                </span>
              </div>
            </div>
          );
        })}

        {/* =========================================================
            4 CHEMICAL REAGENT BOTTLES WITH CLICKABLE STOPPERS (DUGÓK)
           ========================================================= */}
        {STATION_SPOTS.map((spot, idx) => {
          const task = tasks[idx];
          if (!task) return null;

          const isCompleted = !!taskCompleted[task.id];
          const isCurrent = currentTaskIndex === idx;
          const isPopping = poppingBottleIdx === idx;
          const score = taskScores[task.id] || 0;
          const isNear = nearBottleIdx === idx;

          return (
            <div
              key={task.id}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Bottle Assembly Wrapper */}
              <div className="relative flex flex-col items-center">
                {/* 1. Proximity / Active Glow Ring */}
                {(isCurrent || isNear) && (
                  <div
                    className="absolute -inset-4 rounded-full pointer-events-none animate-ping opacity-25"
                    style={{ backgroundColor: spot.liquidColor }}
                  />
                )}

                {/* 2. Floating Title Badge */}
                <div
                  className={`mb-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide uppercase shadow flex items-center gap-1 transition-all ${
                    isCompleted
                      ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/50'
                      : isCurrent
                      ? 'bg-amber-500 text-slate-950 shadow-amber-500/30 ring-2 ring-amber-400'
                      : 'bg-slate-900/90 text-slate-300 border border-slate-700'
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      <span>{idx + 1}. Kész (+{score}p)</span>
                    </>
                  ) : (
                    <>
                      <span>{idx + 1}. Üveg</span>
                      {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping" />}
                    </>
                  )}
                </div>

                {/* ====================================================
                    THE CLICKABLE BOTTLE STOPPER (AZ ÜVEG DUGÓJA)
                    A dugó kihúzása közvetlenül az üvegen történik!
                   ==================================================== */}
                <div
                  className="relative z-30 group cursor-pointer flex flex-col items-center"
                  onClick={() => handlePopCork(idx, spot)}
                  title="Kattints a dugóra a kihúzáshoz és a feladat megnyitásához!"
                >
                  {/* Stopper Prompt Badge right above the cork */}
                  <div
                    className={`mb-1 whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-black shadow-xl flex items-center gap-1 transition-all ${
                      isCompleted
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                        : isCurrent || isNear
                        ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300 animate-bounce'
                        : 'bg-slate-900/90 text-amber-300 border border-amber-500/50 group-hover:scale-110'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Kinyitva</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3 text-amber-400 animate-spin" />
                        <span>Húzd ki a dugót!</span>
                      </>
                    )}
                  </div>

                  {/* Large, Prominent Cork Stopper Graphic */}
                  <div
                    className={`transition-all duration-300 transform flex flex-col items-center ${
                      isPopping
                        ? '-translate-y-10 rotate-12 scale-125'
                        : isCompleted
                        ? '-translate-y-5 rotate-45 opacity-50'
                        : 'group-hover:-translate-y-2 group-hover:scale-110'
                    }`}
                  >
                    {/* Cork top handle / rim */}
                    <div
                      className="w-9 sm:w-10 h-3.5 sm:h-4 rounded-t-md border-2 border-amber-950 shadow-lg flex items-center justify-center"
                      style={{
                        backgroundColor: '#d97706',
                        backgroundImage: 'linear-gradient(to right, #b45309, #f59e0b, #b45309)',
                      }}
                    >
                      {/* Cork grip grooves */}
                      <div className="w-6 h-1 border-y border-amber-950/40 rounded-xs" />
                    </div>

                    {/* Cork plug body going into neck */}
                    <div
                      className="w-6 sm:w-7 h-3 rounded-b-xs border-x border-b border-amber-950 shadow-inner"
                      style={{ backgroundColor: '#92400e' }}
                    />
                  </div>

                  {/* Vapor / Bubbles shooting out when cork is pulled */}
                  {isPopping && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center animate-out fade-out slide-out-to-top duration-500 z-50">
                      <div className="w-6 h-6 rounded-full bg-amber-400/80 blur-xs animate-ping" />
                      <span className="text-xs font-black text-amber-300 drop-shadow-md whitespace-nowrap">
                        *PUKK!*
                      </span>
                    </div>
                  )}
                </div>

                {/* ====================================================
                    CHEMICAL REAGENT BOTTLE BODY (Vegyszeres üveg teste)
                   ==================================================== */}
                <div
                  onClick={() => handlePopCork(idx, spot)}
                  className={`relative w-14 sm:w-16 h-18 sm:h-20 rounded-b-xl border-2 transition-all cursor-pointer group shadow-2xl ${
                    isCompleted
                      ? 'border-emerald-500/80 bg-slate-950'
                      : isCurrent
                      ? 'border-amber-400 bg-slate-950 shadow-amber-500/30 ring-2 ring-amber-400/50'
                      : 'border-slate-700 bg-slate-950 hover:border-amber-400'
                  }`}
                  style={{
                    backgroundColor: spot.bottleColor,
                  }}
                  title="Kattints az üvegre a dugó kihúzásához!"
                >
                  {/* Bottle Neck */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2 border-x-2 border-t-2 border-inherit bg-inherit rounded-t-xs" />

                  {/* Reagent Liquid with Bubbling */}
                  <div
                    className="absolute bottom-0 inset-x-0 rounded-b-lg transition-all overflow-hidden"
                    style={{
                      height: '65%',
                      backgroundColor: spot.liquidColor,
                      opacity: 0.8,
                    }}
                  >
                    {/* Liquid surface wave */}
                    <div className="absolute inset-x-0 top-0 h-1 bg-white/40" />
                    {/* Bubbles */}
                    <div className="absolute bottom-1 left-2 w-1.5 h-1.5 rounded-full bg-white/70 animate-ping" />
                    <div className="absolute bottom-3 right-3 w-1 h-1 rounded-full bg-white/80 animate-pulse" />
                  </div>

                  {/* Glass Reflection Highlight */}
                  <div className="absolute inset-y-1 left-1.5 w-1 rounded-full bg-white/30 pointer-events-none" />

                  {/* Chemical Label on Bottle */}
                  <div className="absolute inset-x-2 top-6 bg-amber-50 text-slate-950 text-[9px] font-mono font-black p-0.5 text-center rounded-xs shadow-inner uppercase tracking-tighter truncate border border-amber-200">
                    {spot.label}
                  </div>

                  {/* Completed Checkmark Overlay */}
                  {isCompleted && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 rounded-b-lg">
                      <CheckCircle2 className="w-7 h-7 text-emerald-400 drop-shadow-md" />
                    </div>
                  )}
                </div>

                {/* Laborasztal Wooden Stand / Coaster underneath bottle */}
                <div className="w-16 h-3 -mt-1 rounded-full bg-amber-950/90 border border-amber-700/60 shadow-lg flex items-center justify-center">
                  <div className="w-12 h-1 rounded-full bg-amber-600/40" />
                </div>

                {/* Subtext description below bottle */}
                <div className="mt-1 text-center max-w-[120px]">
                  <span className="text-[9px] font-mono font-bold text-teal-300/90 tracking-wide uppercase block">
                    Laborasztal · #{idx + 1}
                  </span>
                  <span className="text-[10px] text-slate-300 font-semibold block leading-tight line-clamp-1">
                    {task.title.replace(/^[0-9.]+\s*Feladat:\s*/i, '')}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* =========================================================
            DETECTIVE CHARACTER SPRITE IN THE LAB
            Accompanies the player and walks between tables & shelves
           ========================================================= */}
        <div
          style={{
            left: `${charPos.x}%`,
            top: `${charPos.y}%`,
          }}
          className="absolute -translate-x-1/2 -translate-y-full z-30 transition-all duration-300 ease-out pointer-events-none"
        >
          {/* Character Speech Bubble */}
          <div className="absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap max-w-[240px] px-2.5 py-1 rounded-xl bg-slate-900/95 text-slate-100 border border-teal-500/40 text-[11px] font-medium shadow-2xl pointer-events-auto leading-tight">
            <span className="line-clamp-2 text-center">{activeSpeech}</span>
            {/* Bubble arrow */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-slate-900 border-r border-b border-teal-500/40 transform rotate-45" />
          </div>

          {/* SVG Character Avatar */}
          <DetectiveCharacter
            avatarId={characterAvatar}
            direction={direction}
            isWalking={isWalking}
            size={56}
            showShadow={true}
          />
        </div>
      </div>

      {/* =========================================================
          BOTTOM LAB INTERACTION BAR & MOBILE WALKING CONTROLS
         ========================================================= */}
      <div className="bg-slate-950 border-t border-slate-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        {/* Character Bio & Status */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-lg">
            {characterInfo.icon}
          </div>
          <div>
            <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <span>{characterInfo.name}</span>
              <span className="text-[10px] text-teal-400 font-mono">({characterInfo.title})</span>
            </div>
            <p className="text-[11px] text-amber-300/90 font-medium">
              💡 Csak a laborasztalon lévő üveg dugójára kattintva nyithatod meg a feladatot!
            </p>
          </div>
        </div>

        {/* Mobile / Touch Walking D-Pad */}
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <div />
            <button
              type="button"
              onClick={() => walkTo(charPos.x, charPos.y - 10)}
              title="Séta fel"
              className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-300 flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <div />

            <button
              type="button"
              onClick={() => walkTo(charPos.x - 10, charPos.y)}
              title="Séta balra"
              className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-300 flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => walkTo(charPos.x, charPos.y + 10)}
              title="Séta le"
              className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-300 flex items-center justify-center transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => walkTo(charPos.x + 10, charPos.y)}
              title="Séta jobbra"
              className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-300 flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
