const OPENINGS = {
  ticket_stub: { id: 'ticket_stub', title: '没有终点的票根', subtitle: '雨水送来半张车票，背面写着：别让他上车。', firstLog: '半张车票从广播台门缝滑进来，检票孔周围全是湿脚印。票背面的字被雨晕开，只剩一句：别让他上车。', bonus: 'ticket_stub' },
  station_bell: { id: 'station_bell', title: '第十三分钟的站铃', subtitle: '停电的旧站钟在 00:13 自行敲响。', firstLog: '候车室挂钟停在洪水当夜的 23:47，钟面却横着一道新裂纹。没有电的旧站钟仍在 00:13 敲响；第十三下未落，月台尽头已经站着一个影子，像在等一封迟到多年的信。', bonus: 'bell_gear' },
  freight_manifest: { id: 'freight_manifest', title: '没有乘客的货运单', subtitle: '不存在的列车，载货栏却写着三名活人。', firstLog: '罗文带来一张刚打印的货运单。列车编号不存在，载货栏却写着三名仍在暮湾的人；纸角还留着新鲜的雨水。', bonus: 'manifest' },
};

const EVIDENCE = {
  ticket_stub: { id: 'ticket_stub', title: '无名票根', category: '车票', detail: '终点被水渍抹去，检票孔却像刚被人按过。' },
  bell_gear: { id: 'bell_gear', title: '站钟齿轮', category: '站钟', detail: '齿轮每转一圈，停运铁轨上就亮起一盏灯。' },
  manifest: { id: 'manifest', title: '午夜货运单', category: '货运', detail: '不存在的列车，将三名活人写进了载货栏。' },
  unsent_letter: { id: 'unsent_letter', title: '未寄出的求救信', category: '承诺', detail: '安雅没有忘记寄信；她只是停在邮筒前，没敢放手。' },
  tunnel_tape: { id: 'tunnel_tape', title: '货运隧道录音', category: '承诺', detail: '凯斯答应带儿子离开。磁带里却有人说：我会替你去。' },
  flood_log: { id: 'flood_log', title: '晚十三分钟的洪水日志', category: '承诺', detail: '罗文不是没拉下闸门，而是让警报迟到了十三分钟。' },
  departure_board: { id: 'departure_board', title: '不靠站时刻表', category: '破译', detail: '列车没有终点；它只记录每个人不敢说出口的承诺。' },
  anya_shadow: { id: 'anya_shadow', title: '安雅的影子证词', category: '影子', detail: '它会把信送达，却想让安雅忘记自己曾经停步。' },
  keith_shadow: { id: 'keith_shadow', title: '凯斯的影子证词', category: '影子', detail: '它愿意替凯斯离开，也愿意让孩子从此忘记父亲。' },
  rowan_shadow: { id: 'rowan_shadow', title: '罗文的影子证词', category: '影子', detail: '它能让洪水回到过去，代价是让现在的暮湾从未得救。' },
};

const LOCATIONS = [
  { id: 'station', title: '暮湾旧站', hint: '挂钟停在 23:47；00:13，停运的信号灯会再亮十三分钟。' },
  { id: 'lost_found', title: '失物招领室', hint: '未被领取的东西比人更愿意说真话。' },
  { id: 'tunnel', title: '货运隧道', hint: '潮湿的混响里混着另一道更年轻的声音。' },
  { id: 'stationmaster', title: '站长办公室', hint: '一份被涂改的洪水日志锁在铁柜里。' },
  { id: 'platform', title: '第零月台', hint: '列车从不真正靠站，却总有人在这里告别。' },
];

const ENDINGS = {
  no_timetable: { id: 'no_timetable', title: '没有时刻表的清晨', summary: '罗文亲手撕毁总时刻表，信号灯从此熄灭。没人能重来那一夜了；安雅和凯斯带着没有完成的告别继续活下去，铁轨在晨雾里终于像普通的铁轨。', fragment: '撕碎的站台时刻表' },
  delivered_farewell: { id: 'delivered_farewell', title: '已送达的告别', summary: '三份承诺按原样寄出，列车载着影子离开。镇民记得失去，却再也说不清为何会痛；那些空白成了他们继续生活所要支付的邮资。', fragment: '潮湿的邮戳' },
  thirteenth_minute: { id: 'thirteenth_minute', title: '永远第十三分钟', summary: '记录员把自己的未兑现承诺写进空白车票，留在月台做见证者。三名镇民保留了完整记忆；从此每一案最安静的深夜，你都可能听见不存在的铁轨上有列车经过。', fragment: '空白车票' },
  unarrived_destination: { id: 'unarrived_destination', title: '未抵达的终点', summary: '你没有让影子代替任何人，也没有让列车替任何人收走痛苦。三名原主亲自说完告别，售票员第一次剪下了一张没有乘客的票。列车穿过暮湾，却没有带走任何一个人。', fragment: '反向检票钳', hidden: true },
};

export const ENDING_CATALOG = [
  { id: 'no_timetable', title: '没有时刻表的清晨', fragment: '撕碎的站台时刻表', hint: '让列车永远失去靠站的机会。' },
  { id: 'delivered_farewell', title: '已送达的告别', fragment: '潮湿的邮戳', hint: '让告别抵达它原本的收件人。' },
  { id: 'thirteenth_minute', title: '永远第十三分钟', fragment: '空白车票', hint: '有人必须成为下一位见证者。' },
  { id: 'unarrived_destination', title: '？？？', fragment: '未知残响', hint: '替人说出口，不等于让他真的告别。', hidden: true },
];
export const CASE_INFO = { id: 'chapter-two', title: '不靠站的末班车', series: '裂隙档案 · 第二案', premise: '午夜列车接走未兑现承诺的人，却把他们的影子留在月台。', openings: Object.values(OPENINGS).map(({ id, title, subtitle }) => ({ id, title, subtitle })), archive: ENDING_CATALOG, evidenceCatalog: Object.values(EVIDENCE).map(({ id, title, category }) => ({ id, title, category })), evidenceCount: 10 };

const has = (state, id) => state.evidence.some((item) => item.id === id);
const addEvidence = (state, id) => { if (!has(state, id)) state.evidence.push({ ...EVIDENCE[id] }); };
const addLog = (state, text, kind = 'event') => state.log.unshift({ id: `${Date.now()}-${state.log.length}`, day: state.day, kind, text, actor: state._actingActor || null });
const readyForChoice = (state) => ['anya_shadow', 'keith_shadow', 'rowan_shadow'].every((id) => has(state, id));
const ACTION_COSTS = { search_lost_found: 4, repair_tunnel_tape: 6, review_flood_log: 5, read_departure_board: 4, speak_anya_shadow: 5, stop_keith_shadow: 6, confront_rowan_shadow: 6, trust_rowan: 5, trust_anya: 5, trust_keith: 4, tear_timetable: 0, send_train: 0, stay_platform: 0, compare_ticket_echo: 0 };
const SIDE_ACTION_IDS = new Set(['compare_ticket_echo']);

export function createCaseState({ id, alias = '记录员', opening = 'ticket_stub' }) {
  const selected = OPENINGS[opening] || OPENINGS.ticket_stub;
  const state = { id, caseId: CASE_INFO.id, title: CASE_INFO.title, alias: String(alias).trim().slice(0, 24) || '记录员', opening: selected.id, chapter: 1, status: 'active', day: 1, watch: '00:13', actionsLeft: 3, corruption: 16, trust: { order: 0, sensitive: 0, town: 0 }, evidence: [], flags: { decision: null, radioWarning: false, radioWarningRead: false }, ending: null, log: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  addEvidence(state, selected.bonus); addLog(state, selected.firstLog, 'opening'); return state;
}

export function applyCarry(state, carriedEndings) {
  if (!Array.isArray(carriedEndings?.['chapter-one']) || !carriedEndings['chapter-one'].includes('echo_survivor')) return state;
  state.flags.radioWarning = true;
  addLog(state, '你口袋里那半张车票的终点，和站牌上的模糊字迹重合了；像有一道被反向送出的警告，在这里先于列车抵达。', 'carry');
  return state;
}

function spend(state, danger = 5) {
  state.actionsLeft -= 1; state.corruption = Math.min(100, state.corruption + danger);
  if (state.actionsLeft <= 0 && state.status === 'active') { state.day += 1; state.actionsLeft = 3; state.corruption = Math.min(100, state.corruption + 6); addLog(state, `月台灯熄灭又亮起。第 ${state.day} 夜开始，列车仍会在 00:13 等十三分钟。`, 'clock'); }
  if (state.corruption >= 100) finish(state, 'thirteenth_minute');
}
function finish(state, endingId) { state.status = 'resolved'; state.ending = { ...ENDINGS[endingId] }; addLog(state, `第二章结算：${state.ending.title}。获得「${state.ending.fragment}」。`, 'ending'); }

export function caseObjectives(state) {
  const core = ['unsent_letter', 'tunnel_tape', 'flood_log'].filter((id) => has(state, id)).length;
  const shadows = ['anya_shadow', 'keith_shadow', 'rowan_shadow'].filter((id) => has(state, id)).length;
  return [
    { id: 'night-one', act: 1, title: '留在月台的影子', detail: state.chapter > 1 ? '你已读出时刻表的真正含义。' : `确认三份未兑现的承诺 ${core}/3。`, complete: has(state, 'departure_board') },
    { id: 'night-two', act: 2, title: '替你告别的人', detail: state.chapter < 2 ? '读出时刻表后才会出现。' : `听完三道影子的版本 ${shadows}/3。`, complete: readyForChoice(state) },
    { id: 'night-three', act: 3, title: '末班车从不靠站', detail: state.status === 'resolved' ? `本时间线已获得：${state.ending.fragment}。` : state.chapter < 3 ? '三道影子都说完后，月台会给出选择。' : '决定谁来承受未兑现承诺的重量。', complete: state.status === 'resolved' },
  ];
}

export function availableActions(state) {
  if (state.status !== 'active') return [];
  const actions = [];
  if (!has(state, 'unsent_letter')) actions.push({ id: 'search_lost_found', group: '失物招领室', label: '找出未寄出的求救信', note: '确认安雅为何没有把信放进邮筒。' });
  if (!has(state, 'tunnel_tape')) actions.push({ id: 'repair_tunnel_tape', group: '货运隧道', label: '修复隧道录音', note: '听清凯斯和儿子的离开约定。' });
  if (!has(state, 'flood_log')) actions.push({ id: 'review_flood_log', group: '站长办公室', label: '复原洪水日志', note: '查明罗文让警报迟到的原因。' });
  if (state.flags.radioWarning && !state.flags.radioWarningRead) actions.push({ id: 'compare_ticket_echo', group: '暮湾旧站', label: '比对票根与站牌', note: '确认那道来自第一案的警告为何先于列车抵达。' });
  if (['unsent_letter', 'tunnel_tape', 'flood_log'].every((id) => has(state, id)) && !has(state, 'departure_board')) actions.push({ id: 'read_departure_board', group: '暮湾旧站', label: '读出不靠站时刻表', note: '把三份承诺与午夜车次对照。' });
  if (has(state, 'departure_board') && !has(state, 'anya_shadow')) actions.push({ id: 'speak_anya_shadow', group: '第零月台', label: '听安雅的影子投信', note: '分辨它是在补偿，还是在取代。' });
  if (has(state, 'departure_board') && !has(state, 'keith_shadow')) actions.push({ id: 'stop_keith_shadow', group: '货运隧道', label: '拦下凯斯的影子', note: '别让孩子被一个更讨好的父亲带走。' });
  if (has(state, 'departure_board') && !has(state, 'rowan_shadow')) actions.push({ id: 'confront_rowan_shadow', group: '站长办公室', label: '质问罗文的影子', note: '确认它想修正的是过去，还是现在。' });
  if (readyForChoice(state) && !state.flags.decision) {
    actions.push({ id: 'trust_rowan', group: '抉择', label: '相信罗文，切断信号', note: '让列车永远失去靠站的机会。' });
    actions.push({ id: 'trust_anya', group: '抉择', label: '相信安雅，寄出告别', note: '让影子带着承诺离开。' });
    actions.push({ id: 'trust_keith', group: '抉择', label: '相信凯斯，留下见证者', note: '用一张空白票保全每个人的选择。' });
  }
  if (readyForChoice(state) && state.flags.decision) {
    actions.push({ id: 'tear_timetable', group: '终局', label: '撕毁总时刻表', note: '让列车永不再来。' });
    actions.push({ id: 'send_train', group: '终局', label: '让一班车真正出发', note: '把影子送往它们自己的终点。' });
    actions.push({ id: 'stay_platform', group: '终局', label: '替一个人留在月台', note: '把你的承诺写进空白车票。' });
  }
  return actions.map((action) => ({ ...action, cost: ACTION_COSTS[action.id] ?? 0, side: SIDE_ACTION_IDS.has(action.id) }));
}

export function takeAction(state, actionId, actor) {
  if (state.status !== 'active') throw new Error('这一案件已经结算。请新开一局来探索另一条路线。');
  if (!availableActions(state).some((item) => item.id === actionId)) throw new Error('这个行动当前不可用。先检查案件档案和已掌握的证据。');
  state._actingActor = String(actor || '').trim().slice(0, 24) || null;
  const events = {
    search_lost_found: () => { addEvidence(state, 'unsent_letter'); addLog(state, '失物招领室最深处有一封未寄出的求救信。安雅没有忘记地址；她站在邮筒前太久，直到信封和她的手一起被雨浸湿。'); spend(state, 4); },
    repair_tunnel_tape: () => { addEvidence(state, 'tunnel_tape'); addLog(state, '你从隧道积水里救出磁带。凯斯答应带儿子离开；录音末尾，一道更年轻的声音贴着话筒说：我会替你去。'); spend(state, 6); },
    review_flood_log: () => { addEvidence(state, 'flood_log'); addLog(state, '日志的涂改液被刮开。罗文不是没有拉下闸门，他只是让警报晚了十三分钟；他一直以为那能救住更多人。'); spend(state, 5); },
    compare_ticket_echo: () => { state.flags.radioWarningRead = true; addLog(state, '你把票根贴在站牌背面。水渍里的终点没有变清楚，只多出一句像从收音机里漏下的话：这次，别替任何人上车。', 'carry'); },
    read_departure_board: () => { addEvidence(state, 'departure_board'); state.chapter = 2; state.day = Math.max(state.day, 2); addLog(state, '三份承诺让时刻表显影。列车没有终点，它只记录那些不愿承认自己放弃过什么的人。第二夜，影子开始替原主练习告别。', 'reveal'); spend(state, 4); },
    speak_anya_shadow: () => { addEvidence(state, 'anya_shadow'); state.trust.sensitive += 1; addLog(state, '安雅的影子把信投进夜班邮车。它说只要信能送达，安雅就不必再痛；可它避开了一个事实：从此安雅也不会记得自己为何要道歉。'); spend(state, 5); },
    stop_keith_shadow: () => { addEvidence(state, 'keith_shadow'); state.trust.town += 1; addLog(state, '凯斯的影子牵着孩子走向月台。它比凯斯更温柔、更勇敢，也更像一个完美的替身；孩子回头时，已经叫不出父亲的名字。'); spend(state, 6); },
    confront_rowan_shadow: () => { addEvidence(state, 'rowan_shadow'); state.trust.order += 1; addLog(state, '罗文的影子承诺把洪水留在过去。它没说的是：若过去被重写，现在的暮湾会失去当年被救下的每个人。'); spend(state, 6); },
    trust_rowan: () => { state.flags.decision = actionId; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.order += 2; addLog(state, '第三夜，罗文把总时刻表放在铁轨上。他说有些错误不能补偿，只能停止继续制造。', 'choice'); spend(state, 5); },
    trust_anya: () => { state.flags.decision = actionId; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.sensitive += 2; addLog(state, '第三夜，安雅把三封信并排放在邮车门边。她说告别不一定要原谅，但该有人把它们送达。', 'choice'); spend(state, 5); },
    trust_keith: () => { state.flags.decision = actionId; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.town += 1; addLog(state, '第三夜，凯斯递来一张空白车票。它还没有写上任何名字，因此也还没有替谁决定命运。', 'choice'); spend(state, 4); },
    tear_timetable: () => finish(state, 'no_timetable'),
    send_train: () => finish(state, state.flags.decision === 'trust_keith' && state.corruption < 75 ? 'unarrived_destination' : 'delivered_farewell'),
    stay_platform: () => finish(state, 'thirteenth_minute'),
  };
  events[actionId](); state.updatedAt = new Date().toISOString(); delete state._actingActor; return state;
}

export function publicState(state) { return { id: state.id, case: CASE_INFO, alias: state.alias, opening: state.opening, chapter: state.chapter, status: state.status, day: state.day, watch: state.watch, actionsLeft: state.actionsLeft, corruption: state.corruption, trust: state.trust, evidence: state.evidence, locations: LOCATIONS, objectives: caseObjectives(state), log: state.log, ending: state.ending, updatedAt: state.updatedAt, availableActions: availableActions(state) }; }
