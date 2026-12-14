import test from 'node:test';
import assert from 'node:assert/strict';
import { projectQueue } from './model.js';

test('rolls remaining work forward across business days', () => {
  const result = projectQueue({ initial: 68, arrivals: 30, agents: 3, hours: 5, minutes: 25, days: 3 });
  assert.equal(result.capacity, 36);
  assert.deepEqual(result.timeline.map(day => day.backlog), [62, 56, 50]);
});

test('caps resolved work at available demand, including idle days', () => {
  const result = projectQueue({ initial: 4, arrivals: 1, agents: 1, hours: 5, minutes: 25, days: 2 });
  assert.deepEqual(result.timeline.map(day => day.resolved), [5, 1]);
  assert.equal(result.final, 0);
});

test('floors capacity to whole tickets', () => {
  const result = projectQueue({ initial: 0, arrivals: 5, agents: 1, hours: 1.5, minutes: 40, days: 1 });
  assert.equal(result.capacity, 2);
  assert.equal(result.final, 3);
});
