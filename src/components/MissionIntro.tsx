/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mission } from '../types/game';
import { Shield, Sparkles, ArrowRight, Award } from 'lucide-react';

interface MissionIntroProps {
  mission: Mission;
  onStartMission: () => void;
}

export const MissionIntro: React.FC<MissionIntroProps> = ({ mission, onStartMission }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl max-w-3xl mx-auto my-6 text-center animate-in fade-in">
      <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 mx-auto mb-4">
        <Shield className="w-7 h-7" />
      </div>

      <div className="inline-block font-mono text-xs font-bold uppercase tracking-wider text-teal-400 px-3 py-1 rounded-full bg-teal-950/60 border border-teal-800/80 mb-2">
        {mission.id}. Küldetés Aktája
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mb-2">{mission.title}</h2>
      <p className="text-sm text-teal-300 font-medium mb-4">{mission.subtitle}</p>

      <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-4 sm:p-5 text-left text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-sans">
        <h4 className="font-bold text-slate-200 text-xs uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Nyomozati helyzetjelentés:</span>
        </h4>
        <p>{mission.caseDescription}</p>
      </div>

      <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-3.5 mb-6 text-left flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
          <Award className="w-5 h-5" />
        </div>
        <div className="text-xs">
          <span className="text-amber-400 font-semibold block">Megszerezhető bizonyíték:</span>
          <span className="text-slate-200 font-medium">{mission.evidenceName}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onStartMission}
        className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg transition-all inline-flex items-center gap-2"
      >
        <span>Küldetés indítása</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
