import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_INFO, availableActions, caseObjectives, createCaseState, takeAction } from '../src/case.js';

test('all evidence unlocks tape decoding', () => {
  const state = createCaseState({ id: 'test', opening: 'reversed_signal' });
  takeAction(state, 'search_archive'); takeAction(state, 'visit_ward');
  assert.ok(availableActions(state).some((action) => action.id === 'decode_tape'));
});
test('quiet broadcast with full evidence unlocks hidden chapter ending', () => {
  const state = createCaseState({ id: 'test', opening: 'reversed_signal' });
  takeAction(state, 'search_archive'); takeAction(state, 'visit_ward'); takeAction(state, 'search_cinema'); takeAction(state, 'decode_tape');
  takeAction(state, 'interview_evelyn'); takeAction(state, 'enter_shared_dream'); takeAction(state, 'restore_reel');
  takeAction(state, 'keep_silent'); takeAction(state, 'broadcast_warning');
  assert.equal(state.ending.id, 'night_zero'); assert.equal(state.ending.hidden, true);
});

test('the second night must surface all three human testimonies before the final choice', () => {
  const state = createCaseState({ id: 'test', opening: 'reversed_signal' });
  takeAction(state, 'search_archive'); takeAction(state, 'visit_ward'); takeAction(state, 'decode_tape');
  assert.ok(availableActions(state).some((action) => action.id === 'interview_evelyn'));
  assert.ok(!availableActions(state).some((action) => action.id === 'keep_silent'));
  takeAction(state, 'interview_evelyn'); takeAction(state, 'enter_shared_dream'); takeAction(state, 'restore_reel');
  assert.ok(availableActions(state).some((action) => action.id === 'keep_silent'));
});

test('public archive preserves the hidden ending as an undisclosed record', () => {
  assert.equal(CASE_INFO.archive.find((item) => item.id === 'night_zero').title, '？？？');
  const state = createCaseState({ id: 'test', opening: 'reversed_signal' });
  assert.equal(caseObjectives(state).find((item) => item.id === 'night-one').complete, false);
  takeAction(state, 'search_archive'); takeAction(state, 'visit_ward'); takeAction(state, 'decode_tape');
  assert.equal(caseObjectives(state).find((item) => item.id === 'night-one').complete, true);
});

test('public evidence catalog omits details and actions expose their actual danger cost', () => {
  const state = createCaseState({ id: 'test', opening: 'reversed_signal' });
  const archiveAction = availableActions(state).find((action) => action.id === 'search_archive');
  const sideAction = availableActions(state).find((action) => action.id === 'inspect_master_tape');
  assert.equal(archiveAction.cost, 5);
  assert.equal(archiveAction.side, false);
  assert.equal(sideAction.side, true);
  assert.deepEqual(Object.keys(CASE_INFO.evidenceCatalog[0]).sort(), ['category', 'id', 'title']);
});

test('optional lost objects enrich an ending without replacing its main route', () => {
  const state = createCaseState({ id: 'test', opening: 'reversed_signal' });
  takeAction(state, 'search_archive'); takeAction(state, 'search_ticket_booth'); takeAction(state, 'visit_ward'); takeAction(state, 'decode_tape');
  takeAction(state, 'interview_evelyn'); takeAction(state, 'enter_shared_dream'); takeAction(state, 'restore_reel');
  takeAction(state, 'trust_sensitive'); takeAction(state, 'broadcast_warning');
  assert.equal(state.ending.id, 'echo_survivor');
  assert.ok(state.ending.bonusFragments.includes('第七张火车票'));
});
