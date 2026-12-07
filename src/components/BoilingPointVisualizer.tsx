/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MoleculeSvg } from './MoleculeSvg';
import { Info, Flame, Thermometer } from 'lucide-react';

export const BoilingPointVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'pentane' | 'isopentane' | 'neopentane'>('all');

  const isomers = [
    {
      id: 'pentane',
      name: 'n-Pentán',
      iupac: 'Pentán',
      formula: 'CH₃–CH₂–CH₂–CH₂–CH₃',
      boilingPoint: 36.1,
      bpText: '+36,1 °C',
      meltingPoint: -129.7,
      mpText: '-129,7 °C',
      stateAt20C: 'Folyadék',
      shape: 'Kiterjedt egyenes lánc (hengerszerű)',
      contactArea: 'Nagy érintkezési felület',
      dispersionStrength: 'Erős másodrendű London-kölcsönhatások (fp: magas)',
      svgType: 'pentane' as const,
      color: 'border-sky-500/40 bg-sky-950/20 text-sky-400',
    },
    {
      id: 'isopentane',
      name: 'Izopentán',
      iupac: '2-metilbután',
      formula: 'CH₃–CH(CH₃)–CH₂–CH₃',
      boilingPoint: 27.8,
      bpText: '+27,8 °C',
      meltingPoint: -159.9,
      mpText: '-159,9 °C',
      stateAt20C: 'Folyadék',
      shape: 'Aszimmetrikus elágazó lánc',
      contactArea: 'Közepes érintkezési felület',
      dispersionStrength: 'Közepes diszperziós vonzóerők (legkisebb rácsenergia)',
      svgType: 'isopentane' as const,
      color: 'border-teal-500/40 bg-teal-950/20 text-teal-400',
    },
    {
      id: 'neopentane',
      name: 'Neopentán',
      iupac: '2,2-dimetilpropán',
      formula: 'C(CH₃)₄',
      boilingPoint: 9.5,
      bpText: '+9,5 °C',
      meltingPoint: -16.6,
      mpText: '-16,6 °C (kiemelkedően magas!)',
      stateAt20C: 'GÁZ (20 °C > 9,5 °C)',
      shape: 'Gömbszimmetrikus, tetraéderes',
      contactArea: 'Minimális felület folyadékban, szoros illeszkedés rácsban',
      dispersionStrength: 'Legkisebb fp (+9,5 °C), de legstabilabb rács (op: -16,6 °C)!',
      svgType: 'neopentane' as const,
      color: 'border-amber-500/40 bg-amber-950/20 text-amber-400',
    },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Thermometer className="w-5 h-5 text-teal-400" />
          <h4 className="font-semibold text-slate-100 text-sm sm:text-base">
            Molekulaalak és Forráspont – A C₅H₁₂ izomerek összehasonlítása
          </h4>
        </div>
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-2.5 py-1 rounded transition-colors ${
              activeTab === 'all' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Összes izomer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pentane')}
            className={`px-2 py-1 rounded transition-colors ${
              activeTab === 'pentane' ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            n-pentán
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('isopentane')}
            className={`px-2 py-1 rounded transition-colors ${
              activeTab === 'isopentane' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2-metilbután
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('neopentane')}
            className={`px-2 py-1 rounded transition-colors ${
              activeTab === 'neopentane' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            neopentán
          </button>
        </div>
      </div>

      {/* Thermometer / Boiling point visual comparison bar */}
      <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 sm:p-4 mb-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
          <span>0 °C</span>
          <span className="text-rose-400 font-semibold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
            Szobahőmérséklet határa: 20 °C
          </span>
          <span>40 °C</span>
        </div>
        
        {/* Scale bar */}
        <div className="relative w-full h-8 bg-slate-900 rounded-md border border-slate-800 overflow-hidden flex items-center">
          {/* 20C vertical line */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10"
            style={{ left: '50%' }}
            title="Szobahőmérséklet (20 °C)"
          />
          <div
            className="absolute top-1 text-[10px] text-rose-300 font-mono -translate-x-1/2 z-10 px-1 bg-slate-950/80 rounded"
            style={{ left: '50%' }}
          >
            20 °C
          </div>

          {/* Marker: Neopentane 9.5C */}
          <div
            className="absolute -translate-x-1/2 flex flex-col items-center z-20 group"
            style={{ left: `${(9.5 / 40) * 100}%` }}
          >
            <div className="w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-slate-950 shadow-md animate-pulse"></div>
            <span className="text-[10px] font-bold text-amber-300 font-mono mt-0.5 whitespace-nowrap bg-slate-900 px-1 rounded border border-amber-500/30">
              9,5 °C (Neopentán: GÁZ!)
            </span>
          </div>

          {/* Marker: Isopentane 27.8C */}
          <div
            className="absolute -translate-x-1/2 flex flex-col items-center z-20"
            style={{ left: `${(27.8 / 40) * 100}%` }}
          >
            <div className="w-3.5 h-3.5 rounded-full bg-teal-400 border-2 border-slate-950 shadow-md"></div>
            <span className="text-[10px] font-bold text-teal-300 font-mono mt-0.5 whitespace-nowrap bg-slate-900 px-1 rounded border border-teal-500/30">
              27,8 °C (Folyadék)
            </span>
          </div>

          {/* Marker: Pentane 36.1C */}
          <div
            className="absolute -translate-x-1/2 flex flex-col items-center z-20"
            style={{ left: `${(36.1 / 40) * 100}%` }}
          >
            <div className="w-3.5 h-3.5 rounded-full bg-sky-400 border-2 border-slate-950 shadow-md"></div>
            <span className="text-[10px] font-bold text-sky-300 font-mono mt-0.5 whitespace-nowrap bg-slate-900 px-1 rounded border border-sky-500/30">
              36,1 °C (Folyadék)
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Isomers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {isomers
          .filter((iso) => activeTab === 'all' || activeTab === iso.id)
          .map((iso) => (
            <div
              key={iso.id}
              className={`rounded-lg border p-3 flex flex-col justify-between transition-all ${iso.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-slate-100">{iso.name}</span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-950/80 border border-slate-800">
                    fp: {iso.bpText}
                  </span>
                </div>
                <div className="flex justify-center my-2">
                  <MoleculeSvg type={iso.svgType} width={180} height={95} showLabels={false} />
                </div>
                <div className="space-y-1 text-xs text-slate-300 mt-2 font-sans">
                  <p className="font-mono text-slate-400 text-[11px] truncate">{iso.formula}</p>
                  <p>
                    <span className="text-slate-400">Alak:</span> {iso.shape}
                  </p>
                  <p>
                    <span className="text-slate-400">Érintkezés:</span> {iso.contactArea}
                  </p>
                  <p>
                    <span className="text-slate-400">20 °C-on:</span>{' '}
                    <span className={iso.boilingPoint < 20 ? 'text-amber-400 font-bold' : 'text-teal-300'}>
                      {iso.stateAt20C}
                    </span>
                  </p>
                  <p>
                    <span className="text-slate-400">Olvadáspont (op):</span>{' '}
                    <span className="font-mono text-slate-200 font-semibold">{iso.mpText}</span>
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{iso.dispersionStrength}</span>
              </div>
            </div>
          ))}
      </div>

      {/* Educational Note */}
      <div className="mt-4 p-3 bg-slate-950/60 border border-slate-800/80 rounded-lg flex items-start gap-2.5 text-xs text-slate-300">
        <Info className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-teal-300">Kémiai kulcsszabály:</strong> Az alkánok forráspontját az apoláris molekulák
          közötti London-féle diszperziós vonzóerők szabják meg. Azonos moláris tömeg (C₅H₁₂, 72 g/mol) mellett minél
          elágazóbb és gömbszerűbb egy molekula, annál kisebb a felülete, így gyengébb a másodrendű kötődés. Ezért a
          neopentán forr a legkönnyebben (+9,5 °C)!
        </p>
      </div>
    </div>
  );
};
