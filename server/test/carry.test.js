import test from 'node:test';
import assert from 'node:assert/strict';
import { actOnCase, createCase, stateForPublic } from '../src/engine.js';

const hasAction = (state, id) => stateForPublic(state).availableActions.some((action) => action.id === id);

test('三条首批跨案回响只在对应结局被携带时出现', () => {
  const toTwo = createCase({ id: 'carry-1-2', caseId: 'chapter-two', carriedEndings: { 'chapter-one': ['echo_survivor'] } });
  const toThree = createCase({ id: 'carry-2-3', caseId: 'chapter-three', carriedEndings: { 'chapter-two': ['delivered_farewell'] } });
  const toOne = createCase({ id: 'carry-3-1', caseId: 'chapter-one', carriedEndings: { 'chapter-three': ['receipt_received'] } });

  assert.equal(toTwo.log[0].kind, 'carry');
  assert.equal(toThree.log[0].kind, 'carry');
  assert.equal(toOne.log[0].kind, 'carry');
  assert.ok(hasAction(toTwo, 'compare_ticket_echo'));
  assert.ok(hasAction(toThree, 'trace_wet_postmark'));
  assert.ok(hasAction(toOne, 'read_reverse_carbon'));
});

test('后三案回响把六案主题串成闭环', () => {
  const toFour = createCase({ id: 'carry-3-4', caseId: 'chapter-four', carriedEndings: { 'chapter-three': ['receipt_received'] } });
  const toFive = createCase({ id: 'carry-4-5', caseId: 'chapter-five', carriedEndings: { 'chapter-four': ['empty_jury_box'] } });
  const toSix = createCase({ id: 'carry-5-6', caseId: 'chapter-six', carriedEndings: { 'chapter-five': ['open_window'] } });
  const backToOne = createCase({ id: 'carry-6-1', caseId: 'chapter-one', carriedEndings: { 'chapter-six': ['fourteenth_watch'] } });

  assert.ok(hasAction(toFour, 'read_unclaimed_reply'));
  assert.ok(hasAction(toFive, 'sort_bridge_notes'));
  assert.ok(hasAction(toSix, 'mark_unlisted_chair'));
  assert.ok(hasAction(backToOne, 'listen_fourteenth_bell'));
  assert.equal(backToOne.log[0].kind, 'carry');
});

test('未携带或携带无关结局的开局保持原样', () => {
  const anonymous = createCase({ id: 'anonymous', caseId: 'chapter-two' });
  const unrelated = createCase({ id: 'unrelated', caseId: 'chapter-two', carriedEndings: { 'chapter-one': ['dawn_evacuation'] } });

  assert.equal(anonymous.log.some((entry) => entry.kind === 'carry'), false);
  assert.equal(unrelated.log.some((entry) => entry.kind === 'carry'), false);
  assert.equal(hasAction(anonymous, 'compare_ticket_echo'), false);
  assert.equal(hasAction(unrelated, 'compare_ticket_echo'), false);
});

test('回响行动不消耗行动次数，也不改变结局条件', () => {
  const state = createCase({ id: 'carry-action', caseId: 'chapter-two', carriedEndings: { 'chapter-one': ['echo_survivor'] } });
  const before = { day: state.day, actionsLeft: state.actionsLeft, corruption: state.corruption, evidence: state.evidence.length, status: state.status };

  actOnCase(state, 'compare_ticket_echo');

  assert.deepEqual(
    { day: state.day, actionsLeft: state.actionsLeft, corruption: state.corruption, evidence: state.evidence.length, status: state.status },
    before,
  );
  assert.equal(hasAction(state, 'compare_ticket_echo'), false);
});

test('旧存档缺少回响标记时仍可正常继续', () => {
  const legacy = createCase({ id: 'legacy', caseId: 'chapter-one' });
  delete legacy.flags.riverReceipt;
  delete legacy.flags.riverReceiptRead;
  delete legacy.flags.fourteenthBell;
  delete legacy.flags.fourteenthBellHeard;

  assert.equal(hasAction(legacy, 'read_reverse_carbon'), false);
  assert.doesNotThrow(() => actOnCase(legacy, 'search_archive'));
});
