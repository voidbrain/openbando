import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partProblems } from './e2e-parts.mjs';

test('every file in exactly one part passes', () => {
  assert.deepEqual(partProblems(['a', 'b'], { 1: ['a'], 2: ['b'] }), []);
});

test('a file in no part, in two parts, or a name without a file fails', () => {
  const problems = partProblems(['a', 'b', 'c'], { 1: ['a', 'b'], 2: ['b', 'gone'] });
  assert.deepEqual(problems, [
    'b.e2e.ts belongs to parts 1 and 2',
    'c.e2e.ts belongs to no part',
    'e2e/parts.json names gone, which is not a test file',
  ]);
});
