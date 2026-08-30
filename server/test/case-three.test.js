import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_INFO, availableActions, createCaseState, takeAction } from '../src/caseThree.js';

function exposeDefaultRule(state) {
  takeAction(state, 'inspect_notice_log');
  takeAction(state, 'chart_deleted_channels');
  takeAction(state, 'review_deferred_ledger');
  takeAction(state, 'expose_default_rule');
}

function collectTestimonies(state) {
  takeAction(state, 'confront_molly');
  takeAction(state, 'read_arthur_bottom_draft');
  takeAction(state, 'hear_elias_recording');
}

test('three institutional records expose the default-consent program', () => {
  const state = createCaseState({ id: 'test', opening: 'blank_card' });
  assert.ok(!availableActions(state).some((action) => action.id === 'expose_default_rule'));
  exposeDefaultRule(state);
  assert.ok(state.evidence.some((item) => item.id === 'default_rule'));
  assert.equal(state.chapter, 2);
});

test('the gate cannot be chosen before all three people speak for themselves', () => {
  const state = createCaseState({ id: 'test', opening: 'reverse_sound' });
  exposeDefaultRule(state);
  takeAction(state, 'confront_molly');
  takeAction(state, 'read_arthur_bottom_draft');
  assert.ok(!availableActions(state).some((action) => action.id === 'choose_response_network'));
  takeAction(state, 'hear_elias_recording');
  assert.ok(availableActions(state).some((action) => action.id === 'choose_response_network'));
});

test('a complete no-substitution route reaches the hidden receipt ending', () => {
  const state = createCaseState({ id: 'test', opening: 'backdated_order' });
  exposeDefaultRule(state);
  collectTestimonies(state);
  takeAction(state, 'recover_unmailed_claim');
  takeAction(state, 'visit_gauge_station');
  takeAction(state, 'repair_phone_tree');
  takeAction(state, 'reveal_original_overlay');
  takeAction(state, 'take_attic_ruler');
  takeAction(state, 'choose_response_network');
  takeAction(state, 'receive_refusal');
  takeAction(state, 'receive_delay_request');
  takeAction(state, 'record_child_message');
  assert.ok(availableActions(state).some((action) => action.id === 'keep_cards_blank'));
  takeAction(state, 'keep_cards_blank');
  assert.equal(state.ending.id, 'receipt_received');
  assert.equal(state.ending.hidden, true);
});

test('automatic completion blocks the hidden ending but leaves the ordinary response ending', () => {
  const state = createCaseState({ id: 'test', opening: 'blank_card' });
  exposeDefaultRule(state);
  collectTestimonies(state);
  takeAction(state, 'auto_fill_cards');
  takeAction(state, 'repair_phone_tree');
  takeAction(state, 'choose_response_network');
  takeAction(state, 'receive_refusal');
  assert.ok(!availableActions(state).some((action) => action.id === 'keep_cards_blank'));
  takeAction(state, 'open_partial_gate');
  assert.equal(state.ending.id, 'delayed_decision');
});

test('third case exposes the evidence catalog and side-action contract', () => {
  const state = createCaseState({ id: 'test', opening: 'blank_card' });
  exposeDefaultRule(state);
  const action = availableActions(state).find((item) => item.id === 'repair_phone_tree');
  assert.equal(action.cost, 2);
  assert.equal(action.side, true);
  assert.ok(CASE_INFO.evidenceCatalog.every((item) => !Object.hasOwn(item, 'detail')));
});
