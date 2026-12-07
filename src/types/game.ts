/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TaskType = 
  | 'matching'
  | 'reorder'
  | 'fill_blank'
  | 'visual_identify'
  | 'fix_error'
  | 'reasoning'
  | 'equation_balance'
  | 'final_deduction';

export interface MatchingPair {
  id: string;
  leftText: string;
  leftSub?: string;
  rightText: string;
  rightSub?: string;
  category?: string;
}

export interface ReorderItem {
  id: string;
  name: string;
  formula: string;
  subValue?: string;
  correctIndex: number;
}

export interface ChoiceOption {
  id: string;
  text: string;
  subtext?: string;
  isCorrect: boolean;
  explanationFeedback?: string;
}

export interface TaskData {
  // for matching
  pairs?: MatchingPair[];
  
  // for reordering
  reorderItems?: ReorderItem[];
  orderInstruction?: string;

  // for multiple choice / reasoning / fix_error / visual_identify
  options?: ChoiceOption[];
  visualType?: 'pentane_isomers' | 'methane_chlorination' | 'cracking' | 'quaternary_carbon' | 'fractional_distillation';
  question?: string;

  // for equation balancing
  equation?: {
    reactants: { formula: string; correctCoeff: number; name: string }[];
    products: { formula: string; correctCoeff: number; name: string }[];
  };

  // for final deduction
  clues?: string[];
  candidateMolecules?: {
    id: string;
    name: string;
    iupacName: string;
    formula: string;
    boilingPoint: string;
    chlorineProductsCount: number;
    hasQuaternaryCarbon: boolean;
    description: string;
    isTheTarget: boolean;
  }[];
}

export interface Task {
  id: string;
  missionId: number;
  taskNumber: number; // 1 to 4
  title: string;
  type: TaskType;
  prompt: string;
  caseNote: string; // detective case context
  data: TaskData;
  hintFirstTry: string; // pedagogical hint after 1st mistake
  explanation: string; // full scientific explanation
}

export interface Mission {
  id: number;
  title: string;
  subtitle: string;
  caseDescription: string;
  evidenceName: string;
  evidenceSummary: string;
  evidenceDetail: string;
  evidenceBadge: string;
  tasks: Task[];
}

export type DetectiveAvatarId = 'detective_trench' | 'dr_reaction' | 'cyber_maya';

export interface UserGameState {
  nickname: string;
  characterAvatar: DetectiveAvatarId;
  currentMissionId: number; // 1 to 5
  currentTaskIndex: number; // 0 to 3
  taskAttempts: Record<string, number>; // taskId -> number of attempts (0, 1, 2)
  taskScores: Record<string, number>; // taskId -> score (0, 5, 10)
  taskCompleted: Record<string, boolean>; // taskId -> boolean
  taskUserAnswers: Record<string, any>; // taskId -> user answer payload
  unlockedEvidence: number[]; // missionIds [1, 2, ...]
  isGameFinished: boolean;
  viewMode: 'explore' | 'task' | 'lab' | 'maze'; // explore current mission world or direct task view
  playerPosition: { x: number; y: number };
  soundEnabled: boolean;
  collectedFlasks: string[]; // ids of bonus collectible lab items in the maze
  startedAt: string;
  finishedAt: string | null;
}

export interface MissionScoreBreakdown {
  missionId: number;
  title: string;
  score: number;
  maxScore: number;
  percentage: number;
  needsImprovement: boolean;
  topicAdvice: string;
}

export interface FinalEvaluation {
  nickname: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  rankTitle: string;
  rankBadge: string;
  rankDescription: string;
  missionsBreakdown: MissionScoreBreakdown[];
  strengths: string[];
  areasToImprove: string[];
  pedagogicalAdvice: string[];
  motivationalMessage: string;
  finishedDate: string;
}
