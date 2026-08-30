const OPENINGS = {
  reversed_signal: { id: 'reversed_signal', title: '倒放求救', subtitle: '旧收音机传来一段来自过去的儿童求救。', firstLog: '第七夜的雾压在广播台窗上。红色指示灯像一只疲倦的眼睛；倒放童声先叫出你的名字，才说：别追第七个孩子。', bonus: 'signal' },
  ward_without_dreams: { id: 'ward_without_dreams', title: '病房无梦', subtitle: '昏迷者在同一秒睁眼，又在同一秒忘记彼此。', firstLog: '圣伊芙医院的白炽灯嗡嗡作响。病人同时睁眼，在纸上写下同一个不存在的名字；写完后，他们又把它忘了。', bonus: 'ward' },
  ash_child: { id: 'ash_child', title: '灰烬中的孩子', subtitle: '撤离队里出现一名不属于任何名单的孩子。', firstLog: '灰烬落在孩子的蓝外套上，没有留下温度。他说自己已经等了五年，而撤离名单的第七行刚好空着。', bonus: 'archive' },
};

const EVIDENCE = {
  signal: { id: 'signal', title: '倒放频率', category: '电波', detail: '讯号每隔十三秒重复一次。反放后像一句坐标，而不是求救。' },
  archive: { id: 'archive', title: '第七个名字', category: '档案', detail: '1983 年的失踪名单只有六人，但碳纸压痕里藏着第七个名字。' },
  ward: { id: 'ward', title: '无梦病历', category: '病房', detail: '病人没有脑电活动，却在同一时刻写下：不要让钟响第十三次。' },
  cinema: { id: 'cinema', title: '没有倒影的校徽', category: '现场', detail: '废弃影院的座位下有一枚校徽。它在镜面上没有倒影。' },
  decoded: { id: 'decoded', title: '第零夜坐标', category: '破译', detail: '磁带指向旧水塔，而日期写着尚未发生的“第零夜”。' },
  order_file: { id: 'order_file', title: '封存报告第七页', category: '秩序', detail: '伊芙琳五年来一直保存着它：第七个孩子没有尸体，也没有失踪记录。' },
  shared_dream: { id: 'shared_dream', title: '共梦里的门铃', category: '感知', detail: '诺亚听见门铃响了十三次。最后一次，门外的孩子喊出了每个人的名字。' },
  restored_reel: { id: 'restored_reel', title: '缺失的生日胶片', category: '记忆', detail: '玛拉修复了胶片：镜头外有人把奥利从画面里剪掉，留下空白的第七把椅子。' },
  master_tape: { id: 'master_tape', title: '空转的母带', category: '支线', detail: '七分钟呼吸与铅笔划纸声之间，藏着一段被“调小音量”的儿童倒数。' },
  birthday_card: { id: 'birthday_card', title: '未寄出的生日卡', category: '支线', detail: '卡片证明医院曾有人私下照顾奥利；药房取药号却指向太平间。' },
  train_ticket: { id: 'train_ticket', title: '第七张火车票', category: '支线', detail: '六张票被完整保存，第七张被撕成两半，终点被水渍抹去。' },
};

const LOCATIONS = [
  { id: 'radio', title: '社区广播台', hint: '老旧设备仍在接收不该存在的讯号。' },
  { id: 'archive', title: '市立图书馆', hint: '撤离名单与旧报纸被锁在地下档案室。' },
  { id: 'ward', title: '圣伊芙医院', hint: '病房的钟停在 23:17。' },
  { id: 'cinema', title: '星尘影院', hint: '银幕背后传来潮湿的脚步声。' },
  { id: 'station', title: '镇口旧票亭', hint: '撤离前夜留下的票根仍在抽屉深处。' },
  { id: 'tower', title: '旧水塔', hint: '尚未验证的坐标，危险且安静。' },
];

const ENDINGS = {
  dawn_evacuation: { id: 'dawn_evacuation', title: '黎明撤离', summary: '伊芙琳让车队在第一缕天光里离开。她把封存报告第七页交给你，承认自己当年替所有人签下了遗忘。名单上的第七行终于有了名字；可你关掉车上的收音机时，后座仍传来孩子哼唱的旋律。', fragment: '半张撤离名单' },
  echo_survivor: { id: 'echo_survivor', title: '回声幸存', summary: '你和诺亚把警告送回电波深处。旧水塔顶端有一盏本该熄灭的灯提前亮了；1983 年，某个大人停在门前，没有再把孩子留在黑暗里。暮湾没有因此痊愈，但它第一次记住了损失。', fragment: '倒放录音带 A 面' },
  night_zero: { id: 'night_zero', title: '第零夜残响', summary: '你没有替任何人裁定谁该存在。玛拉把修复后的胶片放回放映机，第十三下钟声始终没有响起。磁带多出一段未来录音：那是你的声音，说这一次，别再把任何人剪出画面。', fragment: '倒放录音带 B 面', hidden: true },
  silent_substitute: { id: 'silent_substitute', title: '无声替身', summary: '你追着讯号进入水塔。次日撤离队多出一个孩子，他认得每个人，却从不照镜子。玛拉在登记簿背面发现一行不是你写的字：谢谢你终于看见我。', fragment: '没有倒影的校徽' },
};

export const ENDING_CATALOG = [
  { id: 'dawn_evacuation', title: '黎明撤离', fragment: '半张撤离名单', hint: '带着证据，离开暮湾。' },
  { id: 'echo_survivor', title: '回声幸存', fragment: '倒放录音带 A 面', hint: '让一段警告抵达过去。' },
  { id: 'silent_substitute', title: '无声替身', fragment: '没有倒影的校徽', hint: '跟随静电走进水塔。' },
  { id: 'night_zero', title: '？？？', fragment: '未知残响', hint: '有时，最难的选择不是按下按钮。', hidden: true },
];

export const CASE_INFO = { id: 'chapter-one', title: '钟声后的第七个孩子', series: '裂隙档案 · 第一案', premise: '一段来自过去的求救，指向一名不在名单上的失踪儿童。', openings: Object.values(OPENINGS).map(({ id, title, subtitle }) => ({ id, title, subtitle })), archive: ENDING_CATALOG, evidenceCatalog: Object.values(EVIDENCE).map(({ id, title, category }) => ({ id, title, category })), evidenceCount: 11 };
const has = (state, id) => state.evidence.some((item) => item.id === id);
const addEvidence = (state, id) => { if (!has(state, id)) state.evidence.push({ ...EVIDENCE[id] }); };
const addLog = (state, text, kind = 'event') => state.log.unshift({ id: `${Date.now()}-${state.log.length}`, day: state.day, kind, text, actor: state._actingActor || null });
const readyForChoice = (state) => has(state, 'decoded') && has(state, 'order_file') && has(state, 'shared_dream') && has(state, 'restored_reel');
const ACTION_COSTS = { scan_frequency: 4, search_archive: 5, visit_ward: 6, search_cinema: 7, inspect_master_tape: 3, find_birthday_card: 4, search_ticket_booth: 4, decode_tape: 4, interview_evelyn: 5, enter_shared_dream: 7, restore_reel: 5, tell_order: 6, trust_sensitive: 6, keep_silent: 3, evacuate: 0, broadcast_warning: 0, follow_static: 0, read_reverse_carbon: 0, listen_fourteenth_bell: 0 };
const SIDE_ACTION_IDS = new Set(['inspect_master_tape', 'find_birthday_card', 'search_ticket_booth', 'read_reverse_carbon', 'listen_fourteenth_bell']);

export function createCaseState({ id, alias = '记录员', opening = 'reversed_signal' }) {
  const selected = OPENINGS[opening] || OPENINGS.reversed_signal;
  const state = { id, caseId: CASE_INFO.id, title: CASE_INFO.title, alias: String(alias).trim().slice(0, 24) || '记录员', opening: selected.id, chapter: 1, status: 'active', day: 1, watch: '23:17', actionsLeft: 3, corruption: 18, trust: { order: 0, sensitive: 0, town: 0 }, evidence: [], flags: { decision: null, riverReceipt: false, riverReceiptRead: false, fourteenthBell: false, fourteenthBellHeard: false }, ending: null, log: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  addEvidence(state, selected.bonus); addLog(state, selected.firstLog, 'opening'); return state;
}

export function applyCarry(state, carriedEndings) {
  if (Array.isArray(carriedEndings?.['chapter-three']) && carriedEndings['chapter-three'].includes('receipt_received')) {
    state.flags.riverReceipt = true;
    addLog(state, '河道那一夜留下的反向复写纸夹在撤离名单里。第七行的名字被潮气复出，像有人仍在等一份未被代签的答复。', 'carry');
  }
  if (Array.isArray(carriedEndings?.['chapter-six']) && carriedEndings['chapter-six'].includes('fourteenth_watch')) {
    state.flags.fourteenthBell = true;
    addLog(state, '旧水塔的钟在第十三下之后又响了一次。那一声没有催促任何人归位，只从雾里带来一句很轻的提醒：下一次，留空也可以。', 'carry');
  }
  return state;
}

function spend(state, danger = 5) {
  state.actionsLeft -= 1; state.corruption = Math.min(100, state.corruption + danger);
  if (state.actionsLeft <= 0 && state.status === 'active') { state.day += 1; state.actionsLeft = 3; state.corruption = Math.min(100, state.corruption + 7); addLog(state, `夜色翻过一页。灰隙侵蚀升至 ${state.corruption}% ，镇上的钟仍停在 23:17。`, 'clock'); }
  if (state.corruption >= 100) finish(state, 'silent_substitute');
}

function finish(state, endingId) {
  state.status = 'resolved'; state.ending = { ...ENDINGS[endingId] }; addLog(state, `第一章结算：${state.ending.title}。获得「${state.ending.fragment}」。`, 'ending');
}
function addBonusFragment(state, fragment, text) { state.ending.bonusFragments = [...(state.ending.bonusFragments || []), fragment]; addLog(state, text, 'afterword'); }

export function caseObjectives(state) {
  const core = ['signal', 'archive', 'ward'].filter((id) => has(state, id)).length;
  const testimonies = ['order_file', 'shared_dream', 'restored_reel'].filter((id) => has(state, id)).length;
  const sideClues = ['master_tape', 'birthday_card', 'train_ticket'].filter((id) => has(state, id)).length;
  return [
    { id: 'night-one', act: 1, title: '死在名单之外的人', detail: state.chapter > 1 ? '你已确认第零夜并进入第二夜。' : `收集时间证据 ${core}/3，破译第十三秒。`, complete: has(state, 'decoded') },
    { id: 'night-two', act: 2, title: '三个仍在说谎的人', detail: state.chapter < 2 ? '破译磁带后才会出现。' : `听完伊芙琳、诺亚与玛拉的证词 ${testimonies}/3。`, complete: readyForChoice(state) },
    { id: 'night-three', act: 3, title: '第零夜', detail: state.status === 'resolved' ? `本时间线已获得：${state.ending.fragment}。` : state.chapter < 3 ? '三段证词拼合后，水塔才会开启。' : '选择如何让暮湾记住奥利。', complete: state.status === 'resolved' },
    { id: 'side-memory', act: '支线', title: '被寄回的东西', detail: `收集三件被藏起来的旧物 ${sideClues}/3。它们不会阻挡主线，却会改变人物与终局余波。`, complete: sideClues === 3 },
  ];
}

export function availableActions(state) {
  if (state.status !== 'active') return [];
  const actions = [];
  if (!has(state, 'signal')) actions.push({ id: 'scan_frequency', group: '广播台', label: '校准倒放频率', note: '确认这段声音究竟来自哪里。' });
  if (!has(state, 'archive')) actions.push({ id: 'search_archive', group: '图书馆', label: '比对失踪名单', note: '在碳纸压痕中寻找被抹去的名字。' });
  if (!has(state, 'ward')) actions.push({ id: 'visit_ward', group: '医院', label: '查看无梦病房', note: '找出病人同时醒来的原因。' });
  if (state.flags.riverReceipt && !state.flags.riverReceiptRead) actions.push({ id: 'read_reverse_carbon', group: '市立图书馆', label: '复核反向复写纸', note: '让第七行的潮痕保持为一份未被代签的记录。' });
  if (state.flags.fourteenthBell && !state.flags.fourteenthBellHeard) actions.push({ id: 'listen_fourteenth_bell', group: '旧水塔', label: '重听第十四下钟声', note: '确认这次钟声没有替任何人指定位置。' });
  if (!has(state, 'cinema')) actions.push({ id: 'search_cinema', group: '星尘影院', label: '搜查银幕后方', note: '用手电照亮潮湿的脚印。' });
  if (has(state, 'signal') && !has(state, 'master_tape')) actions.push({ id: 'inspect_master_tape', group: '广播台', label: '检查空转的母带', note: '听完没有标签的七分钟录音。' });
  if (has(state, 'ward') && !has(state, 'birthday_card')) actions.push({ id: 'find_birthday_card', group: '医院旧儿科', label: '寻找未寄出的生日卡', note: '追查一张被藏进墙缝的手绘卡片。' });
  if (has(state, 'archive') && !has(state, 'train_ticket')) actions.push({ id: 'search_ticket_booth', group: '镇口旧票亭', label: '拼合第七张火车票', note: '寻找撤离前夜被撕开的票根。' });
  if (has(state, 'signal') && has(state, 'archive') && has(state, 'ward') && !has(state, 'decoded')) actions.push({ id: 'decode_tape', group: '广播台', label: '破译第十三秒', note: '把电波、名单和病房数字放到同一条时间轴。' });
  if (has(state, 'decoded') && !has(state, 'order_file')) actions.push({ id: 'interview_evelyn', group: '撤离指挥部', label: '追问封存报告', note: '让伊芙琳说出她删掉的那一页。' });
  if (has(state, 'decoded') && !has(state, 'shared_dream')) actions.push({ id: 'enter_shared_dream', group: '无梦病房', label: '进入共梦', note: '和诺亚一起听见门铃后的声音。' });
  if (has(state, 'decoded') && !has(state, 'restored_reel')) actions.push({ id: 'restore_reel', group: '星尘影院', label: '修复生日胶片', note: '让被剪掉的一段画面重新显影。' });
  if (readyForChoice(state) && !state.flags.decision) {
    actions.push({ id: 'tell_order', group: '抉择', label: '把破译结果交给撤离指挥部', note: '获得秩序与武器，也失去一部分自由。' });
    actions.push({ id: 'trust_sensitive', group: '抉择', label: '请感知者进入讯号', note: '获得直觉与风险。' });
    actions.push({ id: 'keep_silent', group: '抉择', label: '暂时不信任何人', note: '保留真相，但没人能替你承担后果。' });
  }
  if (readyForChoice(state) && state.flags.decision) {
    actions.push({ id: 'evacuate', group: '终局', label: '带着证据撤离', note: '结束第一章，保住眼前的人。' });
    actions.push({ id: 'broadcast_warning', group: '终局', label: '向过去播送警告', note: '将讯号反向送回第零夜。' });
    actions.push({ id: 'follow_static', group: '终局', label: '独自前往旧水塔', note: '追踪第七个孩子。危险极高。' });
  }
  return actions.map((action) => ({ ...action, cost: ACTION_COSTS[action.id] ?? 0, side: SIDE_ACTION_IDS.has(action.id) }));
}

export function takeAction(state, actionId, actor) {
  if (state.status !== 'active') throw new Error('这一案件已经结算。请新开一局来探索另一条路线。');
  if (!availableActions(state).some((item) => item.id === actionId)) throw new Error('这个行动当前不可用。先检查案件档案和已掌握的证据。');
  state._actingActor = String(actor || '').trim().slice(0, 24) || null;
  const events = {
    scan_frequency: () => { addEvidence(state, 'signal'); addLog(state, '你把磁带倒放。童声不再呼救，而是在重复旧水塔的坐标；每隔十三秒，录音里都会多出一次不属于孩子的呼吸。'); spend(state, 4); },
    search_archive: () => { addEvidence(state, 'archive'); state.trust.town += 1; addLog(state, '地下档案室冷得像墓穴。褪色名单的第七行被刮掉，碳纸压痕却还在：这个孩子从未被正式登记。'); spend(state, 5); },
    visit_ward: () => { addEvidence(state, 'ward'); addLog(state, '病房里没有人值班，电话听筒却一次次被放回原处。病人醒来时都写着“不要让钟响第十三次”，然后立刻忘记。'); spend(state, 6); },
    read_reverse_carbon: () => { state.flags.riverReceiptRead = true; addLog(state, '你没有替潮湿的字迹补上任何结论。复写纸在灯下显出一行旧地址：等有人能亲口回答，再来。', 'carry'); },
    listen_fourteenth_bell: () => { state.flags.fourteenthBellHeard = true; addLog(state, '钟声余韵落在水塔铁梯上。你等了很久，没有新的指令，只有镇子远处各自亮起、又各自熄灭的灯。', 'carry'); },
    search_cinema: () => { addEvidence(state, 'cinema'); addLog(state, '星尘影院仍在放映一卷旧儿童节目。银幕后没有怪物，只有一枚没有倒影的校徽；胶片最后一帧倒着写：不要去找。'); spend(state, 7); },
    inspect_master_tape: () => { addEvidence(state, 'master_tape'); addLog(state, '设备间的无标签母带空转了七分钟。呼吸与铅笔划纸声之后，童声从七数到一；它没有求救，只问自己是不是被调得太小了。'); spend(state, 3); },
    find_birthday_card: () => { addEvidence(state, 'birthday_card'); addLog(state, '旧儿科墙缝里藏着一张生日卡，笔迹写着“给奥利”。药房取药号指向太平间；有人曾想照顾他，却不敢把名字留在任何正式表格上。'); spend(state, 4); },
    search_ticket_booth: () => { addEvidence(state, 'train_ticket'); state.trust.town += 1; addLog(state, '票亭抽屉里有六张完整儿童票。第七张被撕成两半，一半夹在撤离公告背后；守夜人说那晚他听见有人数到七，却没有勇气回头。'); spend(state, 4); },
    decode_tape: () => { addEvidence(state, 'decoded'); state.chapter = 2; state.day = Math.max(state.day, 2); addLog(state, '四类证据叠在同一条时间轴上。你终于明白：讯号不是来自过去，而是从一次已经失败的未来折返；第零夜，正是现在。第二夜开始了，三个活着的人各自握着一段你没听过的真相。', 'reveal'); spend(state, 4); },
    interview_evelyn: () => { addEvidence(state, 'order_file'); state.trust.order += 1; addLog(state, has(state, 'birthday_card') ? '伊芙琳看见生日卡后沉默很久。她承认医院里曾有人替奥利准备过蛋糕，但撤离命令下来时，所有人都同意把这件事写成“统计误差”。她终于交出封存报告第七页。' : '伊芙琳从铁柜深处拿出封存报告。1983 年她亲手删掉第七页，因为那页只写着一句无法归档的话：奥利没有失踪，他从一开始就没人承认他来过。'); spend(state, 5); },
    enter_shared_dream: () => { addEvidence(state, 'shared_dream'); state.trust.sensitive += 1; addLog(state, '诺亚戴上旧耳机，带你进入病人共享的走廊。门铃响了十二次；第十三次之前，门外的孩子问你：如果我记得你，你能不能也记得我？'); spend(state, 7); },
    restore_reel: () => { addEvidence(state, 'restored_reel'); state.trust.town += 1; addLog(state, '玛拉把胶片一帧帧粘回去。生日桌旁原本有七把椅子，镜头外有人反复把最小的那把剪掉；奥利的笑声因此只剩在噪点里。'); spend(state, 5); },
    tell_order: () => { state.flags.decision = actionId; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.order += 2; addLog(state, '第三夜，伊芙琳带来封锁命令和一把车钥匙。她把原始磁带交还给你：这一次，决定权不该再被她藏进铁柜。', 'choice'); spend(state, 6); },
    trust_sensitive: () => { state.flags.decision = actionId; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.sensitive += 2; addLog(state, '第三夜，诺亚递来那只旧耳机。静音不再空无一物；你听见奥利在水塔上等着，像等一个终于肯按响门铃的人。', 'choice'); spend(state, 6); },
    keep_silent: () => { state.flags.decision = actionId; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; addLog(state, '第三夜，你把三段证词锁回广播台。窗外有人轻敲玻璃，说它不想被拯救，只想不再被剪掉。第七次钟声之后，你数到了第八下。', 'choice'); spend(state, 3); },
    evacuate: () => { finish(state, 'dawn_evacuation'); if (has(state, 'birthday_card')) addBonusFragment(state, '未寄出的生日卡', '伊芙琳把生日卡压进报告夹。她说这次不会再把它锁起来；车队离开时，那张卡终于有了一个可以寄出的地址。'); },
    broadcast_warning: () => { finish(state, state.flags.decision === 'keep_silent' && has(state, 'cinema') && readyForChoice(state) && state.corruption < 85 ? 'night_zero' : 'echo_survivor'); if (has(state, 'master_tape')) addBonusFragment(state, '空转的母带', '你把母带接入发射机。未来的录音没有消失，只是第一次不再被调小；远处有人在七秒后轻轻回答。'); if (has(state, 'train_ticket')) addBonusFragment(state, '第七张火车票', '警告穿过旧票亭的窗。1983 年的某个孩子没有上那班车，却有人终于转过身来牵住了他。'); },
    follow_static: () => { finish(state, 'silent_substitute'); if (has(state, 'train_ticket')) addBonusFragment(state, '第七张火车票', '水塔底部有一只铁盒，里面放着其余六张票。你手里的第七张终于拼合完整，终点依旧空白。'); },
  };
  events[actionId](); state.updatedAt = new Date().toISOString(); delete state._actingActor; return state;
}

export function publicState(state) { return { id: state.id, case: CASE_INFO, alias: state.alias, opening: state.opening, chapter: state.chapter, status: state.status, day: state.day, watch: state.watch, actionsLeft: state.actionsLeft, corruption: state.corruption, trust: state.trust, evidence: state.evidence, locations: LOCATIONS, objectives: caseObjectives(state), log: state.log, ending: state.ending, updatedAt: state.updatedAt, availableActions: availableActions(state) }; }
