import test from 'node:test';
import assert from 'node:assert/strict';
import { checkFileClaims, fileEditClaims } from './file-claims.mjs';

// The ways agents actually summarize their work (#246).
test('recognizes the common ways agents report edits', () => {
  for (const [text, paths] of [
    ["I've updated `src/app.js`.", ['src/app.js']],
    ['I have updated `src/app.js`.', ['src/app.js']],
    ['We have edited `README.md`.', ['README.md']],
    ['I also updated `src/app.js`.', ['src/app.js']],
    ['- Updated `src/app.js` to fix the bug', ['src/app.js']],
    ['* Edited `README.md`', ['README.md']],
    ['1) Changed `config.yml`', ['config.yml']],
    ['**Updated** `src/app.js`', ['src/app.js']],
    ['Created `src/new.js`.', ['src/new.js']],
    ['Summary:\n- Wrote `test/app.test.js`\n- Rewrote `src/app.js`', ['test/app.test.js', 'src/app.js']],
  ]) assert.deepEqual(fileEditClaims(text), paths, text);
});

test('a claim can list several files', () => {
  assert.deepEqual(fileEditClaims('I modified `src/a.js` and `src/b.js`.'), ['src/a.js', 'src/b.js']);
  assert.deepEqual(fileEditClaims('Updated `a.js`, `b.js`, and `c.js`.'), ['a.js', 'b.js', 'c.js']);
  // An unsafe path in a list is skipped; the others still count.
  assert.deepEqual(fileEditClaims('Updated `src/a.js`, `/etc/hosts` and `../x.js`.'), ['src/a.js']);
});

test('negations, plans, questions and descriptions still are not claims', () => {
  for (const text of [
    'I have not updated `src/app.js`.',
    "I haven't updated `src/app.js`.",
    'I will update `src/app.js`.',
    'We could have updated `src/app.js`.',
    '- Should I update `src/app.js`?',
    '- Updated `src/app.js` if you want the new behaviour.',
    'The function updated `x.js` contents in memory.',
    '```\n- Updated `src/app.js`\n```',
  ]) assert.deepEqual(fileEditClaims(text), [], text);
});

test('a bullet-list summary is checked against the recorded changes', () => {
  const text = 'Done:\n- Updated `src/a.js`\n- Updated `src/b.js`\n- Created `src/c.js`';
  assert.deepEqual(checkFileClaims(text, [{ changes: [{ path: 'src/a.js' }, { path: 'src/c.js' }] }]),
    [{ path: 'src/b.js', observedSnapshots: 1 }]);
});
