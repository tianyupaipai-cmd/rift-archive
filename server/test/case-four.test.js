import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_INFO, availableActions, createCaseState, takeAction } from '../src/caseFour.js';

function exposeSingleVersion(state) {
  takeAction(state, 'compare_steno');
  takeAction(state, 'read_unfiled_affidavits');
  takeAction(state, 'inspect_bridge_sign');
  takeAction(state, 'expose_single_verdict');
}

function collectTestimonies(state) {
  takeAction(state, 'hear_helen');
  takeAction(state, 'hear_dale');
  takeAction(state, 'hear_lena');
}

test('three primary records expose the single-responsibility version', () => {
  const state = createCaseState({ id: 'test', opening: 'player_affidavit' });
  assert.ok(!availableActions(state).some((action) => action.id === 'expose_single_verdict'));
  exposeSingleVersion(state);
  assert.ok(state.evidence.some((item) => item.id === 'single_verdict'));
  assert.equal(state.chapter, 2);
});

test('the sealing room requires three limited testimonies', () => {
  const state = createCaseState({ id: 'test', opening: 'empty_jury' });
  exposeSingleVersion(state);
  takeAction(state, 'hear_helen');
  takeAction(state, 'hear_dale');
  assert.ok(!availableActions(state).some((action) => action.id === 'choose_limited_record'));
  takeAction(state, 'hear_lena');
  assert.ok(availableActions(state).some((action) => action.id === 'choose_limited_record'));
});

test('a complete limited-record route reaches the hidden empty-jury ending', () => {
  const state = createCaseState({ id: 'test', opening: 'reverse_phone' });
  exposeSingleVersion(state);
  collectTestimonies(state);
  takeAction(state, 'find_original_steno');
  takeAction(state, 'tune_old_radio');
  takeAction(state, 'open_pencil_box');
  takeAction(state, 'choose_limited_record');
  takeAction(state, 'collect_public_notes');
  assert.ok(availableActions(state).some((action) => action.id === 'open_public_gallery'));
  takeAction(state, 'open_public_gallery');
  assert.equal(state.ending.id, 'empty_jury_box');
  assert.equal(state.ending.hidden, true);
});

test('polishing testimony blocks the hidden ending but leaves limited records available', () => {
  const state = createCaseState({ id: 'test', opening: 'player_affidavit' });
  exposeSingleVersion(state);
  collectTestimonies(state);
  takeAction(state, 'polish_transcript');
  takeAction(state, 'find_original_steno');
  takeAction(state, 'tune_old_radio');
  takeAction(state, 'open_pencil_box');
  takeAction(state, 'choose_limited_record');
  takeAction(state, 'collect_public_notes');
  assert.ok(!availableActions(state).some((action) => action.id === 'open_public_gallery'));
  takeAction(state, 'file_limited_records');
  assert.equal(state.ending.id, 'limited_record');
});

test('fourth case exposes grouped public evidence and blue side actions', () => {
  const state = createCaseState({ id: 'test', opening: 'player_affidavit' });
  exposeSingleVersion(state);
  const action = availableActions(state).find((item) => item.id === 'find_original_steno');
  assert.equal(action.cost, 2);
  assert.equal(action.side, true);
  assert.ok(CASE_INFO.evidenceCatalog.every((item) => !Object.hasOwn(item, 'detail')));
});
