import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyLegWin, snapshotScores } from '../src/scoring.js';

const start = () => [
  { sets: 0, legs: 0 },
  { sets: 0, legs: 0 },
];

test('leg se přičte jen vítězi', () => {
  const { scores, finished } = applyLegWin(start(), 1, 3, 2);
  assert.deepEqual(scores, [
    { sets: 0, legs: 0 },
    { sets: 0, legs: 1 },
  ]);
  assert.equal(finished, false);
});

test('dosažení legů na set přičte set a vynuluje legy oběma', () => {
  const before = [
    { sets: 0, legs: 2 },
    { sets: 1, legs: 2 },
  ];
  const { scores, finished } = applyLegWin(before, 0, 3, 2);
  assert.deepEqual(scores, [
    { sets: 1, legs: 0 },
    { sets: 1, legs: 0 },
  ]);
  assert.equal(finished, false);
});

test('dosažení cílových setů ukončí zápas a určí vítěze', () => {
  const before = [
    { sets: 1, legs: 2 },
    { sets: 0, legs: 1 },
  ];
  const { scores, finished, winnerIdx } = applyLegWin(before, 0, 3, 2);
  assert.equal(finished, true);
  assert.equal(winnerIdx, 0);
  assert.deepEqual(scores[0], { sets: 2, legs: 0 });
});

test('původní skóre se nemění (snapshot pro undo zůstává platný)', () => {
  const before = start();
  const snap = snapshotScores(before);
  applyLegWin(before, 0, 3, 2);
  assert.deepEqual(before, start());
  assert.deepEqual(snap, start());
});

test('jeden leg na set i jeden set = okamžitá výhra', () => {
  const { finished, winnerIdx } = applyLegWin(start(), 1, 1, 1);
  assert.equal(finished, true);
  assert.equal(winnerIdx, 1);
});
