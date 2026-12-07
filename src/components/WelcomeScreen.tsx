/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserGameState, DetectiveAvatarId } from '../types/game';
import { DetectiveCharacter, DETECTIVE_AVATARS } from './DetectiveCharacter';
import { Play, RotateCcw, Award, FlaskConical, Sparkles, BookOpen } from 'lucide-react';

interface WelcomeScreenProps {
  savedState: UserGameState | null;
  onStartNewGame: (nickname: string, avatarId: DetectiveAvatarId) => void;
  onResumeGame: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  savedState,
  onStartNewGame,
  onResumeGame,
}) => {
  const [nickname, setNickname] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<DetectiveAvatarId>('detective_trench');
  const [isNewGamePromptOpen, setIsNewGamePromptOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartNewGame(nickname, selectedAvatar);
  };

  const avatarsList: DetectiveAvatarId[] = ['detective_trench', 'dr_reaction', 'cyber_maya'];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 animate-in fade-in">
      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-semibold mb-3">
          <BookOpen className="w-4 h-4 text-teal-400" />
          <span>10. Osztályos Szerves Kémia Tantervi Program (Természettudományok profil)</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight leading-tight mb-2">
          ALKÁN DETEKTÍV
        </h1>
        <p className="text-base sm:text-xl font-bold text-teal-400 mb-3">
          A szénhidrogének rejtélye – Interaktív laboratóriumi nyomozás
        </p>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans max-w-xl mx-auto">
          Egy szerves kémiai kutatóintézet analitikai laboratóriumában összekeveredtek az alkánminták.
          Végezd el az 5 küldetés 20 elméleti és számításos vizsgálatát: elemanalízis, konstitúciós izoméria,
          forráspont-összefüggések, jellegzetes reakcióegyenletek és égésszámítások, és határozd meg a rejtélyes alkánt!
        </p>
      </div>

      {/* Main Start / Resume Card */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-8 max-w-xl mx-auto shadow-2xl mb-8">
        {/* If there is a saved game */}
        {savedState && !savedState.isGameFinished && !isNewGamePromptOpen ? (
          <div className="text-center space-y-4">
            <div className="flex justify-center mb-1">
              <div className="p-2 bg-slate-950 border border-slate-700 rounded-2xl shadow-inner">
                <DetectiveCharacter
                  avatarId={savedState.characterAvatar || 'detective_trench'}
                  direction="down"
                  size={64}
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-100">Folyamatban lévő vizsgálat található</h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Kutató: <strong className="text-teal-300">{savedState.nickname}</strong> · {savedState.currentMissionId}. küldetés · {Object.keys(savedState.taskScores).length} feladat lezárva
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResumeGame}
                className="w-full sm:w-auto px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Vizsgálat folytatása</span>
              </button>

              <button
                type="button"
                onClick={() => setIsNewGamePromptOpen(true)}
                className="w-full sm:w-auto px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Új vizsgálat kezdése</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* 1. Character Avatar Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Válassz laboratóriumi kutatót:</span>
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                {avatarsList.map((id) => {
                  const info = DETECTIVE_AVATARS[id];
                  const isSelected = selectedAvatar === id;

                  return (
                    <div
                      key={id}
                      onClick={() => setSelectedAvatar(id)}
                      className={`p-3 rounded-2xl border text-center cursor-pointer transition-all flex flex-col items-center justify-between ${
                        isSelected
                          ? 'border-teal-400 bg-teal-950/40 shadow-lg ring-2 ring-teal-400'
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                      }`}
                    >
                      <div className="my-1">
                        <DetectiveCharacter
                          avatarId={id}
                          direction="down"
                          size={48}
                          isWalking={isSelected}
                        />
                      </div>
                      <div className="mt-1">
                        <div className="font-extrabold text-xs text-slate-100">{info.name}</div>
                        <div className="text-[10px] text-teal-400 truncate max-w-[90px] mx-auto">
                          {info.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 p-2 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-slate-400 text-center font-sans">
                {DETECTIVE_AVATARS[selectedAvatar].desc}
              </div>
            </div>

            {/* 2. Nickname Input */}
            <div>
              <label htmlFor="nickname" className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                Kutatói azonosító / becenév
              </label>
              <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Pl. VegyészDetektív, AlkánKutató..."
                maxLength={25}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
                autoFocus
              />
            </div>

            {/* Start CTA */}
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-400 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Belépés a Laboratóriumi Vizsgálatba</span>
            </button>

            {isNewGamePromptOpen && savedState && (
              <button
                type="button"
                onClick={() => setIsNewGamePromptOpen(false)}
                className="w-full text-center text-xs text-slate-400 hover:text-slate-200 mt-2"
              >
                Mégis a korábbi játékot folytatom
              </button>
            )}
          </form>
        )}
      </div>

      {/* 5 Missions & Laboratory Research Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <div className="bg-slate-900/80 border border-sky-500/20 rounded-xl p-3.5">
          <div className="font-mono text-[10px] text-sky-400 font-bold mb-0.5">1. KUTATÁSI MODUL</div>
          <h4 className="font-bold text-sm text-slate-100">Szerkezet és Nómenklatúra</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Gőzsűrűség, moláris tömeg és IUPAC láncszabályok.</p>
        </div>

        <div className="bg-slate-900/80 border border-teal-500/20 rounded-xl p-3.5">
          <div className="font-mono text-[10px] text-teal-400 font-bold mb-0.5">2. KUTATÁSI MODUL</div>
          <h4 className="font-bold text-sm text-slate-100">Konstitúciós Izoméria</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Szénatom-rendűségek és tetraéderes szimmetria (C₅H₁₂).</p>
        </div>

        <div className="bg-slate-900/80 border border-cyan-500/20 rounded-xl p-3.5">
          <div className="font-mono text-[10px] text-cyan-400 font-bold mb-0.5">3. KUTATÁSI MODUL</div>
          <h4 className="font-bold text-sm text-slate-100">Fázisátalakulások & London-erők</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Forráspont- és olvadáspont-anomáliák, rácsenergia.</p>
        </div>

        <div className="bg-slate-900/80 border border-amber-500/20 rounded-xl p-3.5">
          <div className="font-mono text-[10px] text-amber-400 font-bold mb-0.5">4. KUTATÁSI MODUL</div>
          <h4 className="font-bold text-sm text-slate-100">Kémiai Reakciók & Sztöchiometria</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Égéssztöchiometria, szubsztitúció, izomerizáció és krakkolás.</p>
        </div>

        <div className="bg-slate-900/80 border border-emerald-500/20 rounded-xl p-3.5 sm:col-span-2 lg:col-span-2">
          <div className="font-mono text-[10px] text-emerald-400 font-bold mb-0.5">5. KUTATÁSI MODUL & DEDUKCIÓ</div>
          <h4 className="font-bold text-sm text-slate-100">Ipari Folyamatok és Záróelemzés</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Kőolaj-frakcionálás, szintézisgáz, oktánszám és a 2,2-dimetilpropán dedukciója!
          </p>
        </div>
      </div>
    </div>
  );
};
