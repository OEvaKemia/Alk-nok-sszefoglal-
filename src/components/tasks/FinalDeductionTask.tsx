/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MoleculeSvg } from '../MoleculeSvg';
import { ShieldCheck, Sparkles, CheckCircle2, FileSearch } from 'lucide-react';

interface FinalDeductionTaskProps {
  clues: string[];
  candidates: {
    id: string;
    name: string;
    iupacName: string;
    formula: string;
    boilingPoint: string;
    chlorineProductsCount: number;
    hasQuaternaryCarbon: boolean;
    description: string;
    isTheTarget: boolean;
  }[];
  onVerify: (isCorrect: boolean, selectedId: string) => void;
  disabled?: boolean;
}

export const FinalDeductionTask: React.FC<FinalDeductionTaskProps> = ({
  clues,
  candidates,
  onVerify,
  disabled = false,
}) => {
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  const [shuffledCandidates, setShuffledCandidates] = useState(candidates);

  // Shuffle candidate order so the target is not always in the first position
  useEffect(() => {
    const copy = [...candidates];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledCandidates(copy);
  }, [candidates]);

  const handleSelect = (id: string) => {
    if (disabled) return;
    setSelectedCandidateId(id);
  };

  const handleConfirm = () => {
    if (!selectedCandidateId) return;
    const chosen = shuffledCandidates.find((c) => c.id === selectedCandidateId);
    if (!chosen) return;
    onVerify(chosen.isTheTarget, selectedCandidateId);
  };

  return (
    <div className="bg-slate-900/90 border border-amber-500/30 rounded-xl p-4 sm:p-6 my-4 shadow-xl">
      {/* Dossier Header */}
      <div className="flex items-center gap-2.5 mb-4 border-b border-slate-800 pb-3">
        <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <FileSearch className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-slate-100 text-base sm:text-lg">
            A Nyomozati Akták Szintézise: A Rejtélyes Minta Azonosítása
          </h4>
          <p className="text-xs text-slate-400">
            Következtesd ki az 5 összegyűjtött bizonyíték alapján, melyik szerkezet felel meg az adatoknak!
          </p>
        </div>
      </div>

      {/* 5 Forensic Clues Summary */}
      <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 mb-5 space-y-2">
        <h5 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Feltárt laboratóriumi bizonyítékok (5/5):</span>
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {clues.map((clue, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded border border-slate-800 text-slate-200"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>{clue}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Candidate Molecules Grid (Notice: Boiling point value is NOT given on the card, student must deduce it!) */}
      <div className="space-y-3">
        <h5 className="text-xs font-semibold text-teal-400 uppercase tracking-wider">
          Válaszd ki a laboratóriumi mintával azonosított szénhidrogént:
        </h5>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {shuffledCandidates.map((cand) => {
            const isSelected = selectedCandidateId === cand.id;

            return (
              <div
                key={cand.id}
                onClick={() => handleSelect(cand.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-amber-400 bg-amber-950/20 shadow-lg ring-1 ring-amber-400'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                } ${disabled ? 'cursor-default opacity-85' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-bold text-base text-slate-100">{cand.name}</div>
                      <div className="text-xs font-mono text-teal-400">{cand.formula}</div>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded font-mono text-slate-400 bg-slate-900 border border-slate-800">
                      IUPAC: {cand.iupacName}
                    </span>
                  </div>

                  {/* Molecular Visual Miniature */}
                  <div className="flex justify-center my-2">
                    {cand.id === 'cand_neopentane' && (
                      <MoleculeSvg type="neopentane" width={160} height={90} showLabels={false} />
                    )}
                    {cand.id === 'cand_pentane' && (
                      <MoleculeSvg type="pentane" width={160} height={80} showLabels={false} />
                    )}
                    {cand.id === 'cand_isopentane' && (
                      <MoleculeSvg type="isopentane" width={160} height={80} showLabels={false} />
                    )}
                    {cand.id === 'cand_isobutane' && (
                      <div className="text-center font-mono text-xs text-slate-500 py-6">
                        CH(CH₃)₃ (4 szénatomos izobután)
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 mt-2">{cand.description}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    Kvaterner C:{' '}
                    <strong className={cand.hasQuaternaryCarbon ? 'text-teal-400' : 'text-slate-500'}>
                      {cand.hasQuaternaryCarbon ? 'Van (4°)' : 'Nincs'}
                    </strong>
                  </span>
                  <span>
                    Monoklór-izomerek:{' '}
                    <strong className="text-amber-300">
                      {cand.chlorineProductsCount} féle
                    </strong>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action / Final Call Button */}
      {!disabled && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            disabled={!selectedCandidateId}
            onClick={handleConfirm}
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-teal-500 hover:from-amber-400 hover:to-teal-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-extrabold text-sm rounded-xl shadow-lg transition-all flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-slate-950" />
            <span>Dedukció jóváhagyása & Zárójelentés kiállítása</span>
          </button>
        </div>
      )}
    </div>
  );
};
