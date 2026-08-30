const OPENINGS = {
  red_ribbon: { id: 'red_ribbon', title: '第七排的红色名条', subtitle: '它要求你代替一名失联者完成今年的发言。', firstLog: '第七排座位放着一张红色名条，写着 1983 年失联者的姓名。你坐下后，名条翻到背面，印出你的名字：请代替他完成今年的发言。', bonus: 'red_ribbon' },
  looping_siren: { id: 'looping_siren', title: '永远三十秒的警报', subtitle: '警报在第十三秒倒回开头，控制盒里夹着旧演练卡。', firstLog: '民防警报只该响三十秒，却在第十三秒倒回开头。彼得拆开控制盒，里面夹着一张旧演练卡：每个位置都被标成“必须有人”。', bonus: 'looping_siren' },
  blank_program: { id: 'blank_program', title: '空白的节目单尾页', subtitle: '它一边写下尚未到场者的名字，一边将它们划掉。', firstLog: '节目单最后一页印着“纪念至此结束”。纸背却不断写出尚未到场者的名字，随后又将它们一笔一笔划掉。', bonus: 'blank_program' },
};

const EVIDENCE = {
  red_ribbon: { id: 'red_ribbon', title: '第七排的红色名条', category: '纪念', detail: '它将今年的记录员分配成五年前的失联者。' },
  looping_siren: { id: 'looping_siren', title: '循环警报的演练卡', category: '纪念', detail: '每个位置都被写成“必须有人”。' },
  blank_program: { id: 'blank_program', title: '被划掉的节目单尾页', category: '纪念', detail: '缺席者被标作“已完成哀悼”。' },
  ceremony_program: { id: 'ceremony_program', title: '最后一次纪念节目单', category: '节目', detail: '完整仪式要求每段都由指定代表代读。' },
  drill_card: { id: 'drill_card', title: '固定角色演练卡', category: '节目', detail: '地图把没有出席的人自动删出安全区。' },
  duty_roster: { id: 'duty_roster', title: '五年座位与值班册', category: '值班', detail: '新人被安排填补死者、离镇者与拒绝出席者的位置。' },
  thirteenth_rule: { id: 'thirteenth_rule', title: '第十三分钟规则', category: '规则', detail: '空位未填满，仪式就拒绝进入下一分钟。' },
  grace_choice: { id: 'grace_choice', title: '格蕾丝的缺席栏', category: '参与', detail: '她希望有人能选择不发言，却不因此被从地图上划掉。' },
  peter_choice: { id: 'peter_choice', title: '彼得的替补卡', category: '参与', detail: '程序需要复核与替换，而不是永久角色。' },
  june_choice: { id: 'june_choice', title: '琼的空白路线卡', category: '参与', detail: '她拒绝被替代，也保留明天再决定是否参与的权利。' },
  bell_tape: { id: 'bell_tape', title: '未播放的钟声录音', category: '旧物', detail: '试音曾经发生，却没有进入正式复核流程。' },
  patched_ribbon: { id: 'patched_ribbon', title: '被缝补的红色名条', category: '旧物', detail: '五年里，不同学生曾被要求代替同一个人站在第七排。' },
  hillside_map: { id: 'hillside_map', title: '手画的山坡小路', category: '旧物', detail: '不在纪念会名单上的住户，画出了今年才出现的避险路线。' },
  open_table: { id: 'open_table', title: '开放长桌记录', category: '轮值', detail: '路线、联系、拒绝参与与下次确认可以并列存在。' },
};

const LOCATIONS = [
  { id: 'seventh_row', title: '体育馆第七排', hint: '红色名条正等待下一个人替旧名字坐下。' },
  { id: 'stage', title: '纪念日讲台', hint: '节目单要求每段记忆都必须有人代读。' },
  { id: 'siren_room', title: '民防警报控制室', hint: '第十三秒后的警报，拒绝走进下一分钟。' },
  { id: 'roster_table', title: '座位与值班桌', hint: '同一批名字被安排了五年。' },
  { id: 'broadcast_booth', title: '体育馆广播室', hint: '一卷没有播放过的试音带还在等复核。' },
  { id: 'memorial_box', title: '器材室纪念箱', hint: '名条的缝线下，藏着被替换过的人名。' },
  { id: 'back_noticeboard', title: '后门公告板', hint: '一条新山坡小路不在正式避险图上。' },
  { id: 'center_court', title: '体育馆中央长桌', hint: '危险：地图、纪念栏和归还窗口都在等待被拆开。' },
];

const ENDINGS = {
  finished_memorial: { id: 'finished_memorial', title: '已结束的纪念', summary: '空椅被代坐，旧名被代读，警报止于六点十三分。暮湾获得一个完整终点；来年的避险图却仍让同一批人回到同一排。', fragment: '撕下的红色名条' },
  silent_morning: { id: 'silent_morning', title: '没有鸣响的早晨', summary: '节目单被撕下，警报线被拔掉，没人再被分配旧角色。暴雨前的准备却散回各家各户，像一张没能摊开的地图。', fragment: '沉默的警报按钮' },
  rotating_map: { id: 'rotating_map', title: '轮值的地图', summary: '纪念、演练和拒绝参与被拆开。每条路线都有当下愿意负责的人，也保留空缺、替换与下次确认日期。', fragment: '可替换的值班牌' },
  fourteenth_watch: { id: 'fourteenth_watch', title: '第十四分钟仍有人在', summary: '开放长桌留下路线、联系与拒绝参与的并列位置。警报越过第十三分钟，响到第十四分钟后才停下；暮湾没有答案，却决定不让同一批人替所有人留下。', fragment: '第十四分钟的值班哨', hidden: true },
};

export const ENDING_CATALOG = [
  { id: 'finished_memorial', title: '已结束的纪念', fragment: '撕下的红色名条', hint: '让仪式在完整代读中结束。' },
  { id: 'silent_morning', title: '没有鸣响的早晨', fragment: '沉默的警报按钮', hint: '停止所有人被安排的纪念与演练。' },
  { id: 'rotating_map', title: '轮值的地图', fragment: '可替换的值班牌', hint: '让地图按照当下的人持续更新。' },
  { id: 'fourteenth_watch', title: '？？？', fragment: '未知残响', hint: '下一次，不必由同一批人留下。', hidden: true },
];

export const CASE_INFO = {
  id: 'chapter-six', title: '纪念日的第十四分钟', series: '裂隙档案 · 第六案', premise: '洪水纪念日卡在第十三分钟，节目单与避险图要求暮湾用固定角色填满每一个空位。',
  openings: Object.values(OPENINGS).map(({ id, title, subtitle }) => ({ id, title, subtitle })), archive: ENDING_CATALOG,
  evidenceCatalog: Object.values(EVIDENCE).map(({ id, title, category }) => ({ id, title, category })), evidenceCount: 14,
};

const has = (state, id) => state.evidence.some((item) => item.id === id);
const addEvidence = (state, id) => { if (!has(state, id)) state.evidence.push({ ...EVIDENCE[id] }); };
const addLog = (state, text, kind = 'event') => state.log.unshift({ id: `${Date.now()}-${state.log.length}`, day: state.day, kind, text, actor: state._actingActor || null });
const coreReady = (state) => ['ceremony_program', 'drill_card', 'duty_roster'].every((id) => has(state, id));
const choiceReady = (state) => ['grace_choice', 'peter_choice', 'june_choice'].every((id) => has(state, id));
const relicsReady = (state) => ['bell_tape', 'patched_ribbon', 'hillside_map'].every((id) => has(state, id));
const hiddenReady = (state) => choiceReady(state) && relicsReady(state) && has(state, 'open_table') && !state.flags.oldPlan;

const ACTION_COSTS = {
  read_ceremony_program: 2, inspect_drill_card: 3, compare_duty_roster: 2, expose_thirteenth_rule: 1,
  speak_grace: 3, speak_peter: 3, speak_june: 3,
  restore_bell_tape: 2, unpick_red_ribbon: 2, add_hillside_path: 2, keep_old_plan: 1,
  choose_final_memorial: 1, choose_cancel_ceremony: 1, choose_rotating_map: 1,
  invite_unlisted: 2, finish_memorial: 0, silence_siren: 0, file_rotating_map: 0, open_long_table: 0, mark_unlisted_chair: 0,
};
const SIDE_ACTION_IDS = new Set(['restore_bell_tape', 'unpick_red_ribbon', 'add_hillside_path', 'keep_old_plan', 'invite_unlisted', 'mark_unlisted_chair']);

export function createCaseState({ id, alias = '记录员', opening = 'red_ribbon' }) {
  const selected = OPENINGS[opening] || OPENINGS.red_ribbon;
  const state = {
    id, caseId: CASE_INFO.id, title: CASE_INFO.title, alias: String(alias).trim().slice(0, 24) || '记录员', opening: selected.id,
    chapter: 1, status: 'active', day: 1, watch: '18:00', actionsLeft: 3, corruption: 12,
    trust: { presence: 0, practice: 0, future: 0, time: 0 }, evidence: [], flags: { decision: null, oldPlan: false, unlistedChair: false, unlistedChairMarked: false }, ending: null, log: [],
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  };
  addEvidence(state, selected.bonus); addLog(state, selected.firstLog, 'opening'); return state;
}

export function applyCarry(state, carriedEndings) {
  if (!Array.isArray(carriedEndings?.['chapter-five']) || !carriedEndings['chapter-five'].includes('open_window')) return state;
  state.flags.unlistedChair = true;
  addLog(state, '体育馆最后一排多了一把没有编号的折椅。椅背上只夹着一张联系卡：若有人愿意认领，请先让他决定自己要不要留下。', 'carry');
  return state;
}

function finish(state, endingId) {
  state.status = 'resolved'; state.ending = { ...ENDINGS[endingId] };
  addLog(state, `第六章结算：${state.ending.title}。获得「${state.ending.fragment}」。`, 'ending');
}
function spend(state, danger = 2) {
  state.actionsLeft -= 1; state.corruption = Math.min(100, state.corruption + danger);
  if (state.actionsLeft <= 0 && state.status === 'active') {
    state.day += 1; state.actionsLeft = 3; state.corruption = Math.min(100, state.corruption + 3);
    state.watch = state.day === 2 ? '00:13' : state.day >= 3 ? '05:20' : '21:30';
    addLog(state, `体育馆的钟跳过一格。第 ${state.day} 夜开始，警报仍卡在第十三分钟的门槛上。`, 'clock');
  }
  if (state.corruption >= 100) finish(state, 'finished_memorial');
}

export function caseObjectives(state) {
  const first = ['ceremony_program', 'drill_card', 'duty_roster'].filter((id) => has(state, id)).length;
  const second = ['grace_choice', 'peter_choice', 'june_choice'].filter((id) => has(state, id)).length;
  return [
    { id: 'night-one', act: 1, title: '仪式不是地图', detail: state.chapter > 1 ? '你已看见空位如何让第十三分钟不断归零。' : `核对仪式如何替未来分配人 ${first}/3。`, complete: has(state, 'thirteenth_rule') },
    { id: 'night-two', act: 2, title: '谁愿意继续值班', detail: state.chapter < 2 ? '先拆开节目单、演练卡与座位册的共同规则。' : `听见三个人如何重新选择参与 ${second}/3。`, complete: choiceReady(state) },
    { id: 'night-three', act: 3, title: '第十四分钟', detail: state.status === 'resolved' ? `本时间线已获得：${state.ending.fragment}。` : state.chapter < 3 ? '三份自主参与记录齐全后，中央长桌会摆出来。' : state.flags.decision === 'rotating' ? '决定长桌是否向未列名的人开放。' : '决定暮湾让什么在第十三分钟后继续。', complete: state.status === 'resolved' },
  ];
}

export function availableActions(state) {
  if (state.status !== 'active') return [];
  const actions = [];
  if (!has(state, 'ceremony_program')) actions.push({ id: 'read_ceremony_program', group: '纪念日讲台', label: '阅读最后一次纪念节目单', note: '确认缺席者怎样被写成“已完成哀悼”。' });
  if (!has(state, 'drill_card')) actions.push({ id: 'inspect_drill_card', group: '民防警报控制室', label: '检查固定角色演练卡', note: '找出避险地图如何删去不在场的人。' });
  if (!has(state, 'duty_roster')) actions.push({ id: 'compare_duty_roster', group: '座位与值班桌', label: '核对五年座位与值班册', note: '确认新人被安排去填补了谁的位置。' });
  if (state.flags.unlistedChair && !state.flags.unlistedChairMarked) actions.push({ id: 'mark_unlisted_chair', group: '体育馆看台', label: '为未列名椅子留牌', note: '保留联系办法，而不是替缺席者补上角色。' });
  if (coreReady(state) && !has(state, 'thirteenth_rule')) actions.push({ id: 'expose_thirteenth_rule', group: '民防警报控制室', label: '叠放仪式与演练记录', note: '找出第十三分钟为什么拒绝结束。' });
  if (has(state, 'thirteenth_rule') && !has(state, 'grace_choice')) actions.push({ id: 'speak_grace', group: '纪念日讲台', label: '听格蕾丝留下缺席栏', note: '让不发言不再被当作遗忘。' });
  if (has(state, 'thirteenth_rule') && !has(state, 'peter_choice')) actions.push({ id: 'speak_peter', group: '民防警报控制室', label: '请彼得写下替补卡', note: '让演练程序能被复核与接替。' });
  if (has(state, 'thirteenth_rule') && !has(state, 'june_choice')) actions.push({ id: 'speak_june', group: '体育馆第七排', label: '让琼保留路线卡空白', note: '让她自己决定是否、何时参与今年的避险。' });
  if (has(state, 'thirteenth_rule') && !has(state, 'bell_tape')) actions.push({ id: 'restore_bell_tape', group: '体育馆广播室', label: '复原未播放的钟声录音', note: '把被遗漏的试音写回复核流程。' });
  if (has(state, 'thirteenth_rule') && !has(state, 'patched_ribbon')) actions.push({ id: 'unpick_red_ribbon', group: '器材室纪念箱', label: '拆开被缝补的红色名条', note: '找回五年来被安排填补空位的人。' });
  if (has(state, 'thirteenth_rule') && !has(state, 'hillside_map')) actions.push({ id: 'add_hillside_path', group: '后门公告板', label: '标出山坡新路', note: '让今年才出现的避险线进入地图。' });
  if (has(state, 'thirteenth_rule') && !state.flags.oldPlan) actions.push({ id: 'keep_old_plan', group: '座位与值班桌', label: '沿用旧演练表', note: '能立即让警报稳定，却把所有人重新钉回旧位置。' });
  if (choiceReady(state) && !state.flags.decision) {
    actions.push({ id: 'choose_final_memorial', group: '体育馆中央长桌', label: '完成最后纪念', note: '让所有空位由他人代读，换取一个完整终点。' });
    actions.push({ id: 'choose_cancel_ceremony', group: '体育馆中央长桌', label: '取消全部仪式', note: '停止每个人被安排的纪念与演练。' });
    actions.push({ id: 'choose_rotating_map', group: '体育馆中央长桌', label: '建立轮值地图', note: '拆开纪念、演练与拒绝参与的权利。' });
  }
  if (state.flags.decision === 'final') actions.push({ id: 'finish_memorial', group: '终局', label: '代读最后一个空位', note: '让警报在第十三分钟停止。' });
  if (state.flags.decision === 'cancel') actions.push({ id: 'silence_siren', group: '终局', label: '拔下警报线', note: '让体育馆回到没有分配角色的清晨。' });
  if (state.flags.decision === 'rotating') {
    if (relicsReady(state) && !has(state, 'open_table')) actions.push({ id: 'invite_unlisted', group: '体育馆中央长桌', label: '邀请未列名住户补充地图', note: '允许他们只留下路线、联系办法或拒绝参与中的任一项。' });
    actions.push({ id: 'file_rotating_map', group: '终局', label: '交付轮值地图', note: '让每条路线保留替补、空缺与下次确认。' });
    if (hiddenReady(state)) actions.push({ id: 'open_long_table', group: '终局', label: '摆开开放长桌', note: '让纪念栏、地图和归还窗口不再互相吞没。' });
  }
  return actions.map((action) => ({ ...action, cost: ACTION_COSTS[action.id] ?? 0, side: SIDE_ACTION_IDS.has(action.id) }));
}

export function takeAction(state, actionId, actor) {
  if (state.status !== 'active') throw new Error('这一案件已经结算。请新开一局来探索另一条路线。');
  if (!availableActions(state).some((item) => item.id === actionId)) throw new Error('这个行动当前不可用。先检查案件档案和已掌握的证据。');
  state._actingActor = String(actor || '').trim().slice(0, 24) || null;
  const events = {
    read_ceremony_program: () => { addEvidence(state, 'ceremony_program'); addLog(state, '节目单写着“最后一次纪念”。每段都由指定代表代读；缺席者旁边被盖上“已完成哀悼”，像不来就已经把话说完。'); spend(state, 2); },
    inspect_drill_card: () => { addEvidence(state, 'drill_card'); addLog(state, '演练卡把每条路线绑在一个固定角色上。没有出席纪念会的住户被自动删出安全区，仿佛不来听故事的人也不需要回家的路。'); spend(state, 3); },
    compare_duty_roster: () => { addEvidence(state, 'duty_roster'); addLog(state, '五年座位册里，同一批人坐在同一排、做同一种见证。新人被填进死者、离镇者和拒绝出席者的位置，像空椅比活人更需要完整。'); spend(state, 2); },
    mark_unlisted_chair: () => { state.flags.unlistedChairMarked = true; addLog(state, '你没有给椅子贴上名字，只把联系卡翻到正面。看台风穿过折椅，纸角微微抬起，像有人终于被允许晚一点再回答。', 'carry'); },
    expose_thirteenth_rule: () => { addEvidence(state, 'thirteenth_rule'); state.chapter = 2; state.day = Math.max(state.day, 2); addLog(state, '节目单、演练卡与座位册叠在一起：警报不是坏了，它在等每个空位被填满。暮湾把记忆做成必须完成的仪式，于是第十三分钟不肯让时间走向下一分钟。', 'reveal'); spend(state, 1); },
    speak_grace: () => { addEvidence(state, 'grace_choice'); state.trust.presence += 1; addLog(state, '格蕾丝把主持词折起来，没有撕。她说自己想让今年成为最后一次，不是想忘记谁；她只是希望明年有人可以不发言，而不必证明自己忘了。'); spend(state, 3); },
    speak_peter: () => { addEvidence(state, 'peter_choice'); state.trust.practice += 1; addLog(state, '彼得在演练卡背面添了三格：替补、复核、暂缺。他没有说旧表错了，只说如果自己病了，警报也不该跟着失去声音。'); spend(state, 3); },
    speak_june: () => { addEvidence(state, 'june_choice'); state.trust.future += 1; addLog(state, '琼剪开红色名条，里面掉出更早的一条布，字迹潦草：留空也可以。她翻过布条，背面什么也没有。新路线卡放在旁边，她碰了一下又收回手：我明天再来决定。'); spend(state, 3); },
    restore_bell_tape: () => { addEvidence(state, 'bell_tape'); addLog(state, '试音带证明警报曾被提前测试，只是没有进入复核流程。彼得把它夹进维护册，没有在上面写任何一个该被追责的名字。', 'side'); spend(state, 2); },
    unpick_red_ribbon: () => { addEvidence(state, 'patched_ribbon'); addLog(state, '红色名条被拆开，背面叠着五年里不同学生的名字。最早那层没有名字，只有一句：留空也可以。', 'side'); spend(state, 2); },
    add_hillside_path: () => { addEvidence(state, 'hillside_map'); addLog(state, '公告板后的手画地图标着今年新修的山坡小路。绘图人没参加纪念会，名字被系统删掉；可雨来时，这条路可能比旧桥更安全。', 'side'); spend(state, 2); },
    keep_old_plan: () => { state.flags.oldPlan = true; state.trust.time += 1; addLog(state, '你沿用旧演练表。警报立刻稳定下来，红色名条也各自回到熟悉的椅背；但新路、替补和拒绝参与全被挤出了纸面。', 'choice'); spend(state, 1); },
    choose_final_memorial: () => { state.flags.decision = 'final'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.time += 1; addLog(state, '格蕾丝把空白发言稿递给每一排。每一把空椅都将由别人代读，节目单终于接近它一直等待的完整。', 'choice'); spend(state, 1); },
    choose_cancel_ceremony: () => { state.flags.decision = 'cancel'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.presence += 1; addLog(state, '节目单被从讲台取下，彼得松开警报按钮。没有人再被安排旧角色；但雨前的避险图也失去了把所有人带到同一张桌子的机会。', 'choice'); spend(state, 1); },
    choose_rotating_map: () => { state.flags.decision = 'rotating'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.practice += 1; addLog(state, '地图按当下住户重新展开。纪念栏、路线和拒绝参与被拆成三张可以分别填写的纸；没有哪一张要求先把另一张完成。', 'choice'); spend(state, 1); },
    invite_unlisted: () => { addEvidence(state, 'open_table'); addLog(state, '未列名住户来到长桌：有人留下联系方式，有人只说不愿出席，有人把自家门前的坡度写进地图。没有人被要求三件都交代；未回答与拒绝参与第一次都被当作可保留的信息。', 'side'); spend(state, 2); },
    finish_memorial: () => finish(state, 'finished_memorial'),
    silence_siren: () => finish(state, 'silent_morning'),
    file_rotating_map: () => finish(state, 'rotating_map'),
    open_long_table: () => finish(state, 'fourteenth_watch'),
  };
  events[actionId](); state.updatedAt = new Date().toISOString(); delete state._actingActor; return state;
}

export function publicState(state) {
  return {
    id: state.id, case: CASE_INFO, alias: state.alias, opening: state.opening, chapter: state.chapter, status: state.status,
    day: state.day, watch: state.watch, actionsLeft: state.actionsLeft, corruption: state.corruption, trust: state.trust,
    evidence: state.evidence, locations: LOCATIONS, objectives: caseObjectives(state), log: state.log, ending: state.ending,
    updatedAt: state.updatedAt, availableActions: availableActions(state),
  };
}
