/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DetectiveAvatarId } from '../types/game';

interface DetectiveCharacterProps {
  avatarId: DetectiveAvatarId;
  direction?: 'down' | 'up' | 'left' | 'right';
  isWalking?: boolean;
  size?: number;
  className?: string;
  showShadow?: boolean;
}

export const DETECTIVE_AVATARS: Record<
  DetectiveAvatarId,
  { name: string; title: string; desc: string; icon: string; themeColor: string }
> = {
  detective_trench: {
    name: 'Dr. Kovács Dániel',
    title: 'Vezető Szerves Kémikus',
    desc: 'Analitikai és molekulaszerkezeti szakértő, aki precíz logikával tárja fel a szénhidrogének felépítését.',
    icon: '🔍',
    themeColor: '#f59e0b',
  },
  dr_reaction: {
    name: 'Dr. Szabó Anna',
    title: 'Izoméria- és Szerkezetkutató',
    desc: 'A szénvázak, a szén- és hidrogén-rendűségek, valamint a molekulaszimmetria szakértője.',
    icon: '🧪',
    themeColor: '#10b981',
  },
  cyber_maya: {
    name: 'Varga Bence',
    title: 'Vegyipari Technológus',
    desc: 'Termodinamikai és petrolkémiai szakember, a forráspont-anomáliák és ipari folyamatok elemzője.',
    icon: '⚡',
    themeColor: '#06b6d4',
  },
};

export const DetectiveCharacter: React.FC<DetectiveCharacterProps> = ({
  avatarId,
  direction = 'down',
  isWalking = false,
  size = 48,
  className = '',
  showShadow = true,
}) => {
  // Flip horizontally if facing left
  const isFacingLeft = direction === 'left';
  const isFacingUp = direction === 'up';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Dynamic Floor Shadow */}
      {showShadow && (
        <div
          className="absolute bottom-1 w-3/4 h-2 bg-black/40 rounded-full blur-[1px] transition-all"
          style={{ transform: isWalking ? 'scale(0.85)' : 'scale(1)' }}
        />
      )}

      {/* Character Graphic */}
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        className={`transition-transform duration-100 ${
          isWalking ? 'animate-bounce' : ''
        }`}
        style={{
          transform: isFacingLeft ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        {/* ==============================================
            AVATAR 1: KOVÁCS DETEKTÍV (Classic Detective)
           ============================================== */}
        {avatarId === 'detective_trench' && (
          <g id="detective_trench">
            {/* Legs & Shoes */}
            <rect x="22" y="46" width="7" height="12" rx="3" fill="#1e293b" />
            <rect x="35" y="46" width="7" height="12" rx="3" fill="#1e293b" />
            <rect x="19" y="55" width="10" height="5" rx="2" fill="#0f172a" />
            <rect x="35" y="55" width="10" height="5" rx="2" fill="#0f172a" />

            {/* Trench Coat Body */}
            <path
              d="M18 28 L46 28 L48 48 L16 48 Z"
              fill="#b45309"
              stroke="#78350f"
              strokeWidth="1.5"
            />
            {/* Coat Belt & Buckle */}
            <rect x="17" y="38" width="30" height="4" fill="#92400e" />
            <rect x="30" y="37" width="6" height="6" fill="#f59e0b" rx="1" />

            {/* Coat Collars */}
            <polygon points="26,28 32,36 38,28 35,28 32,32 29,28" fill="#d97706" />

            {/* Head / Face */}
            <circle cx="32" cy="20" r="10" fill="#fde68a" />

            {/* Face Details (if not facing up) */}
            {!isFacingUp && (
              <>
                {/* Eyes */}
                <circle cx="28" cy="19" r="1.5" fill="#1e293b" />
                <circle cx="36" cy="19" r="1.5" fill="#1e293b" />
                {/* Detective Moustache */}
                <path d="M28 23 Q32 25 36 23" stroke="#451a03" strokeWidth="2" strokeLinecap="round" fill="none" />
              </>
            )}

            {/* Fedora Hat */}
            <ellipse cx="32" cy="14" rx="18" ry="4" fill="#78350f" />
            <path d="M22 13 C22 6 42 6 42 13 Z" fill="#92400e" />
            <rect x="22" y="11" width="20" height="2.5" fill="#f59e0b" />

            {/* Magnifying Glass in hand */}
            <g transform="translate(42, 30) rotate(-20)">
              <rect x="0" y="8" width="3" height="12" fill="#78350f" rx="1" />
              <circle cx="1.5" cy="4" r="7" fill="rgba(56, 189, 248, 0.4)" stroke="#f59e0b" strokeWidth="2.5" />
              <circle cx="-1" cy="2" r="2" fill="#ffffff" opacity="0.6" />
            </g>
          </g>
        )}

        {/* ==============================================
            AVATAR 2: DR. REAKCIÓ (Lab Scientist)
           ============================================== */}
        {avatarId === 'dr_reaction' && (
          <g id="dr_reaction">
            {/* Legs & Shoes */}
            <rect x="23" y="47" width="6" height="11" rx="2" fill="#334155" />
            <rect x="35" y="47" width="6" height="11" rx="2" fill="#334155" />
            <rect x="20" y="55" width="9" height="5" rx="2" fill="#0f172a" />
            <rect x="35" y="55" width="9" height="5" rx="2" fill="#0f172a" />

            {/* White Lab Coat */}
            <path
              d="M17 26 L47 26 L49 48 L15 48 Z"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            {/* Shirt underneath & Tie */}
            <polygon points="28,26 32,34 36,26" fill="#0284c7" />
            <polygon points="31,29 33,29 32,36" fill="#047857" />

            {/* Pocket with chemical pen */}
            <rect x="37" y="32" width="6" height="7" fill="#e2e8f0" rx="1" />
            <line x1="39" y1="30" x2="39" y2="34" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />

            {/* Head */}
            <circle cx="32" cy="18" r="9" fill="#fed7aa" />

            {/* Green Science Protective Goggles */}
            <rect x="20" y="14" width="24" height="7" rx="3.5" fill="#047857" stroke="#10b981" strokeWidth="1" />
            <ellipse cx="26" cy="17.5" rx="4" ry="2.5" fill="#34d399" opacity="0.8" />
            <ellipse cx="38" cy="17.5" rx="4" ry="2.5" fill="#34d399" opacity="0.8" />

            {/* Hair */}
            <path d="M22 14 Q32 8 42 14" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />

            {/* Chemical Flask in hand */}
            <g transform="translate(10, 32)">
              {/* Flask neck and base */}
              <path d="M4 0 L6 0 L6 5 L10 12 L0 12 L4 5 Z" fill="rgba(16, 185, 129, 0.7)" stroke="#10b981" strokeWidth="1" />
              {/* Bubbling liquid */}
              <circle cx="5" cy="9" r="1" fill="#ffffff" />
              <circle cx="7" cy="7" r="0.8" fill="#ffffff" />
            </g>
          </g>
        )}

        {/* ==============================================
            AVATAR 3: MOLEKULA MAJA (Cyber Alchemist)
           ============================================== */}
        {avatarId === 'cyber_maya' && (
          <g id="cyber_maya">
            {/* High-tech boots & pants */}
            <rect x="23" y="47" width="6" height="11" rx="2" fill="#0f172a" />
            <rect x="35" y="47" width="6" height="11" rx="2" fill="#0f172a" />
            <rect x="20" y="55" width="9" height="5" rx="2" fill="#06b6d4" />
            <rect x="35" y="55" width="9" height="5" rx="2" fill="#06b6d4" />

            {/* Cyber Suit */}
            <path
              d="M17 26 L47 26 L49 48 L15 48 Z"
              fill="#083344"
              stroke="#06b6d4"
              strokeWidth="1.5"
            />
            {/* Neon glowing circuit lines on jacket */}
            <path d="M20 30 L26 36 L26 44" stroke="#22d3ee" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M44 30 L38 36 L38 44" stroke="#22d3ee" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            {/* Cyber Hood / Head */}
            <path d="M20 22 C18 10 46 10 44 22 Z" fill="#164e63" />
            <circle cx="32" cy="19" r="8" fill="#fed7aa" />

            {/* Cyber Visor / HUD */}
            <rect x="22" y="15" width="20" height="5" rx="2" fill="#06b6d4" />
            <line x1="24" y1="17.5" x2="40" y2="17.5" stroke="#ecfeff" strokeWidth="1" strokeDasharray="2 1" />

            {/* Floating Holographic Carbon Atom at hand */}
            <g transform="translate(44, 28)">
              <circle cx="6" cy="6" r="4" fill="#22d3ee" opacity="0.6" />
              <circle cx="6" cy="6" r="2" fill="#ffffff" />
              <ellipse cx="6" cy="6" rx="8" ry="3" fill="none" stroke="#22d3ee" strokeWidth="1" transform="rotate(30 6 6)" />
              <ellipse cx="6" cy="6" rx="8" ry="3" fill="none" stroke="#22d3ee" strokeWidth="1" transform="rotate(-30 6 6)" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
