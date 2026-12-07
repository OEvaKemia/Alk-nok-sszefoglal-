/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Plus, Minus, ArrowRight } from 'lucide-react';

interface EquationBalancerProps {
  onVerify: (isCorrect: boolean, coeffs: number[]) => void;
  disabled?: boolean;
}

export const EquationBalancer: React.FC<EquationBalancerProps> = ({ onVerify, disabled = false }) => {
  // a * C3H8 + b * O2 -> c * CO2 + d * H2O
  const [coeffA, setCoeffA] = useState(1);
  const [coeffB, setCoeffB] = useState(1);
  const [coeffC, setCoeffC] = useState(1);
  const [coeffD, setCoeffD] = useState(1);

  // Carbon count: Left: 3 * a; Right: 1 * c
  const leftC = 3 * coeffA;
  const rightC = 1 * coeffC;
  const isCBalanced = leftC === rightC;

  // Hydrogen count: Left: 8 * a; Right: 2 * d
  const leftH = 8 * coeffA;
  const rightH = 2 * coeffD;
  const isHBalanced = leftH === rightH;

  // Oxygen count: Left: 2 * b; Right: 2 * c + 1 * d
  const leftO = 2 * coeffB;
  const rightO = 2 * coeffC + 1 * coeffD;
  const isOBalanced = leftO === rightO;

  const isAllBalanced = isCBalanced && isHBalanced && isOBalanced && coeffA === 1 && coeffB === 5 && coeffC === 3 && coeffD === 4;

  const handleCheck = () => {
    onVerify(isAllBalanced, [coeffA, coeffB, coeffC, coeffD]);
  };

  const renderStepper = (val: number, setVal: (n: number) => void, label: string) => (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg p-1">
        <button
          type="button"
          disabled={disabled || val <= 1}
          onClick={() => setVal(Math.max(1, val - 1))}
          className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-md bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
          aria-label={`Csökkentés ${label}`}
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-7 text-center font-mono font-bold text-base text-amber-400">{val}</span>
        <button
          type="button"
          disabled={disabled || val >= 12}
          onClick={() => setVal(Math.min(12, val + 1))}
          className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-md bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
          aria-label={`Növelés ${label}`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 sm:p-5 my-4">
      <div className="text-xs text-slate-400 mb-3 flex flex-wrap items-center justify-between gap-1">
        <span>Állítsd be az együtthatókat a gombokkal:</span>
        <span className="font-mono text-teal-400 font-bold">1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O</span>
      </div>

      {/* Interactive Chemical Equation Line */}
      <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 sm:p-4 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-slate-100 font-sans text-sm sm:text-base">
          {/* Reactant 1: C3H8 */}
          <div className="flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800 shrink-0">
            {renderStepper(coeffA, setCoeffA, 'Propán együttható')}
            <span className="font-mono font-semibold text-sky-300">C₃H₈</span>
          </div>

          <span className="text-xl font-bold text-slate-500">+</span>

          {/* Reactant 2: O2 */}
          <div className="flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800 shrink-0">
            {renderStepper(coeffB, setCoeffB, 'Oxigén együttható')}
            <span className="font-mono font-semibold text-rose-300">O₂</span>
          </div>

          <ArrowRight className="w-5 h-5 text-teal-400 mx-1 shrink-0" />

          {/* Product 1: CO2 */}
          <div className="flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800 shrink-0">
            {renderStepper(coeffC, setCoeffC, 'Szén-dioxid együttható')}
            <span className="font-mono font-semibold text-amber-300">CO₂</span>
          </div>

          <span className="text-xl font-bold text-slate-500">+</span>

          {/* Product 2: H2O */}
          <div className="flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800 shrink-0">
            {renderStepper(coeffD, setCoeffD, 'Víz együttható')}
            <span className="font-mono font-semibold text-teal-300">H₂O</span>
          </div>
        </div>
      </div>

      {/* Atom Balance Monitors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mt-4">
        {/* Carbon balance */}
        <div
          className={`p-2.5 rounded-lg border text-xs flex flex-col items-center justify-center text-center transition-all ${
            isCBalanced
              ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-1 font-semibold mb-1">
            {isCBalanced ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <AlertCircle className="w-3.5 h-3.5 text-rose-400" />}
            <span>Szén (C) mérleg</span>
          </div>
          <span className="font-mono font-semibold">
            Bal: {leftC} C ↔ Jobb: {rightC} C
          </span>
          <span className="text-[10px] opacity-80 mt-0.5">
            {isCBalanced ? 'Kiegyenlítve!' : `Hiány: ${Math.abs(leftC - rightC)}`}
          </span>
        </div>

        {/* Hydrogen balance */}
        <div
          className={`p-2.5 rounded-lg border text-xs flex flex-col items-center justify-center text-center transition-all ${
            isHBalanced
              ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-1 font-semibold mb-1">
            {isHBalanced ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <AlertCircle className="w-3.5 h-3.5 text-rose-400" />}
            <span>Hidrogén (H) mérleg</span>
          </div>
          <span className="font-mono font-semibold">
            Bal: {leftH} H ↔ Jobb: {rightH} H
          </span>
          <span className="text-[10px] opacity-80 mt-0.5">
            {isHBalanced ? 'Kiegyenlítve!' : `Hiány: ${Math.abs(leftH - rightH)}`}
          </span>
        </div>

        {/* Oxygen balance */}
        <div
          className={`p-2.5 rounded-lg border text-xs flex flex-col items-center justify-center text-center transition-all ${
            isOBalanced
              ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-1 font-semibold mb-1">
            {isOBalanced ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <AlertCircle className="w-3.5 h-3.5 text-rose-400" />}
            <span>Oxigén (O) mérleg</span>
          </div>
          <span className="font-mono font-semibold">
            Bal: {leftO} O ↔ Jobb: {rightO} O
          </span>
          <span className="text-[10px] opacity-80 mt-0.5">
            {isOBalanced ? 'Kiegyenlítve!' : `Hiány: ${Math.abs(leftO - rightO)}`}
          </span>
        </div>
      </div>

      {/* Verify Button */}
      {!disabled && (
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={handleCheck}
            className="w-full sm:w-auto px-5 py-3 sm:py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm rounded-lg shadow transition-colors flex items-center justify-center gap-2"
          >
            <span>Egyenlet ellenőrzése</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
