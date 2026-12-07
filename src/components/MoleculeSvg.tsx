/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface MoleculeSvgProps {
  type: 'pentane' | 'isopentane' | 'neopentane' | 'isobutane' | 'methane' | 'propane' | 'quaternary_highlight';
  width?: number;
  height?: number;
  className?: string;
  showLabels?: boolean;
}

export const MoleculeSvg: React.FC<MoleculeSvgProps> = ({
  type,
  width = 240,
  height = 140,
  className = '',
  showLabels = true,
}) => {
  if (type === 'pentane') {
    // n-pentane: CH3-CH2-CH2-CH2-CH3 zig-zag linear chain
    return (
      <svg
        viewBox="0 0 240 120"
        width={width}
        height={height}
        className={`select-none ${className}`}
        aria-label="n-pentán szerkezeti képlete"
      >
        <rect width="240" height="120" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1" />
        {/* Bonds */}
        <polyline
          points="30,75 75,45 120,75 165,45 210,75"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Carbon atoms */}
        {[
          { x: 30, y: 75, label: 'C1 (CH₃)' },
          { x: 75, y: 45, label: 'C2 (CH₂)' },
          { x: 120, y: 75, label: 'C3 (CH₂)' },
          { x: 165, y: 45, label: 'C4 (CH₂)' },
          { x: 210, y: 75, label: 'C5 (CH₃)' },
        ].map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx={c.x} cy={c.y} r="3" fill="#38bdf8" />
          </g>
        ))}
        {showLabels && (
          <text x="120" y="105" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
            n-pentán (egyenes lánc, fp: 36,1 °C)
          </text>
        )}
      </svg>
    );
  }

  if (type === 'isopentane') {
    // 2-methylbutane: 4-carbon chain with branch at C2
    return (
      <svg
        viewBox="0 0 240 130"
        width={width}
        height={height}
        className={`select-none ${className}`}
        aria-label="2-metilbután szerkezeti képlete"
      >
        <rect width="240" height="130" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1" />
        {/* Main chain bonds */}
        <polyline
          points="40,80 90,50 140,80 190,50"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Branch bond to methyl at C2 */}
        <line x1="90" y1="50" x2="90" y2="15" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        {/* Main chain Carbons */}
        {[
          { x: 40, y: 80 },
          { x: 90, y: 50 },
          { x: 140, y: 80 },
          { x: 190, y: 50 },
        ].map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r="8" fill="#1e293b" stroke="#2dd4bf" strokeWidth="2.5" />
            <circle cx={c.x} cy={c.y} r="3" fill="#2dd4bf" />
          </g>
        ))}
        {/* Branch Carbon (methyl) */}
        <g>
          <circle cx="90" cy="15" r="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
          <circle cx="90" cy="15" r="3" fill="#f59e0b" />
          <text x="105" y="19" fill="#f59e0b" fontSize="10" fontFamily="monospace">–CH₃</text>
        </g>
        {showLabels && (
          <text x="120" y="115" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
            2-metilbután (elágazó, fp: 27,8 °C)
          </text>
        )}
      </svg>
    );
  }

  if (type === 'neopentane' || type === 'quaternary_highlight') {
    // 2,2-dimethylpropane: Central quaternary carbon with 4 methyls (cross/tetrahedral)
    const isHighlight = type === 'quaternary_highlight';
    return (
      <svg
        viewBox="0 0 240 140"
        width={width}
        height={height}
        className={`select-none ${className}`}
        aria-label="2,2-dimetilpropán (neopentán) szerkezeti képlete"
      >
        <rect width="240" height="140" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1" />
        
        {/* Subtle spherical boundary to show compact shape */}
        <circle cx="120" cy="65" r="50" fill="rgba(45, 212, 191, 0.04)" stroke="rgba(45, 212, 191, 0.2)" strokeDasharray="3 3" />

        {/* 4 bonds from center */}
        <line x1="120" y1="65" x2="65" y2="65" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="120" y1="65" x2="175" y2="65" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="120" y1="65" x2="120" y2="20" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="120" y1="65" x2="120" y2="110" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />

        {/* Outer 4 Methyl Carbons */}
        {[
          { x: 65, y: 65, label: 'CH₃' },
          { x: 175, y: 65, label: 'CH₃' },
          { x: 120, y: 20, label: 'CH₃' },
          { x: 120, y: 110, label: 'CH₃' },
        ].map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r="9" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <circle cx={c.x} cy={c.y} r="3" fill="#38bdf8" />
          </g>
        ))}

        {/* Central Quaternary Carbon */}
        <g>
          {isHighlight && (
            <circle cx="120" cy="65" r="16" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.5" />
          )}
          <circle cx="120" cy="65" r="11" fill="#0284c7" stroke={isHighlight ? '#f59e0b' : '#38bdf8'} strokeWidth="3" />
          <text x="120" y="69" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">C</text>
        </g>

        {isHighlight && (
          <text x="155" y="52" fill="#f59e0b" fontSize="10" fontWeight="bold">
            Kvaterner C (4°)!
          </text>
        )}

        {showLabels && (
          <text x="120" y="132" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
            2,2-dimetilpropán (gömbszerű, fp: 9,5 °C)
          </text>
        )}
      </svg>
    );
  }

  // Fallback methane / propane
  return (
    <svg viewBox="0 0 200 100" width={width} height={height} className={`select-none ${className}`}>
      <rect width="200" height="100" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1" />
      <circle cx="100" cy="50" r="14" fill="#0284c7" />
      <text x="100" y="55" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">CH₄</text>
      <text x="100" y="85" textAnchor="middle" fill="#94a3b8" fontSize="10">Metán molekula</text>
    </svg>
  );
};
