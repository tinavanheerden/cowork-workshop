import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, tests } from '../site/labs.js';

test('all yes answers identify an agent candidate', () => {
  assert.equal(evaluate(['yes', 'yes', 'yes']).kind, 'candidate');
});

test('the first no selects the matching better first move', () => {
  for (let index = 0; index < tests.length; index++) {
    const answers = Array(index).fill('yes').concat('no', 'yes', 'yes');
    assert.deepEqual(evaluate(answers), { kind: 'revisit', index, text: tests[index].next });
  }
});

test('unanswered questions stop evaluation before later answers', () => {
  assert.deepEqual(evaluate([]), { kind: 'incomplete', index: 0 });
  assert.deepEqual(evaluate(['yes', null, 'no']), { kind: 'incomplete', index: 1 });
  assert.deepEqual(evaluate(['yes', 'yes']), { kind: 'incomplete', index: 2 });
});
