/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MatchingPair } from '../../types/game';
import { Check, Link as LinkIcon, RotateCcw, Shuffle } from 'lucide-react';

interface MatchingTaskProps {
  pairs: MatchingPair[];
  onVerify: (isCorrect: boolean, userMatches: Record<string, string>) => void;
  disabled?: boolean;
}

/**
 * Deranges the right-hand items so that NO item ever shares the same row / index
 * with its corresponding left-hand match.
 */
const createDerangedRightItems = (
  items: MatchingPair[],
  leftReference: MatchingPair[]
): MatchingPair[] => {
  if (items.length <= 1) return [...items];

  const pool = [...items];
  let attempts = 0;

  while (attempts < 500) {
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Verify condition: NO element at index i has the same ID as leftReference[i]
    const hasAnyDirectNeighbor = pool.some((item, index) => {
      return leftReference[index] && item.id === leftReference[index].id;
    });

    if (!hasAnyDirectNeighbor) {
      return pool;
    }
    attempts++;
  }

  // Deterministic circular shift as guaranteed fallback
  const shift = Math.max(1, Math.floor(pool.length / 2));
  return items.map((_, i) => items[(i + shift) % items.length]);
};

export const MatchingTask: React.FC<MatchingTaskProps> = ({ pairs, onVerify, disabled = false }) => {
  // state: matches maps leftId -> rightId
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);

  // Shuffled right items for presentation - deranged so no pair is side-by-side
  const [shuffledRights, setShuffledRights] = useState<MatchingPair[]>(() =>
    createDerangedRightItems(pairs, pairs)
  );

  useEffect(() => {
    setShuffledRights(createDerangedRightItems(pairs, pairs));
    setMatches({});
    setSelectedLeft(null);
  }, [pairs]);

  const handleReshuffle = () => {
    if (disabled) return;
    setShuffledRights(createDerangedRightItems(pairs, pairs));
    setMatches({});
    setSelectedLeft(null);
  };

  const handleLeftClick = (id: string) => {
    if (disabled) return;
    if (selectedLeft === id) {
      setSelectedLeft(null);
    } else {
      setSelectedLeft(id);
    }
  };

  const handleRightClick = (rightId: string) => {
    if (disabled) return;
    if (selectedLeft) {
      // Connect selectedLeft with rightId
      setMatches((prev) => {
        const next = { ...prev };
        // If this rightId was used by another left, remove that old pair
        Object.keys(next).forEach((k) => {
          if (next[k] === rightId) delete next[k];
        });
        next[selectedLeft] = rightId;
        return next;
      });
      setSelectedLeft(null);
    } else {
      // If clicked without left selection, check if already paired and unpair
      const foundLeft = Object.keys(matches).find((k) => matches[k] === rightId);
      if (foundLeft) {
        setMatches((prev) => {
          const next = { ...prev };
          delete next[foundLeft];
          return next;
        });
      }
    }
  };

  const handleResetMatches = () => {
    if (disabled) return;
    setMatches({});
    setSelectedLeft(null);
  };

  const allMatched = pairs.length > 0 && Object.keys(matches).length === pairs.length;

  const handleCheck = () => {
    let isAllCorrect = true;
    for (const p of pairs) {
      if (matches[p.id] !== p.id) {
        isAllCorrect = false;
        break;
      }
    }
    onVerify(isAllCorrect, matches);
  };

  const getMatchedRight = (leftId: string) => {
    const rightId = matches[leftId];
    if (!rightId) return null;
    return pairs.find((p) => p.id === rightId);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-4">
        <span>
          Érintsd meg a bal oldali fogalmat, majd a hozzá tartozó jobb oldali párt!
        </span>
        <div className="flex items-center gap-2">
          {!disabled && (
            <button
              type="button"
              onClick={handleReshuffle}
              className="flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-800/60 px-2.5 py-1 rounded transition-colors"
              title="Jobb oldali reakciók és párok újrakeverése"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Újrakeverés</span>
            </button>
          )}
          {!disabled && Object.keys(matches).length > 0 && (
            <button
              type="button"
              onClick={handleResetMatches}
              className="flex items-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 bg-rose-950/40 hover:bg-rose-900/50 border border-rose-800/60 px-2.5 py-1 rounded transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Kijelölések törlése</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Column */}
        <div className="space-y-2.5">
          <h5 className="text-xs font-semibold uppercase tracking-wider text-teal-400 mb-2">
            Azonosítandó fogalmak (Koppints egyre)
          </h5>
          {pairs.map((item) => {
            const isSelected = selectedLeft === item.id;
            const pairedRight = getMatchedRight(item.id);

            return (
              <div
                key={item.id}
                onClick={() => handleLeftClick(item.id)}
                className={`p-3 rounded-lg border text-left cursor-pointer transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-teal-400 bg-teal-950/40 shadow-lg ring-1 ring-teal-400'
                    : pairedRight
                    ? 'border-sky-500/50 bg-slate-950/80 text-slate-100'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-200'
                } ${disabled ? 'cursor-default opacity-80' : ''}`}
              >
                <div>
                  <div className="font-semibold text-sm text-slate-100">{item.leftText}</div>
                  {item.leftSub && <div className="text-xs text-slate-400 mt-0.5">{item.leftSub}</div>}
                </div>
                {pairedRight ? (
                  <div className="flex items-center gap-1 text-xs font-mono font-bold text-sky-400 bg-sky-950/60 px-2 py-1 rounded border border-sky-800 shrink-0 ml-2">
                    <LinkIcon className="w-3 h-3" />
                    <span className="truncate max-w-[130px]">{pairedRight.rightText}</span>
                  </div>
                ) : (
                  <div className="text-xs text-slate-500 shrink-0 ml-2">Párosításra vár</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-2.5">
          <h5 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
            Lehetséges párok (Válaszd ki a megfelelőt)
          </h5>
          {shuffledRights.map((item) => {
            // is this right item currently paired?
            const isPairedWith = Object.keys(matches).find((k) => matches[k] === item.id);
            const pairedLeft = isPairedWith ? pairs.find((p) => p.id === isPairedWith) : null;

            return (
              <div
                key={item.id}
                onClick={() => handleRightClick(item.id)}
                className={`p-3 rounded-lg border text-left cursor-pointer transition-all flex items-center justify-between ${
                  isPairedWith
                    ? 'border-sky-500/50 bg-sky-950/20 text-slate-100'
                    : selectedLeft
                    ? 'border-teal-500/40 bg-slate-950 hover:bg-teal-950/20 hover:border-teal-400 text-slate-200'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-200'
                } ${disabled ? 'cursor-default opacity-80' : ''}`}
              >
                <div>
                  <div className="font-mono font-bold text-sm text-sky-300">{item.rightText}</div>
                  {item.rightSub && <div className="text-xs text-slate-400 mt-0.5">{item.rightSub}</div>}
                </div>
                {isPairedWith && (
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {pairedLeft && (
                      <span className="text-[11px] text-sky-300 bg-sky-950/70 border border-sky-800 px-2 py-0.5 rounded truncate max-w-[120px]">
                        {pairedLeft.leftText}
                      </span>
                    )}
                    <div className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
                      <Check className="w-3 h-3" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Verify Button */}
      {!disabled && (
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            disabled={!allMatched}
            onClick={handleCheck}
            className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-bold text-sm rounded-lg shadow transition-colors flex items-center gap-2"
          >
            <span>Párosítás ellenőrzése</span>
            <Check className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
