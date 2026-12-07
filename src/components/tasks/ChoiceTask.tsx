/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ChoiceOption } from '../../types/game';
import { MoleculeSvg } from '../MoleculeSvg';
import { Check, CheckCircle2 } from 'lucide-react';

interface ChoiceTaskProps {
  question?: string;
  options: ChoiceOption[];
  visualType?: 'pentane_isomers' | 'methane_chlorination' | 'cracking' | 'quaternary_carbon' | 'fractional_distillation';
  onVerify: (isCorrect: boolean, selectedOptionId: string) => void;
  disabled?: boolean;
}

export const ChoiceTask: React.FC<ChoiceTaskProps> = ({
  question,
  options,
  visualType,
  onVerify,
  disabled = false,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<ChoiceOption[]>([]);

  // Shuffle options whenever options prop changes, so A is NOT always correct!
  useEffect(() => {
    const copy = [...options];
    // Fisher-Yates shuffle with deterministic randomness
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledOptions(copy);
    setSelectedId(null);
  }, [options]);

  const handleSelect = (id: string) => {
    if (disabled) return;
    setSelectedId(id);
  };

  const handleSubmit = () => {
    if (!selectedId) return;
    const chosen = shuffledOptions.find((o) => o.id === selectedId);
    if (!chosen) return;
    onVerify(chosen.isCorrect, selectedId);
  };

  const letters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 my-4">
      {/* Optional Visual Diagram Header */}
      {visualType === 'pentane_isomers' && (
        <div className="mb-4 p-3 bg-slate-950 border border-slate-800 rounded-lg">
          <div className="text-xs text-teal-400 font-semibold mb-2 text-center uppercase tracking-wider">
            A pentán (C₅H₁₂) konstitúciós izomerjeinek szerkezeti modellje
          </div>
          <div className="flex flex-wrap items-center justify-around gap-2">
            <div className="flex flex-col items-center">
              <span className="text-[11px] text-slate-400 mb-1">n-pentán</span>
              <MoleculeSvg type="pentane" width={150} height={80} showLabels={false} />
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[11px] text-slate-400 mb-1">2-metilbután</span>
              <MoleculeSvg type="isopentane" width={150} height={80} showLabels={false} />
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[11px] text-slate-400 mb-1">2,2-dimetilpropán</span>
              <MoleculeSvg type="neopentane" width={150} height={80} showLabels={false} />
            </div>
          </div>
        </div>
      )}

      {visualType === 'quaternary_carbon' && (
        <div className="mb-4 p-3 bg-slate-950 border border-slate-800 rounded-lg flex flex-col items-center">
          <div className="text-xs text-amber-400 font-semibold mb-2 text-center uppercase tracking-wider">
            A négy metilcsoport által körülvett kvaterner szénatom (4°)
          </div>
          <MoleculeSvg type="quaternary_highlight" width={220} height={120} showLabels={false} />
        </div>
      )}

      {question && (
        <h5 className="text-sm sm:text-base font-semibold text-slate-100 mb-4 leading-relaxed">
          {question}
        </h5>
      )}

      {/* Randomized Options List */}
      <div className="space-y-2.5">
        {shuffledOptions.map((option, idx) => {
          const isSelected = selectedId === option.id;
          const letter = letters[idx] || `${idx + 1}`;

          return (
            <div
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all flex items-start gap-3 ${
                isSelected
                  ? 'border-teal-400 bg-teal-950/30 text-slate-100 ring-1 ring-teal-400'
                  : 'border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-200'
              } ${disabled ? 'cursor-default opacity-85' : ''}`}
            >
              <div
                className={`w-6 h-6 rounded-md font-mono text-xs font-bold border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isSelected
                    ? 'border-teal-400 bg-teal-500 text-slate-950'
                    : 'border-slate-700 bg-slate-900 text-teal-400'
                }`}
              >
                {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : letter}
              </div>

              <div className="flex-1">
                <div className="font-medium text-sm text-slate-100">{option.text}</div>
                {option.subtext && (
                  <div className="text-xs text-slate-400 mt-1 font-mono">{option.subtext}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!disabled && (
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            disabled={!selectedId}
            onClick={handleSubmit}
            className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-bold text-sm rounded-lg shadow transition-colors flex items-center gap-2"
          >
            <span>Válasz rögzítése</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
