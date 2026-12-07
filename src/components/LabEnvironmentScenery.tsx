/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame, Snowflake, Cpu, Layers, Sparkles, Beaker, ShieldAlert } from 'lucide-react';

interface LabEnvironmentSceneryProps {
  missionId: number;
  className?: string;
}

export const LabEnvironmentScenery: React.FC<LabEnvironmentSceneryProps> = ({
  missionId,
  className = '',
}) => {
  // MISSION 1: Molecular Structure & Homologous Series Analysis
  if (missionId === 1) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-sky-500/30 bg-gradient-to-b from-slate-900 via-sky-950/40 to-slate-950 p-4 sm:p-5 shadow-lg ${className}`}>
        <div className="absolute top-0 right-1/4 w-72 h-24 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 shadow-inner">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 uppercase tracking-wider">
                  1. KUTATÁSI ÁLLOMÁS
                </span>
                <span className="text-[11px] text-sky-400 font-mono">Alkánok Homológ Sora & Gőzsűrűség</span>
              </div>
              <h3 className="font-bold text-base sm:text-lg text-slate-100 mt-0.5">
                Szerkezet, Összetétel-meghatározás és Nómenklatúra
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-sky-300 bg-slate-950/70 px-3 py-1.5 rounded-lg border border-sky-900/60">
            <Beaker className="w-4 h-4 text-sky-400" />
            <span>Elemanalízis: CₙH₂ₙ₊₂</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-sky-900/40 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3 overflow-x-auto py-0.5">
            <span className="text-sky-300 font-bold">d(O₂) = 2,25 ➔ M = 72 g/mol</span>
            <span className="text-slate-600">|</span>
            <span className="text-teal-400">14n + 2 = 72 ➔ n = 5 (C₅H₁₂)</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-sky-400">
            <span className="w-2 h-2 rounded-full bg-sky-400" />
            <span>Műszerek üzemkészek</span>
          </div>
        </div>
      </div>
    );
  }

  // MISSION 2: Constitutional Isomerism & Carbon Skeleton Spectroscopy
  if (missionId === 2) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900 via-teal-950/40 to-slate-950 p-4 sm:p-5 shadow-lg ${className}`}>
        <div className="absolute top-0 right-1/4 w-72 h-24 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300 shadow-inner">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30 uppercase tracking-wider">
                  2. KUTATÁSI ÁLLOMÁS
                </span>
                <span className="text-[11px] text-teal-400 font-mono">Szénatom-rendűség és izoméria</span>
              </div>
              <h3 className="font-bold text-base sm:text-lg text-slate-100 mt-0.5">
                Konstitúciós Izoméria és Szénváz-Analízis
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-teal-300 bg-slate-950/70 px-3 py-1.5 rounded-lg border border-teal-900/60">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>Szénatomok rendűsége: 1°, 2°, 3°, 4°</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-teal-900/40 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3 overflow-x-auto py-0.5">
            <span className="text-teal-300">n-pentán: 2 primer, 3 szekunder C</span>
            <span className="text-slate-600">·</span>
            <span className="text-teal-300">2-metilbután: 3 primer, 1 szekunder, 1 tercier C</span>
            <span className="text-slate-600">·</span>
            <span className="text-amber-400 font-bold">izooktán: 1 kvaterner, 1 tercier, 1 szekunder, 5 primer C!</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-teal-400">
            <span className="w-2 h-2 rounded-full bg-teal-400" />
            <span>Szerkezeti azonosítás aktív</span>
          </div>
        </div>
      </div>
    );
  }

  // MISSION 3: Phase Transitions, London Forces & Crystal Lattice
  if (missionId === 3) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-slate-900 via-cyan-950/40 to-slate-950 p-4 sm:p-5 shadow-lg ${className}`}>
        <div className="absolute top-0 right-1/4 w-72 h-24 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-inner">
              <Snowflake className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
                  3. KUTATÁSI ÁLLOMÁS
                </span>
                <span className="text-[11px] text-cyan-400 font-mono">Fázisegyensúly & Kohézió</span>
              </div>
              <h3 className="font-bold text-base sm:text-lg text-slate-100 mt-0.5">
                Forráspont, Olvadáspont és Kristályrács-energia
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 bg-slate-950/70 px-3 py-1.5 rounded-lg border border-cyan-900/60">
            <span className="text-amber-400 font-bold">fp: +9,5 °C · op: -16,6 °C</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-cyan-900/40 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3 overflow-x-auto py-0.5">
            <span className="text-cyan-400">Gömbszerű alak ➔ kis felület ➔ gyenge London-erők</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300">Szoros kristályrács ➔ magas op. (-16,6 °C)</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>Kriogram kalibrálva</span>
          </div>
        </div>
      </div>
    );
  }

  // MISSION 4: Reaction Kinetics, Halogenation & Pyrolysis
  if (missionId === 4) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-b from-slate-900 via-amber-950/40 to-slate-950 p-4 sm:p-5 shadow-lg ${className}`}>
        <div className="absolute top-0 right-1/4 w-72 h-24 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-inner">
              <Flame className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
                  4. KUTATÁSI ÁLLOMÁS
                </span>
                <span className="text-[11px] text-amber-400 font-mono">Fotokémiai és Termikus Reakciók</span>
              </div>
              <h3 className="font-bold text-base sm:text-lg text-slate-100 mt-0.5">
                Gyökös Szubsztitúció, Égés és Krakkolás
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-amber-300 bg-slate-950/70 px-3 py-1.5 rounded-lg border border-amber-900/60">
            <span className="text-amber-400 font-bold">UV-klórozás: 100% 1-klór-származék</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-amber-900/40 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3 overflow-x-auto py-0.5">
            <span className="text-amber-300">C₃H₈ + 5 O₂ ➔ 3 CO₂ + 4 H₂O</span>
            <span className="text-slate-600">|</span>
            <span className="text-orange-400">12 ekvivalens primer H</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Reakciófülke védve</span>
          </div>
        </div>
      </div>
    );
  }

  // MISSION 5: Industrial Refining & Final Analytical Deduction
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-slate-900 via-emerald-950/40 to-slate-950 p-4 sm:p-5 shadow-lg ${className}`}>
      <div className="absolute top-0 right-1/4 w-72 h-24 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shadow-inner">
            <ShieldAlert className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                5. KUTATÁSI ÁLLOMÁS
              </span>
              <span className="text-[11px] text-amber-400 font-mono">Petrolkémia & Szintézis</span>
            </div>
            <h3 className="font-bold text-base sm:text-lg text-slate-100 mt-0.5">
              Ipari Folyamatok és a Minta Dedukciója
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 bg-slate-950/70 px-3 py-1.5 rounded-lg border border-emerald-900/60">
          <span className="text-amber-300 font-bold">5/5 bizonyíték: C(CH₃)₄ azonosítva</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-emerald-900/40 flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <div className="flex items-center gap-3 overflow-x-auto py-0.5">
          <span className="text-emerald-300">Frakcionált Desztilláció (fp. szerinti rend)</span>
          <span className="text-slate-600">➔</span>
          <span className="text-amber-400 font-bold">2,2-dimetilpropán (neopentán)</span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Elemzés lezárva</span>
        </div>
      </div>
    </div>
  );
};
