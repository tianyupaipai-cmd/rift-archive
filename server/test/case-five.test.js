import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_INFO, availableActions, createCaseState, takeAction } from '../src/caseFive.js';

function exposeCatalog(state) {
  takeAction(state, 'inspect_old_card');
  takeAction(state, 'read_route_ledger');
  takeAction(state, 'compare_microfilm');
  takeAction(state, 'expose_open_catalog');
}
function collectPermissions(state) {
  takeAction(state, 'speak_miriam');
  takeAction(state, 'speak_owen');
  takeAction(state, 'speak_marla');
}

test('three custody records expose the automatic public catalog', () => {
  const state = createCaseState({ id: 'test', opening: 'overdue_card' });
  assert.ok(!availableActions(state).some((action) => action.id === 'expose_open_catalog'));
  exposeCatalog(state);
  assert.ok(state.evidence.some((item) => item.id === 'open_catalog'));
  assert.equal(state.chapter, 2);
});

test('the return desk requires three permission boundaries', () => {
  const state = createCaseState({ id: 'test', opening: 'returned_box' });
  exposeCatalog(state);
  takeAction(state, 'speak_miriam');
  takeAction(state, 'speak_owen');
  assert.ok(!availableActions(state).some((action) => action.id === 'choose_returnable_catalog'));
  takeAction(state, 'speak_marla');
  assert.ok(availableActions(state).some((action) => action.id === 'choose_returnable_catalog'));
});

test('a complete returnable route reaches the hidden open-window ending', () => {
  const state = createCaseState({ id: 'test', opening: 'broadcast_address' });
  exposeCatalog(state); collectPermissions(state);
  takeAction(state, 'listen_to_tape');
  takeAction(state, 'inspect_raincoat_button');
  takeAction(state, 'trace_second_address');
  takeAction(state, 'choose_returnable_catalog');
  takeAction(state, 'call_claimants');
  assert.ok(availableActions(state).some((action) => action.id === 'open_contact_window'));
  takeAction(state, 'open_contact_window');
  assert.equal(state.ending.id, 'open_window');
  assert.equal(state.ending.hidden, true);
});

test('master copying blocks the hidden ending but keeps the ordinary catalog route', () => {
  const state = createCaseState({ id: 'test', opening: 'overdue_card' });
  exposeCatalog(state); collectPermissions(state);
  takeAction(state, 'make_master_copy');
  takeAction(state, 'listen_to_tape');
  takeAction(state, 'inspect_raincoat_button');
  takeAction(state, 'trace_second_address');
  takeAction(state, 'choose_returnable_catalog');
  takeAction(state, 'call_claimants');
  assert.ok(!availableActions(state).some((action) => action.id === 'open_contact_window'));
  takeAction(state, 'file_returnable_catalog');
  assert.equal(state.ending.id, 'returnable_catalog');
});

test('fifth case exposes grouped public evidence and blue side actions', () => {
  const state = createCaseState({ id: 'test', opening: 'overdue_card' });
  exposeCatalog(state);
  const action = availableActions(state).find((item) => item.id === 'listen_to_tape');
  assert.equal(action.cost, 2);
  assert.equal(action.side, true);
  assert.ok(CASE_INFO.evidenceCatalog.every((item) => !Object.hasOwn(item, 'detail')));
});
