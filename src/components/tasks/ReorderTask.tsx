/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ReorderItem } from '../../types/game';
import { ArrowUp, ArrowDown, Check, Shuffle } from 'lucide-react';

interface ReorderTaskProps {
  items: ReorderItem[];
  instruction?: string;
  onVerify: (isCorrect: boolean, orderedIds: string[]) => void;
  disabled?: boolean;
}

// Scrambles the items array so it is GUARANTEED not to be in the correct order initially
function scrambleItems(array: ReorderItem[]): ReorderItem[] {
  if (array.length <= 1) return [...array];

  let result = [...array];
  let isSorted = true;
  let attempts = 0;

  // Try shuffling up to 25 times until not in correct order
  while (isSorted && attempts < 25) {
    attempts++;
    result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    // Check how many items match their target position
    let matchedPositions = 0;
    for (let i = 0; i < result.length; i++) {
      if (result[i].correctIndex === i) {
        matchedPositions++;
      }
    }

    // Must have at least 2 items displaced; if all or almost all are in place, retry
    isSorted = matchedPositions >= result.length - 1;
  }

  // Fallback if random didn't scramble sufficiently: reverse or cycle
  if (isSorted) {
    result = [...array].reverse();
    if (result.length > 2 && result[0].correctIndex === 0) {
      const first = result.shift()!;
      result.push(first);
    }
  }

  return result;
}

export const ReorderTask: React.FC<ReorderTaskProps> = ({
  items,
  instruction,
  onVerify,
  disabled = false,
}) => {
  const [currentOrder, setCurrentOrder] = useState<ReorderItem[]>([]);

  // Shuffle on mount and whenever items change
  const doShuffle = useCallback(() => {
    if (disabled) return;
    const scrambled = scrambleItems(items);
    setCurrentOrder(scrambled);
  }, [items, disabled]);

  useEffect(() => {
    doShuffle();
  }, [doShuffle]);

  const handleMoveUp = (index: number) => {
    if (disabled || index <= 0) return;
    const next = [...currentOrder];
    const temp = next[index - 1];
    next[index - 1] = next[index];
    next[index] = temp;
    setCurrentOrder(next);
  };

  const handleMoveDown = (index: number) => {
    if (disabled || index >= currentOrder.length - 1) return;
    const next = [...currentOrder];
    const temp = next[index + 1];
    next[index + 1] = next[index];
    next[index] = temp;
    setCurrentOrder(next);
  };

  const handleCheck = () => {
    // Check if each item's current position matches its correctIndex
    let isCorrect = true;
    for (let i = 0; i < currentOrder.length; i++) {
      if (currentOrder[i].correctIndex !== i) {
        isCorrect = false;
        break;
      }
    }
    onVerify(isCorrect, currentOrder.map((it) => it.id));
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        {instruction ? (
          <span className="text-xs text-slate-300 font-medium">{instruction}</span>
        ) : (
          <span className="text-xs text-slate-400">Állítsd be a helyes sorrendet!</span>
        )}
        <div className="flex items-center gap-2">
          {!disabled && (
            <button
              type="button"
              onClick={doShuffle}
              className="px-2.5 py-1 text-xs font-semibold text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors flex items-center gap-1.5"
              title="Elemek összekeverése újra"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Összekeverés</span>
            </button>
          )}
          <span className="text-teal-400 font-mono text-[11px] bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/30">
            Mozgasd a nyilakkal
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {currentOrder.map((item, index) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 sm:gap-3 p-3 bg-slate-950 border border-slate-800 rounded-lg hover:border-slate-700 transition-all"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 text-teal-400 font-mono text-xs flex items-center justify-center font-bold shrink-0">
                {index + 1}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="font-semibold text-slate-100 text-xs sm:text-sm">{item.name}</span>
                  <span className="font-mono text-[11px] sm:text-xs text-sky-400 px-1.5 py-0.5 rounded bg-sky-950/40 border border-sky-800/60 shrink-0">
                    {item.formula}
                  </span>
                </div>
                {item.subValue && <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">{item.subValue}</div>}
              </div>
            </div>

            {!disabled && (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => handleMoveUp(index)}
                  className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 active:bg-teal-500 active:text-slate-950 text-slate-300 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-sm"
                  aria-label="Mozgatás felfelé"
                  title="Mozgatás felfelé"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={index === currentOrder.length - 1}
                  onClick={() => handleMoveDown(index)}
                  className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 active:bg-teal-500 active:text-slate-950 text-slate-300 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-sm"
                  aria-label="Mozgatás lefelé"
                  title="Mozgatás lefelé"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {!disabled && (
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={handleCheck}
            className="w-full sm:w-auto px-5 py-3 sm:py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm rounded-lg shadow transition-colors flex items-center justify-center gap-2"
          >
            <span>Sorrend ellenőrzése</span>
            <Check className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
