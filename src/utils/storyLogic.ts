import { SceneId, SCENES, STORY_CONFIG } from '../data/configuration';

/**
 * Validates the 8-digit playful access code against the configured secret code.
 */
export function validateAccessCode(digits: readonly string[], expectedCode: string = STORY_CONFIG.secretCode): boolean {
  const joined = digits.join('');
  return joined.length === expectedCode.length && joined === expectedCode;
}

/**
 * Applies a single character input or pasted code into an 8-slot digit array.
 * Returns the updated digit array and the next index that should receive focus.
 */
export function applyDigitInput(
  currentDigits: readonly string[],
  index: number,
  rawValue: string,
  codeLength: number = STORY_CONFIG.codeLength
): { digits: string[]; nextFocusIndex: number } {
  const next = Array.from({ length: codeLength }, (_, idx) => currentDigits[idx] ?? '');
  const numericOnly = rawValue.replace(/\D/g, '');

  if (!numericOnly) {
    next[index] = '';
    return { digits: next, nextFocusIndex: index };
  }

  // Handle paste or multi-digit entry
  if (numericOnly.length > 1) {
    const startIdx = numericOnly.length >= codeLength ? 0 : index;
    for (let offset = 0; offset < numericOnly.length && startIdx + offset < codeLength; offset += 1) {
      next[startIdx + offset] = numericOnly[offset];
    }
    const lastFilled = Math.min(codeLength - 1, startIdx + numericOnly.length);
    return { digits: next, nextFocusIndex: lastFilled };
  }

  next[index] = numericOnly;
  const nextFocusIndex = Math.min(codeLength - 1, index + 1);
  return { digits: next, nextFocusIndex };
}

/**
 * Handles backspace navigation on an 8-slot digit input.
 */
export function applyBackspace(
  currentDigits: readonly string[],
  index: number,
  codeLength: number = STORY_CONFIG.codeLength
): { digits: string[]; nextFocusIndex: number } {
  const next = Array.from({ length: codeLength }, (_, idx) => currentDigits[idx] ?? '');

  if (next[index]) {
    next[index] = '';
    return { digits: next, nextFocusIndex: index };
  }

  if (index > 0) {
    next[index - 1] = '';
    return { digits: next, nextFocusIndex: index - 1 };
  }

  return { digits: next, nextFocusIndex: 0 };
}

/**
 * Computes star collection progress and whether the constellation reward is unlocked.
 */
export function getStarProgress(
  collectedIds: readonly string[],
  totalStars: number = STORY_CONFIG.totalCollectibleStars
): { count: number; total: number; percentage: number; isComplete: boolean } {
  const uniqueCount = new Set(collectedIds).size;
  const clampedCount = Math.min(uniqueCount, totalStars);
  const percentage = totalStars > 0 ? Math.round((clampedCount / totalStars) * 100) : 0;
  return {
    count: clampedCount,
    total: totalStars,
    percentage,
    isComplete: clampedCount >= totalStars,
  };
}

/**
 * Picks the next index in a list without repeating the previous index when length > 1.
 */
export function pickNextDistinctIndex(length: number, currentIndex: number, randomValue: number = Math.random()): number {
  if (length <= 1) return 0;
  const clampedRand = Math.min(0.999999, Math.max(0, randomValue));
  const candidate = Math.floor(clampedRand * (length - 1));
  return candidate >= currentIndex ? candidate + 1 : candidate;
}

/**
 * Returns the next scene ID in sequence, or null if already at the final scene.
 */
export function getNextScene(current: SceneId): SceneId | null {
  const idx = SCENES.findIndex((s) => s.id === current);
  if (idx === -1 || idx >= SCENES.length - 1) return null;
  return SCENES[idx + 1].id;
}

/**
 * Returns the chapter index (1-based) for a given scene.
 */
export function getSceneChapter(sceneId: SceneId): number {
  const found = SCENES.find((s) => s.id === sceneId);
  return found ? found.chapter : 1;
}
