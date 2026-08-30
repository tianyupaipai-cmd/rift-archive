import * as chapterOne from './case.js';
import * as chapterTwo from './caseTwo.js';
import * as chapterThree from './caseThree.js';
import * as chapterFour from './caseFour.js';
import * as chapterFive from './caseFive.js';
import * as chapterSix from './caseSix.js';

const cases = { 'chapter-one': chapterOne, 'chapter-two': chapterTwo, 'chapter-three': chapterThree, 'chapter-four': chapterFour, 'chapter-five': chapterFive, 'chapter-six': chapterSix };
const defaultCaseId = 'chapter-one';

function moduleFor(caseId) {
  const selected = cases[caseId || defaultCaseId];
  if (!selected) throw new Error('未知案件。请从公开案件目录中选择。');
  return selected;
}

export function listCases() { return Object.values(cases).map((item) => item.CASE_INFO); }
export function caseInfo(caseId) { return moduleFor(caseId).CASE_INFO; }
export function createCase({ caseId = defaultCaseId, carriedEndings = null, ...input }) {
  const selected = moduleFor(caseId); const state = selected.createCaseState(input);
  selected.applyCarry?.(state, carriedEndings); return state;
}
export function stateForPublic(state) { return moduleFor(state.caseId).publicState(state); }
export function actOnCase(state, actionId, actor) { return moduleFor(state.caseId).takeAction(state, actionId, actor); }
