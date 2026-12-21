import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyBackspace,
  applyDigitInput,
  getNextScene,
  getSceneChapter,
  getStarProgress,
  pickNextDistinctIndex,
  validateAccessCode,
} from './storyLogic';

test('validateAccessCode accepts exact 8-digit code 11223344 and rejects wrong codes', () => {
  assert.equal(validateAccessCode(['1', '1', '2', '2', '3', '3', '4', '4']), true);
  assert.equal(validateAccessCode(['1', '1', '2', '2', '3', '3', '4', '5']), false);
  assert.equal(validateAccessCode(['1', '1', '2', '2']), false);
  assert.equal(validateAccessCode(['', '', '', '', '', '', '', '']), false);
});

test('applyDigitInput advances focus on single digit and fills all slots on paste', () => {
  const empty = ['', '', '', '', '', '', '', ''];
  const step1 = applyDigitInput(empty, 0, '1');
  assert.deepEqual(step1.digits, ['1', '', '', '', '', '', '', '']);
  assert.equal(step1.nextFocusIndex, 1);

  const pasted = applyDigitInput(empty, 0, '11-22-33-44');
  assert.deepEqual(pasted.digits, ['1', '1', '2', '2', '3', '3', '4', '4']);
  assert.equal(pasted.nextFocusIndex, 7);

  const ignoredAlpha = applyDigitInput(empty, 2, 'abc');
  assert.deepEqual(ignoredAlpha.digits, empty);
  assert.equal(ignoredAlpha.nextFocusIndex, 2);
});

test('applyBackspace clears current slot or steps back to previous slot when empty', () => {
  const filled = ['1', '1', '2', '', '', '', '', ''];
  const clearCurrent = applyBackspace(filled, 2);
  assert.deepEqual(clearCurrent.digits, ['1', '1', '', '', '', '', '', '']);
  assert.equal(clearCurrent.nextFocusIndex, 2);

  const stepBack = applyBackspace(clearCurrent.digits, 2);
  assert.deepEqual(stepBack.digits, ['1', '', '', '', '', '', '', '']);
  assert.equal(stepBack.nextFocusIndex, 1);
});

test('getStarProgress deduplicates stars and unlocks reward at 3 stars', () => {
  assert.deepEqual(getStarProgress([]), { count: 0, total: 3, percentage: 0, isComplete: false });
  assert.deepEqual(getStarProgress(['s1', 's1', 's2']), { count: 2, total: 3, percentage: 67, isComplete: false });
  assert.deepEqual(getStarProgress(['s1', 's2', 's3']), {
    count: 3,
    total: 3,
    percentage: 100,
    isComplete: true,
  });
});

test('pickNextDistinctIndex never repeats current index when options > 1', () => {
  for (let current = 0; current < 5; current += 1) {
    for (const r of [0, 0.25, 0.5, 0.75, 0.99]) {
      const next = pickNextDistinctIndex(5, current, r);
      assert.notEqual(next, current);
      assert.ok(next >= 0 && next < 5);
    }
  }
});

test('scene navigation returns sequential chapters across simplified 8 scenes', () => {
  assert.equal(getNextScene('arrival'), 'personality');
  assert.equal(getNextScene('letter'), 'final');
  assert.equal(getNextScene('final'), null);
  assert.equal(getSceneChapter('reveal'), 6);
});
