import { UserGameState, DetectiveAvatarId } from '../types/game';

const STORAGE_KEY = 'alkan_detektiv_game_state_v2';

export const createInitialGameState = (
  nickname: string,
  characterAvatar: DetectiveAvatarId = 'detective_trench'
): UserGameState => {
  return {
    nickname: nickname.trim() || 'Kémiai Detektív',
    characterAvatar,
    currentMissionId: 1,
    currentTaskIndex: 0,
    taskAttempts: {},
    taskScores: {},
    taskCompleted: {},
    taskUserAnswers: {},
    unlockedEvidence: [],
    isGameFinished: false,
    viewMode: 'explore',
    playerPosition: { x: 1, y: 1 },
    soundEnabled: true,
    collectedFlasks: [],
    startedAt: new Date().toISOString(),
    finishedAt: null,
  };
};

export const loadSavedGameState = (): UserGameState | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.nickname) {
      return parsed as UserGameState;
    }
    return null;
  } catch (error) {
    console.error('Nem sikerült betölteni a mentett játékállást:', error);
    return null;
  }
};

export const saveGameState = (state: UserGameState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Nem sikerült elmenteni a játékállást:', error);
  }
};

export const clearSavedGameState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Nem sikerült törölni a játékállást:', error);
  }
};
