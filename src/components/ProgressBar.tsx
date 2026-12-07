/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface ProgressBarProps {
  completedTasksCount: number;
  totalTasksCount: number;
  currentMissionId: number;
  taskScores: Record<string, number>;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  completedTasksCount,
  totalTasksCount,
  currentMissionId,
}) => {
  const percentage = Math.round((completedTasksCount / totalTasksCount) * 100);

  return (
    <div className="w-full bg-slate-900/80 border-b border-slate-800 px-4 py-2.5 sm:px-6 no-print">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        {/* Text indicators */}
        <div className="flex items-center gap-2 text-slate-400">
          <span className="font-semibold text-slate-200">Nyomozás előrehaladása:</span>
          <span className="font-mono text-teal-400 font-bold">
            {completedTasksCount} / {totalTasksCount} feladat lezárva ({percentage}%)
          </span>
        </div>

        {/* Mission markers */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          {[1, 2, 3, 4, 5].map((mId) => {
            const isCurrent = mId === currentMissionId;
            const isCompleted = mId < currentMissionId;

            return (
              <div
                key={mId}
                className={`h-2 rounded-full transition-all ${
                  isCurrent
                    ? 'w-7 bg-teal-400 shadow-sm shadow-teal-500/50'
                    : isCompleted
                    ? 'w-4 bg-teal-600'
                    : 'w-3 bg-slate-800'
                }`}
                title={`${mId}. küldetés`}
              />
            );
          })}
        </div>
      </div>

      {/* Progress Bar line */}
      <div className="max-w-6xl mx-auto w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-teal-500 via-sky-400 to-amber-400 transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
