/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MISSIONS_DATA } from '../data/missionsData';
import { X, ShieldCheck, Lock, Award, FileText } from 'lucide-react';

interface EvidenceDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedMissions: number[];
}

export const EvidenceDossierModal: React.FC<EvidenceDossierModalProps> = ({
  isOpen,
  onClose,
  unlockedMissions,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">Nyomozati Dosszié – Laboratóriumi Bizonyítékok</h3>
              <p className="text-xs text-slate-400">
                {unlockedMissions.length} / 5 bűnügyi és kémiai bizonyíték feloldva
              </p>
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

        {/* Content list */}
        <div className="p-5 overflow-y-auto space-y-3.5">
          {MISSIONS_DATA.map((mission) => {
            const isUnlocked = unlockedMissions.includes(mission.id);

            return (
              <div
                key={mission.id}
                className={`p-4 rounded-xl border transition-all ${
                  isUnlocked
                    ? 'bg-slate-950 border-amber-500/30 text-slate-100'
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-400 opacity-70'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isUnlocked
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isUnlocked ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                          {mission.id}. Küldetés záloga
                        </span>
                        {isUnlocked && (
                          <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                            {mission.evidenceBadge}
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-sm text-slate-100 mt-1">{mission.evidenceName}</h4>
                      <p className="text-xs text-slate-300 mt-1">
                        {isUnlocked ? mission.evidenceSummary : 'Teljesítsd a küldetést a bizonyíték feloldásához!'}
                      </p>
                      {isUnlocked && (
                        <div className="mt-2.5 p-2.5 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400 leading-relaxed font-sans">
                          {mission.evidenceDetail}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors"
          >
            Dosszié bezárása
          </button>
        </div>
      </div>
    </div>
  );
};
