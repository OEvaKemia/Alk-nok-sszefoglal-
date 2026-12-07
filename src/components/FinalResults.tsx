import React from 'react';
import { FinalEvaluation, DetectiveAvatarId } from '../types/game';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import { Award, Printer, RotateCcw, CheckCircle2, AlertTriangle, Lightbulb, Sparkles, ShieldCheck } from 'lucide-react';

interface FinalResultsProps {
  evaluation: FinalEvaluation;
  characterAvatar?: DetectiveAvatarId;
  onRestart: () => void;
}

export const FinalResults: React.FC<FinalResultsProps> = ({ evaluation, characterAvatar = 'detective_trench', onRestart }) => {
  const handlePrint = () => {
    window.print();
  };

  const charInfo = DETECTIVE_AVATARS[characterAvatar] || DETECTIVE_AVATARS.detective_trench;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 animate-in fade-in">
      {/* Action buttons (hidden when printing) */}
      <div className="flex items-center justify-between gap-3 mb-6 no-print">
        <button
          type="button"
          onClick={onRestart}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Új játék indítása</span>
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold rounded-lg shadow-md transition-all flex items-center gap-2"
        >
          <Printer className="w-4 h-4" />
          <span>Eredménylap Nyomtatása / Mentés PDF-ként</span>
        </button>
      </div>

      {/* Printable Certificate / Dossier Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl print-card">
        {/* Certificate Header */}
        <div className="text-center border-b border-slate-800 pb-8 mb-8">
          <div className="flex justify-center mb-3">
            <div className="p-2 bg-slate-950 border border-slate-700 rounded-2xl shadow-inner">
              <DetectiveCharacter
                avatarId={characterAvatar}
                direction="down"
                size={72}
                isWalking={true}
              />
            </div>
          </div>

          <div className="font-mono text-xs uppercase tracking-widest text-teal-400 font-bold mb-1">
            HIVATALOS KÉMIAI DETEKTÍV ZÁRÓJELENTÉS
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-2">
            ALKÁN DETEKTÍV OKLEVÉL
          </h1>

          <p className="text-sm text-slate-400">
            A szerves kémiai kutatóintézet rejtélyének és a 2,2-dimetilpropán minta sikeres azonosításáért
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-4 bg-slate-950 p-3 sm:px-6 rounded-2xl border border-slate-800">
            <div>
              <span className="text-[11px] text-slate-500 uppercase tracking-wider block">Nyomozó</span>
              <strong className="text-base text-slate-100 font-bold">{evaluation.nickname} ({charInfo.name})</strong>
            </div>
            <div className="w-px h-8 bg-slate-800 hidden sm:block" />
            <div>
              <span className="text-[11px] text-slate-500 uppercase tracking-wider block">Elért pontszám</span>
              <strong className="text-base text-amber-300 font-mono font-bold">
                {evaluation.totalScore} / {evaluation.maxScore} pont ({evaluation.percentage}%)
              </strong>
            </div>
            <div className="w-px h-8 bg-slate-800 hidden sm:block" />
            <div>
              <span className="text-[11px] text-slate-500 uppercase tracking-wider block">Detektívrang</span>
              <strong className="text-base text-teal-300 font-bold">{evaluation.rankTitle}</strong>
            </div>
          </div>
        </div>

        {/* Rank & Motivation Message */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0 text-3xl">
            {evaluation.rankBadge}
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-100 mb-1">
              Fokozat: {evaluation.rankTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-2">
              {evaluation.rankDescription}
            </p>
            <p className="text-xs text-teal-300 font-medium italic">
              „{evaluation.motivationalMessage}”
            </p>
          </div>
        </div>

        {/* Mission Scores Breakdown */}
        <div className="mb-8">
          <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>Küldetésenkénti Eredmények (20 feladat összesítése):</span>
          </h3>

          <div className="space-y-3">
            {evaluation.missionsBreakdown.map((mb) => (
              <div
                key={mb.missionId}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-sm text-slate-100">{mb.title}</span>
                    <span className="font-mono text-xs font-bold text-amber-300">
                      {mb.score} / {mb.maxScore} pont ({mb.percentage}%)
                    </span>
                  </div>

                  {/* Score Bar */}
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        mb.percentage >= 75
                          ? 'bg-emerald-400'
                          : mb.percentage >= 50
                          ? 'bg-teal-400'
                          : 'bg-rose-400'
                      }`}
                      style={{ width: `${mb.percentage}%` }}
                    />
                  </div>

                  <p className="text-xs text-slate-400 mt-2">{mb.topicAdvice}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths and Growth Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
          {/* Strengths */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Erősségek a nyomozásban:</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {evaluation.strengths.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Growth Areas */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Fejlesztendő területek & javaslatok:</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {evaluation.areasToImprove.map((a, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Targeted Pedagogical Recommendations */}
        {evaluation.pedagogicalAdvice.length > 0 && (
          <div className="bg-teal-950/20 border border-teal-500/30 rounded-xl p-5 mb-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-2.5 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-teal-400" />
              <span>Személyre szabott tanulási útmutató:</span>
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
              {evaluation.pedagogicalAdvice.map((adv, idx) => (
                <p key={idx} className="flex items-start gap-2">
                  <span className="text-teal-400">→</span>
                  <span>{adv}</span>
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Footer Stamp and Date */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-500">
          <span>Kelt: {evaluation.finishedDate}</span>
          <span className="font-mono text-teal-400/80">Kutatólaboratóriumi Tanúsítvány · 10. Osztály</span>
        </div>
      </div>
    </div>
  );
};
