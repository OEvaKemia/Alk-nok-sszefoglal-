/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, BookOpen, Atom, Flame, ListOrdered, Sparkles } from 'lucide-react';

interface ChemistryReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChemistryReferenceModal: React.FC<ChemistryReferenceModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'homologues' | 'iupac' | 'isomers' | 'reactions'>('homologues');

  if (!isOpen) return null;

  const homologues = [
    { n: 1, name: 'Metán', formula: 'CH₄', state: 'Gáz', bp: '-161,5 °C', use: 'Földgáz fő része' },
    { n: 2, name: 'Etán', formula: 'C₂H₆', state: 'Gáz', bp: '-88,6 °C', use: 'Etilén-gyártás alapanyaga' },
    { n: 3, name: 'Propán', formula: 'C₃H₈', state: 'Gáz', bp: '-42,1 °C', use: 'PB-gáz palackokban' },
    { n: 4, name: 'Bután', formula: 'C₄H₁₀', state: 'Gáz', bp: '-0,5 °C', use: 'Öngyújtótöltő, PB-gáz' },
    { n: 5, name: 'Pentán', formula: 'C₅H₁₂', state: 'Folyadék', bp: '+36,1 °C', use: 'Habosító ágens, oldószer' },
    { n: 6, name: 'Hexán', formula: 'C₆H₁₄', state: 'Folyadék', bp: '+68,7 °C', use: 'Növényolaj-extraháló' },
    { n: 7, name: 'Heptán', formula: 'C₇H₁₆', state: 'Folyadék', bp: '+98,4 °C', use: 'Oktánszám 0 etalon' },
    { n: 8, name: 'Oktán', formula: 'C₈H₁₈', state: 'Folyadék', bp: '+125,6 °C', use: 'Benzin komponens' },
    { n: 9, name: 'Nonán', formula: 'C₉H₂₀', state: 'Folyadék', bp: '+150,8 °C', use: 'Kerozin komponens' },
    { n: 10, name: 'Dekán', formula: 'C₁₀H₂₂', state: 'Folyadék', bp: '+174,1 °C', use: 'Dízel komponens' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">Kémiai Kisokos – Alkánok Kézikönyve</h3>
              <p className="text-xs text-slate-400">10. osztályos elméleti és nómenklatúrai gyorstár</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            aria-label="Bezárás"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950 px-4 gap-1 overflow-x-auto text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('homologues')}
            className={`px-3 py-2.5 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'homologues'
                ? 'border-teal-400 text-teal-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Homológsor (C₁–C₁₀)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('iupac')}
            className={`px-3 py-2.5 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'iupac'
                ? 'border-teal-400 text-teal-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            IUPAC Elnevezés
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('isomers')}
            className={`px-3 py-2.5 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'isomers'
                ? 'border-teal-400 text-teal-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Izoméria & Forráspont
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reactions')}
            className={`px-3 py-2.5 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'reactions'
                ? 'border-teal-400 text-teal-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Kémiai Reakciók
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-200">
          {/* TAB 1: HOMOLOGUES */}
          {activeTab === 'homologues' && (
            <div className="space-y-3">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-teal-400 font-semibold">Általános képlet:</span>{' '}
                <span className="font-mono text-amber-300 font-bold">CₙH₂ₙ₊₂</span> · Homológ differencia:{' '}
                <span className="font-mono text-sky-300">–CH₂–</span> (metiléncsoport, M = 14 g/mol).
              </div>
              <div className="overflow-x-auto border border-slate-800 rounded-lg">
                <table className="w-full text-left text-xs border-collapse font-sans">
                  <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800">
                    <tr>
                      <th className="py-2.5 px-3">n</th>
                      <th className="py-2.5 px-3">Név</th>
                      <th className="py-2.5 px-3 font-mono">Összegképlet</th>
                      <th className="py-2.5 px-3">Halmazállapot (20 °C)</th>
                      <th className="py-2.5 px-3 font-mono">Forráspont</th>
                      <th className="py-2.5 px-3">Gyakorlati jelentőség</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 bg-slate-900/60">
                    {homologues.map((h) => (
                      <tr key={h.n} className="hover:bg-slate-800/40">
                        <td className="py-2 px-3 font-mono text-slate-400">{h.n}</td>
                        <td className="py-2 px-3 font-bold text-slate-100">{h.name}</td>
                        <td className="py-2 px-3 font-mono text-teal-300 font-semibold">{h.formula}</td>
                        <td className="py-2 px-3">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${
                              h.state === 'Gáz'
                                ? 'bg-amber-500/10 text-amber-300'
                                : 'bg-sky-500/10 text-sky-300'
                            }`}
                          >
                            {h.state}
                          </span>
                        </td>
                        <td className="py-2 px-3 font-mono text-slate-300">{h.bp}</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">{h.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: IUPAC */}
          {activeTab === 'iupac' && (
            <div className="space-y-3">
              <h4 className="font-bold text-teal-400 text-sm">IUPAC Nómenklatúra 4 Aranyszabálya:</h4>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 leading-relaxed">
                <li>
                  <strong className="text-slate-100">1. A leghosszabb szénlánc kiválasztása:</strong> Ez határozza meg
                  az alaplánc nevét (pl. 5 szénatom egymás után kötve = pentán). Vigyázat: a lánc a papíron „kanyarodhat” is!
                </li>
                <li>
                  <strong className="text-slate-100">2. A szénlánc számozása:</strong> Arról a végéről kezdjük a
                  számozást, amelyikhez közelebb esik az elágazás (hogy az elágazások a lehető legkisebb helyzetszámokat
                  kapják).
                </li>
                <li>
                  <strong className="text-slate-100">3. Oldalláncok (alkilcsoportok) megnevezése:</strong> A metil
                  (–CH₃), etil (–CH₂CH₃) csoportok helyzetszámát kötőjellel írjuk a csoport neve elé. Ha azonos csoport
                  többször fordul elő: di-, tri-, tetra- előtagot használunk (pl. 2,2-dimetil...).
                </li>
                <li>
                  <strong className="text-slate-100">4. Betűrend és írásmód:</strong> A különböző alkilcsoportokat
                  ábécésorrendben soroljuk fel (az elágazások száma, di-, tri- nem számít az ábécében). Számok között
                  vessző, szám és betű között kötőjel áll.
                </li>
              </ol>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-sky-300">
                Példa: 2,2-dimetilpropán (alaplánc: propán [3C], a 2-es szénen 2 db metilcsoport).
              </div>
            </div>
          )}

          {/* TAB 3: ISOMERS & BOILING POINT */}
          {activeTab === 'isomers' && (
            <div className="space-y-3">
              <h4 className="font-bold text-teal-400 text-sm">Konstitúciós izoméria és Szénatomok rendűsége:</h4>
              <p className="text-slate-300 leading-relaxed text-xs">
                A konstitúciós izomerek összegképlete azonos, de az atomok kapcsolódási sorrendje eltérő.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-slate-100">Primer (1°) C</div>
                  <div className="text-slate-400 text-[11px] mt-1">1 másik C-hez kötődik</div>
                </div>
                <div className="p-2.5 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-slate-100">Szekunder (2°) C</div>
                  <div className="text-slate-400 text-[11px] mt-1">2 másik C-hez kötődik</div>
                </div>
                <div className="p-2.5 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-slate-100">Tercier (3°) C</div>
                  <div className="text-slate-400 text-[11px] mt-1">3 másik C-hez kötődik</div>
                </div>
                <div className="p-2.5 bg-slate-950 rounded border border-amber-500/40 bg-amber-950/10">
                  <div className="font-bold text-amber-300">Kvaterner (4°) C</div>
                  <div className="text-slate-400 text-[11px] mt-1">4 másik C-hez kötődik (pl. neopentán közepe!)</div>
                </div>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 space-y-1">
                <strong className="text-amber-400 block">Miért alacsonyabb az elágazó alkán forráspontja?</strong>
                <p>
                  Az alkánok apolárisak, molekuláik között gyenge London-féle diszperziós erők hatnak. Az elágazó,
                  gömbszerű molekulák (pl. neopentán) külső felülete jóval kisebb, mint az elnyúlt láncé (n-pentán). A
                  kisebb felület miatt gyengébb a másodrendű vonzás, így jóval kevesebb hőenergia kell a szétszakításukhoz!
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: REACTIONS */}
          {activeTab === 'reactions' && (
            <div className="space-y-3">
              <h4 className="font-bold text-teal-400 text-sm">Az alkánok legfőbb kémiai reakciói:</h4>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-rose-300 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>1. Tökéletes égés (exoterm oxidáció)</span>
                  </div>
                  <p className="font-mono text-slate-300 mt-1">
                    CₙH₂ₙ₊₂ + [(3n+1)/2] O₂ → n CO₂ + (n+1) H₂O + Q
                  </p>
                </div>
                <div className="p-3 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-sky-300 flex items-center gap-1.5">
                    <Atom className="w-3.5 h-3.5" />
                    <span>2. Gyökös szubsztitúció halogénekkel (hν vagy 250–400 °C)</span>
                  </div>
                  <p className="font-mono text-slate-300 mt-1">
                    CH₄ + Cl₂ → CH₃Cl + HCl (majd CH₂Cl₂, CHCl₃, CCl₄ láncreakcióban)
                  </p>
                </div>
                <div className="p-3 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>3. Termikus krakkolás (lánchasítás 500–700 °C-on)</span>
                  </div>
                  <p className="font-mono text-slate-300 mt-1">
                    C₁₀H₂₂ → C₅H₁₂ (alkán) + C₅H₁₀ (alkén)
                  </p>
                </div>
                <div className="p-3 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-teal-300 flex items-center gap-1.5">
                    <Atom className="w-3.5 h-3.5" />
                    <span>4. Izomerizáció (AlCl₃ / HCl katalizátor, 100 °C)</span>
                  </div>
                  <p className="font-mono text-slate-300 mt-1">
                    CH₃–CH₂–CH₂–CH₃ ⇌ CH₃–CH(CH₃)₂ (Oktánszámnövelés)
                  </p>
                </div>
                <div className="p-3 bg-slate-950 rounded border border-slate-800">
                  <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>5. Földgáz átalakítása (Szintézisgáz és Acetilén)</span>
                  </div>
                  <p className="font-mono text-slate-300 mt-1">
                    CH₄ + H₂O ➔ CO + 3 H₂ (Ni, 800 °C) · 2 CH₄ ➔ C₂H₂ + 3 H₂ (1500 °C)
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors"
          >
            Kisokos bezárása
          </button>
        </div>
      </div>
    </div>
  );
};
