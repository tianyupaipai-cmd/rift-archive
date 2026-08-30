import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_INFO, availableActions, createCaseState, takeAction } from '../src/caseTwo.js';

test('three unkept promises reveal the departure board', () => {
  const state = createCaseState({ id: 'test', opening: 'ticket_stub' });
  takeAction(state, 'search_lost_found'); takeAction(state, 'repair_tunnel_tape'); takeAction(state, 'review_flood_log');
  assert.ok(availableActions(state).some((action) => action.id === 'read_departure_board'));
});

test('the platform requires all three shadow testimonies before the final choice', () => {
  const state = createCaseState({ id: 'test', opening: 'ticket_stub' });
  takeAction(state, 'search_lost_found'); takeAction(state, 'repair_tunnel_tape'); takeAction(state, 'review_flood_log'); takeAction(state, 'read_departure_board');
  assert.ok(!availableActions(state).some((action) => action.id === 'trust_keith'));
  takeAction(state, 'speak_anya_shadow'); takeAction(state, 'stop_keith_shadow'); takeAction(state, 'confront_rowan_shadow');
  assert.ok(availableActions(state).some((action) => action.id === 'trust_keith'));
});

test('a careful witness route can reach the hidden station ending', () => {
  const state = createCaseState({ id: 'test', opening: 'ticket_stub' });
  takeAction(state, 'search_lost_found'); takeAction(state, 'repair_tunnel_tape'); takeAction(state, 'review_flood_log'); takeAction(state, 'read_departure_board');
  takeAction(state, 'speak_anya_shadow'); takeAction(state, 'stop_keith_shadow'); takeAction(state, 'confront_rowan_shadow');
  takeAction(state, 'trust_keith'); takeAction(state, 'send_train');
  assert.equal(state.ending.id, 'unarrived_destination'); assert.equal(state.ending.hidden, true);
});

test('second case uses the same public evidence catalog and action costs contract', () => {
  const state = createCaseState({ id: 'test', opening: 'ticket_stub' });
  const action = availableActions(state).find((item) => item.id === 'repair_tunnel_tape');
  assert.equal(action.cost, 6);
  assert.equal(action.side, false);
  assert.ok(CASE_INFO.evidenceCatalog.every((item) => !Object.hasOwn(item, 'detail')));
});
