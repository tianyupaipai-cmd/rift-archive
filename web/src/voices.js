// Character voice registry. One character = one fixed MiniMax voice (see game/VOICES.md).
const files = import.meta.glob('./assets/voices/*.mp3', { eager: true, query: '?url', import: 'default' });
const url = (name) => files[`./assets/voices/${name}.mp3`];
export const OPENING_TAPES = Object.fromEntries(['chapter-one', 'chapter-two', 'chapter-three', 'chapter-four', 'chapter-five', 'chapter-six'].map((id) => [id, url(`tape-${id}`)]));
const W = (file, who) => ({ url: url(file), who });
export const INTRO_TAPES = (caseId, openingId) => url(`intro-${caseId}-${openingId}`);
export const ENDING_TAPES = (caseId, endingId) => url(`end-${caseId}-${endingId}`);
export const WITNESS_TAPES = {
  'chapter-one': { order_file: W('wit-order_file', '伊芙琳'), shared_dream: W('wit-shared_dream', '奥利'), ward: W('wit-ward', '诺亚'), restored_reel: W('wit-restored_reel', '玛拉') },
  'chapter-two': { unsent_letter: W('wit2-unsent_letter', '安雅'), tunnel_tape: W('wit2-tunnel_tape', '凯斯'), flood_log: W('wit2-flood_log', '罗文') },
  'chapter-three': { molly_confession: W('wit3-molly_confession', '莫莉'), arthur_confession: W('wit3-arthur_confession', '阿瑟'), elias_confession: W('wit3-elias_confession', '伊莱亚斯') },
  'chapter-four': { helen_testimony: W('wit4-helen_testimony', '海伦'), dale_testimony: W('wit4-dale_testimony', '戴尔'), lena_testimony: W('wit4-lena_testimony', '莉娜') },
  'chapter-five': { miriam_permission: W('wit5-miriam_permission', '米丽娅姆'), owen_permission: W('wit5-owen_permission', '欧文'), marla_permission: W('wit5-marla_permission', '玛拉') },
  'chapter-six': { grace_choice: W('wit6-grace_choice', '格蕾丝'), peter_choice: W('wit6-peter_choice', '彼得'), june_choice: W('wit6-june_choice', '琼') },
};
