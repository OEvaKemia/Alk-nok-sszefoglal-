/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { DetectiveAvatarId } from '../types/game';
import { DetectiveCharacter } from './DetectiveCharacter';
import { soundEffects } from '../utils/audio';
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
  FlaskConical,
  Compass,
  Zap,
} from 'lucide-react';

interface LabMazeGameProps {
  missionId: number;
  characterAvatar: DetectiveAvatarId;
  taskCompleted: Record<string, boolean>;
  missionTasks: { id: string; taskNumber: number; title: string }[];
  currentTaskIndex: number;
  onSelectTask: (taskIndex: number) => void;
  collectedFlasks: string[];
  onCollectFlask: (flaskId: string) => void;
}

// 11 cols x 9 rows Grid tile types:
// 0: Floor
// 1: Wall (Lab Counter / Machine)
// 2: Terminal 1
// 3: Terminal 2
// 4: Terminal 3
// 5: Terminal 4
// 6: Bonus Flask item
// 7: Security Door (opens when previous tasks done)

type TileType = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

// Labyrinth layouts tailored for each mission
const MAZE_LAYOUTS: Record<number, TileType[][]> = {
  // Mission 1: Molecule Maze (Homologous series corridors)
  1: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 2, 0, 0, 0, 6, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1],
    [1, 0, 1, 0, 0, 0, 0, 1, 0, 3, 1],
    [1, 0, 1, 1, 1, 7, 1, 1, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
    [1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
    [1, 6, 4, 0, 0, 1, 0, 0, 0, 5, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  // Mission 2: Branching Isomer Corridors
  2: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 2, 1, 0, 0, 0, 1, 3, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 7, 1, 1, 1, 0, 1],
    [1, 6, 1, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1],
    [1, 4, 1, 0, 0, 0, 1, 0, 5, 6, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  // Mission 3: Cryo Freezer Labyrinth
  3: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 2, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 3, 1],
    [1, 0, 1, 1, 1, 7, 1, 1, 1, 1, 1],
    [1, 0, 0, 6, 1, 0, 0, 0, 0, 4, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 6, 0, 0, 0, 0, 1, 5, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  // Mission 4: High-Heat Reaction Grid
  4: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 1, 2, 0, 0, 0, 1, 6, 3, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1],
    [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    [1, 1, 1, 0, 0, 7, 0, 0, 1, 1, 1],
    [1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1],
    [1, 4, 1, 6, 1, 0, 0, 0, 5, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  // Mission 5: Central Vault & Distillation Chamber
  5: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 2, 1, 0, 0, 6, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 1, 1, 3, 1],
    [1, 0, 0, 0, 1, 7, 1, 0, 0, 0, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 4, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 6, 0, 0, 0, 0, 5, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
};

export const LabMazeGame: React.FC<LabMazeGameProps> = ({
  missionId,
  characterAvatar,
  taskCompleted,
  missionTasks,
  currentTaskIndex,
  onSelectTask,
  collectedFlasks,
  onCollectFlask,
}) => {
  const maze = MAZE_LAYOUTS[missionId] || MAZE_LAYOUTS[1];

  // Player position in the maze (starts at x: 1, y: 1)
  const [playerPos, setPlayerPos] = useState<{ x: number; y: number }>({ x: 1, y: 1 });
  const [direction, setDirection] = useState<'down' | 'up' | 'left' | 'right'>('down');
  const [isWalking, setIsWalking] = useState(false);
  const [nearbyTerminalIndex, setNearbyTerminalIndex] = useState<number | null>(null);
  const [bonusFlaskMessage, setBonusFlaskMessage] = useState<string | null>(null);

  // Check if security door is unlocked (e.g. terminals 1 and 2 completed)
  const isDoorUnlocked =
    taskCompleted[missionTasks[0]?.id] && taskCompleted[missionTasks[1]?.id];

  // Check what is at or near player position
  const checkInteraction = useCallback(
    (x: number, y: number) => {
      // Check current tile and adjacent tiles for Terminals (2, 3, 4, 5 -> index 0, 1, 2, 3)
      const offsets = [
        { dx: 0, dy: 0 },
        { dx: 0, dy: -1 },
        { dx: 0, dy: 1 },
        { dx: -1, dy: 0 },
        { dx: 1, dy: 0 },
      ];

      let foundTerminalIdx: number | null = null;

      for (const off of offsets) {
        const nx = x + off.dx;
        const ny = y + off.dy;
        if (ny >= 0 && ny < maze.length && nx >= 0 && nx < maze[0].length) {
          const tile = maze[ny][nx];
          if (tile >= 2 && tile <= 5) {
            foundTerminalIdx = tile - 2;
            break;
          }
        }
      }

      setNearbyTerminalIndex(foundTerminalIdx);

      // Check if stepped on a collectible flask (tile 6)
      if (maze[y][x] === 6) {
        const flaskKey = `m${missionId}_f_${x}_${y}`;
        if (!collectedFlasks.includes(flaskKey)) {
          soundEffects.playFlaskCollect();
          onCollectFlask(flaskKey);
          setBonusFlaskMessage('Bónusz vegyület-minta begyűjtve! (+5 detektív pont)');
          setTimeout(() => setBonusFlaskMessage(null), 3000);
        }
      }
    },
    [maze, missionId, collectedFlasks, onCollectFlask]
  );

  // Move player helper
  const tryMove = useCallback(
    (dx: number, dy: number, dir: 'down' | 'up' | 'left' | 'right') => {
      setDirection(dir);
      const newX = playerPos.x + dx;
      const newY = playerPos.y + dy;

      if (newY < 0 || newY >= maze.length || newX < 0 || newX >= maze[0].length) {
        return;
      }

      const targetTile = maze[newY][newX];

      // Wall is impassable
      if (targetTile === 1) return;

      // Security door (tile 7) requires door unlock
      if (targetTile === 7 && !isDoorUnlocked) {
        soundEffects.playError();
        return;
      }

      soundEffects.playStep();
      setIsWalking(true);
      setTimeout(() => setIsWalking(false), 150);

      setPlayerPos({ x: newX, y: newY });
      checkInteraction(newX, newY);
    },
    [playerPos, maze, isDoorUnlocked, checkInteraction]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        tryMove(0, -1, 'up');
      } else if (['ArrowDown', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        tryMove(0, 1, 'down');
      } else if (['ArrowLeft', 'KeyA'].includes(e.code)) {
        e.preventDefault();
        tryMove(-1, 0, 'left');
      } else if (['ArrowRight', 'KeyD'].includes(e.code)) {
        e.preventDefault();
        tryMove(1, 0, 'right');
      } else if (e.code === 'Space' || e.code === 'Enter') {
        if (nearbyTerminalIndex !== null) {
          e.preventDefault();
          soundEffects.playTerminalOpen();
          onSelectTask(nearbyTerminalIndex);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tryMove, nearbyTerminalIndex, onSelectTask]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl mb-6">
      {/* Maze Header & Terminal Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm sm:text-base text-slate-100 flex items-center gap-2">
              <span>Laboratóriumi Állomástérkép és Labirintus</span>
              <span className="text-xs font-mono font-normal text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded border border-teal-800/80">
                {missionId}. Kutatási Modul
              </span>
            </h4>
            <p className="text-[11px] text-slate-400">
              Irányítsd a kutatót a nyilakkal a 4 laboratóriumi analitikai állomáshoz (T1–T4)!
            </p>
          </div>
        </div>

        {/* 4 Terminals Progress Strip */}
        <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          {missionTasks.map((t, idx) => {
            const isDone = taskCompleted[t.id];
            const isCurrent = idx === currentTaskIndex;

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundEffects.playTerminalOpen();
                  onSelectTask(idx);
                }}
                className={`px-2 py-1 rounded flex items-center gap-1 transition-all ${
                  isDone
                    ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                    : isCurrent
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-400'
                    : 'bg-slate-900 text-slate-500 border border-slate-800 hover:text-slate-300'
                }`}
                title={`${idx + 1}. Feladat megnyitása`}
              >
                <span>T{idx + 1}</span>
                {isDone ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bonus Flask Popup Message */}
      {bonusFlaskMessage && (
        <div className="mb-3 p-2 bg-amber-500/20 border border-amber-500/40 rounded-lg text-amber-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{bonusFlaskMessage}</span>
        </div>
      )}

      {/* 2D MAZE CANVAS / GRID */}
      <div className="relative mx-auto max-w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2 sm:p-3 shadow-inner">
        <div
          className="grid gap-1 sm:gap-1.5 select-none mx-auto"
          style={{
            gridTemplateColumns: `repeat(${maze[0].length}, minmax(0, 1fr))`,
            maxWidth: '560px',
          }}
        >
          {maze.map((row, rIdx) =>
            row.map((tile, cIdx) => {
              const isPlayerHere = playerPos.x === cIdx && playerPos.y === rIdx;
              const isTerminal = tile >= 2 && tile <= 5;
              const termIdx = isTerminal ? tile - 2 : null;
              const isTermDone = termIdx !== null && taskCompleted[missionTasks[termIdx]?.id];
              const flaskId = `m${missionId}_f_${cIdx}_${rIdx}`;
              const isFlaskCollected = tile === 6 && collectedFlasks.includes(flaskId);

              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  onClick={() => {
                    // Tap tile to move if adjacent
                    const dx = cIdx - playerPos.x;
                    const dy = rIdx - playerPos.y;
                    if (Math.abs(dx) + Math.abs(dy) === 1) {
                      if (dx === 1) tryMove(1, 0, 'right');
                      if (dx === -1) tryMove(-1, 0, 'left');
                      if (dy === 1) tryMove(0, 1, 'down');
                      if (dy === -1) tryMove(0, -1, 'up');
                    }
                  }}
                  className={`aspect-square rounded-md flex items-center justify-center relative transition-all ${
                    tile === 1
                      ? 'bg-slate-900 border border-slate-800 shadow-sm' // Wall
                      : tile === 7
                      ? isDoorUnlocked
                        ? 'bg-emerald-950/40 border border-emerald-500/40' // Unlocked Security Door
                        : 'bg-rose-950/50 border border-rose-500/40' // Locked Security Door
                      : 'bg-slate-950/80 border border-slate-900 hover:border-slate-800' // Floor
                  }`}
                >
                  {/* WALL DETAIL */}
                  {tile === 1 && (
                    <div className="w-full h-full flex items-center justify-center opacity-30 text-[9px] font-mono text-slate-500">
                      ▥
                    </div>
                  )}

                  {/* SECURITY DOOR (Tile 7) */}
                  {tile === 7 && (
                    <div className="flex flex-col items-center">
                      <Lock
                        className={`w-3.5 h-3.5 ${
                          isDoorUnlocked ? 'text-emerald-400' : 'text-rose-400 animate-pulse'
                        }`}
                      />
                    </div>
                  )}

                  {/* COLLECTIBLE BONUS FLASK (Tile 6) */}
                  {tile === 6 && !isFlaskCollected && (
                    <div className="animate-bounce">
                      <FlaskConical className="w-4 h-4 text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                    </div>
                  )}

                  {/* TASK TERMINAL (Tiles 2 to 5) */}
                  {isTerminal && termIdx !== null && (
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEffects.playTerminalOpen();
                        onSelectTask(termIdx);
                      }}
                      className={`cursor-pointer w-full h-full rounded flex flex-col items-center justify-center transition-all ${
                        isTermDone
                          ? 'bg-emerald-950/80 border border-emerald-400/60 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                          : 'bg-teal-950/80 border border-teal-400/60 hover:bg-teal-900/80 shadow-[0_0_10px_rgba(45,212,191,0.3)] animate-pulse'
                      }`}
                      title={`${termIdx + 1}. Terminál – ${missionTasks[termIdx]?.title}`}
                    >
                      <span className="text-[10px] font-mono font-extrabold text-teal-300">
                        T{termIdx + 1}
                      </span>
                      {isTermDone ? (
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 mt-0.5" />
                      ) : (
                        <Zap className="w-2.5 h-2.5 text-amber-400 mt-0.5" />
                      )}
                    </div>
                  )}

                  {/* DETECTIVE CHARACTER SPRITE */}
                  {isPlayerHere && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                      <DetectiveCharacter
                        avatarId={characterAvatar}
                        direction={direction}
                        isWalking={isWalking}
                        size={32}
                        showShadow={true}
                      />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* INTERACTIVE D-PAD CONTROLLER & TERMINAL PROMPT (Mobile & Desktop) */}
      <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Terminal Access Action if near terminal */}
        <div className="w-full sm:w-auto flex-1">
          {nearbyTerminalIndex !== null ? (
            <div className="p-3 bg-gradient-to-r from-teal-950/60 to-slate-900 border border-teal-500/40 rounded-xl flex items-center justify-between gap-2 shadow-lg animate-in fade-in">
              <div>
                <span className="text-xs uppercase font-mono font-bold text-teal-300 block">
                  Terminál észlelve: T{nearbyTerminalIndex + 1}
                </span>
                <span className="text-xs text-slate-200 font-medium">
                  {missionTasks[nearbyTerminalIndex]?.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEffects.playTerminalOpen();
                  onSelectTask(nearbyTerminalIndex);
                }}
                className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs rounded-lg shadow transition-all shrink-0 flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Feladat megnyitása</span>
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span>
                Navigálj a világító <strong>T1, T2, T3, T4</strong> terminálokhoz! Használd a billentyűzetet vagy a D-Pad gombokat.
              </span>
            </div>
          )}
        </div>

        {/* Virtual On-Screen D-Pad (Touch / Clickable) */}
        <div className="flex flex-col items-center gap-1 shrink-0 bg-slate-950 p-2 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => tryMove(0, -1, 'up')}
            className="w-10 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-200 flex items-center justify-center transition-colors shadow"
            aria-label="Lépés fel"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => tryMove(-1, 0, 'left')}
              className="w-10 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-200 flex items-center justify-center transition-colors shadow"
              aria-label="Lépés balra"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => tryMove(0, 1, 'down')}
              className="w-10 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-200 flex items-center justify-center transition-colors shadow"
              aria-label="Lépés le"
            >
              <ArrowDown className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => tryMove(1, 0, 'right')}
              className="w-10 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-teal-500 active:text-slate-950 text-slate-200 flex items-center justify-center transition-colors shadow"
              aria-label="Lépés jobbra"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
