import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_INFO, availableActions, createCaseState, takeAction } from '../src/caseSix.js';

function exposeRule(state) {
  takeAction(state, 'read_ceremony_program');
  takeAction(state, 'inspect_drill_card');
  takeAction(state, 'compare_duty_roster');
  takeAction(state, 'expose_thirteenth_rule');
}
function collectChoices(state) {
  takeAction(state, 'speak_grace');
  takeAction(state, 'speak_peter');
  takeAction(state, 'speak_june');
}

test('three public records expose the thirteenth-minute rule', () => {
  const state = createCaseState({ id: 'test', opening: 'red_ribbon' });
  assert.ok(!availableActions(state).some((action) => action.id === 'expose_thirteenth_rule'));
  takeAction(state, 'read_ceremony_program', '琼');
  assert.equal(state.log[0].actor, '琼');
  takeAction(state, 'inspect_drill_card');
  takeAction(state, 'compare_duty_roster');
  takeAction(state, 'expose_thirteenth_rule');
  assert.ok(state.evidence.some((item) => item.id === 'thirteenth_rule'));
  assert.equal(state.chapter, 2);
});

test('the central table requires three voluntary participation records', () => {
  const state = createCaseState({ id: 'test', opening: 'looping_siren' });
  exposeRule(state);
  takeAction(state, 'speak_grace');
  takeAction(state, 'speak_peter');
  assert.ok(!availableActions(state).some((action) => action.id === 'choose_rotating_map'));
  takeAction(state, 'speak_june');
  assert.ok(availableActions(state).some((action) => action.id === 'choose_rotating_map'));
});

test('a complete rotating-map route reaches the hidden fourteenth-minute ending', () => {
  const state = createCaseState({ id: 'test', opening: 'blank_program' });
  exposeRule(state); collectChoices(state);
  takeAction(state, 'restore_bell_tape');
  takeAction(state, 'unpick_red_ribbon');
  takeAction(state, 'add_hillside_path');
  takeAction(state, 'choose_rotating_map');
  takeAction(state, 'invite_unlisted');
  assert.ok(availableActions(state).some((action) => action.id === 'open_long_table'));
  takeAction(state, 'open_long_table');
  assert.equal(state.ending.id, 'fourteenth_watch');
  assert.equal(state.ending.hidden, true);
});

test('keeping the old plan blocks the hidden ending but keeps the ordinary rotating map', () => {
  const state = createCaseState({ id: 'test', opening: 'red_ribbon' });
  exposeRule(state); collectChoices(state);
  takeAction(state, 'keep_old_plan');
  takeAction(state, 'restore_bell_tape');
  takeAction(state, 'unpick_red_ribbon');
  takeAction(state, 'add_hillside_path');
  takeAction(state, 'choose_rotating_map');
  takeAction(state, 'invite_unlisted');
  assert.ok(!availableActions(state).some((action) => action.id === 'open_long_table'));
  takeAction(state, 'file_rotating_map');
  assert.equal(state.ending.id, 'rotating_map');
});

test('sixth case exposes grouped public evidence and final blue side actions', () => {
  const state = createCaseState({ id: 'test', opening: 'red_ribbon' });
  exposeRule(state);
  const action = availableActions(state).find((item) => item.id === 'restore_bell_tape');
  assert.equal(action.cost, 2);
  assert.equal(action.side, true);
  assert.ok(CASE_INFO.evidenceCatalog.every((item) => !Object.hasOwn(item, 'detail')));
});
