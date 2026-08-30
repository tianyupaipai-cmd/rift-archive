const OPENINGS = {
  overdue_card: { id: 'overdue_card', title: '逾期五年的借阅卡', subtitle: '借阅人写着你的名字，归还日期是“等原主记起来”。', firstLog: '归还口弹出一张褪色的借阅卡。借阅人写着你的名字，借出物是“1983 年雨夜，未寄出的来电”；背面没有日期，只有一句：归还给还记得的人。', bonus: 'overdue_card' },
  returned_box: { id: 'returned_box', title: '自行归还的铁皮盒', subtitle: '盒盖写着“只交给玛拉”，却已盖上公共资料章。', firstLog: '图书车的投书口里卡着一只潮湿铁皮盒。盒盖写着“只交给玛拉”，内里却盖着公共资料室的蓝章；借阅卡显示下一位预约者住在河对岸。', bonus: 'returned_box' },
  broadcast_address: { id: 'broadcast_address', title: '念出地址的车载广播', subtitle: '图书车提醒所有居民：无人领取的记忆可以代为记住。', firstLog: '熄火的图书车突然播报归还提醒。女声平稳念出地址和物品名，最后一句是：若原主未领取，下一位居民可代为记住。', bonus: 'broadcast_address' },
};

const EVIDENCE = {
  overdue_card: { id: 'overdue_card', title: '逾期五年的借阅卡', category: '借阅卡', detail: '它把“等原主记起来”误写成了你应当归还的义务。' },
  returned_box: { id: 'returned_box', title: '自行归还的铁皮盒', category: '借阅卡', detail: '“只交给玛拉”与公共资料章同时存在。' },
  broadcast_address: { id: 'broadcast_address', title: '车载广播提醒单', category: '借阅卡', detail: '它把缺席者的记忆列作下一位居民可代借的资源。' },
  old_card: { id: 'old_card', title: '暂存借阅卡', category: '寄存', detail: '旧卡只写“待本人领取”，没有任何公开或捐赠许可。' },
  route_ledger: { id: 'route_ledger', title: '1983 年图书车路线簿', category: '寄存', detail: '居民把物件交给图书车，是为避险、找人或暂时保管。' },
  microfilm_manifest: { id: 'microfilm_manifest', title: '缩微转运清单', category: '缩微胶片', detail: '“防潮备份”在流程中被改成“公众可查”。' },
  open_catalog: { id: 'open_catalog', title: '自动开放目录规则', category: '规则', detail: '目录把无回复依次翻译成无主、可借阅与可复制。' },
  miriam_permission: { id: 'miriam_permission', title: '米丽娅姆的保管说明', category: '授权', detail: '她承认替人保管，并不等于替人决定去处。' },
  owen_permission: { id: 'owen_permission', title: '欧文的广播边界', category: '授权', detail: '预警信息可以公开，私人声音与地址却不能自动随行。' },
  marla_permission: { id: 'marla_permission', title: '玛拉的领取条件', category: '授权', detail: '尚未准备好认领，不等于谁都可以聆听。' },
  unrewound_tape: { id: 'unrewound_tape', title: '未倒带的录音带', category: '旧物', detail: '妹妹最后四十七秒的声音不该成为公共教材。' },
  raincoat_button: { id: 'raincoat_button', title: '红雨衣纽扣', category: '旧物', detail: '一次未完成的领取，被系统误认作永久遗弃。' },
  double_address_card: { id: 'double_address_card', title: '双地址明信片', category: '旧物', detail: '目录中的“查无此人”，只是没有继续沿着补写地址找。' },
  claim_ledger: { id: 'claim_ledger', title: '认领确认簿', category: '归还', detail: '三次联系证明，授权需要由仍能回答的人再次给出。' },
};

const LOCATIONS = [
  { id: 'return_slot', title: '图书车归还口', hint: '归还口吐出的不是书，而是仍有主人在等的东西。' },
  { id: 'card_box', title: '借阅卡箱', hint: '目录把“无回复”写得比任何人都果断。' },
  { id: 'bookmobile_garage', title: '流动图书车车库', hint: '1983 年的路线簿还粘着雨水和临时地址。' },
  { id: 'microfilm_room', title: '地下缩微档案间', hint: '备份的光把私密细节压进整齐的黑格。' },
  { id: 'lost_property', title: '儿童阅览室失物柜', hint: '一颗红纽扣等了五年，也没有等到被询问。' },
  { id: 'index_drawers', title: '索引抽屉', hint: '第二个地址被缩微片遗漏，却从未真正消失。' },
  { id: 'return_desk', title: '一楼还书台', hint: '危险：三份文件都在等待某个人替物件决定去处。' },
];

const ENDINGS = {
  borrowed_town: { id: 'borrowed_town', title: '借阅中的镇子', summary: '公开展开放，居民第一次看到灾夜的全貌；玛拉却在陌生人嘴里听见妹妹最后一段录音。资料得以流通，而某些人从此无法把自己的记忆收回。', fragment: '被盖满印章的借阅卡' },
  county_silence: { id: 'county_silence', title: '转运后的静室', summary: '县档案车带走原件，归还口终于安静。物件得到专业保存，但想认领的人面对的是更远的编号与更长的等待；保管没有消失，只是换了一个更难敲开的门。', fragment: '县库封条' },
  returnable_catalog: { id: 'returnable_catalog', title: '可归还目录', summary: '每件物品都有可见范围、联系人与再次询问日期。它慢得像手写的雨表，却让“暂存”重新拥有回到原主手里的路径。', fragment: '写有归还日的目录卡' },
  open_window: { id: 'open_window', title: '窗口没有关', summary: '阅览室公开的只有存在说明与联系办法，不播放哭声，不展示地址。原物被逐一归还或由原主指定去处；没有一份总目录再假装拥有所有人的故事。', fragment: '未锁的归还窗口', hidden: true },
};

export const ENDING_CATALOG = [
  { id: 'borrowed_town', title: '借阅中的镇子', fragment: '被盖满印章的借阅卡', hint: '让资料尽快成为所有人的提醒。' },
  { id: 'county_silence', title: '转运后的静室', fragment: '县库封条', hint: '把保管交给程序最完整的地方。' },
  { id: 'returnable_catalog', title: '可归还目录', fragment: '写有归还日的目录卡', hint: '让每件物品重新拥有被询问的机会。' },
  { id: 'open_window', title: '？？？', fragment: '未知残响', hint: '被看见之前，先问它属于谁。', hidden: true },
];

export const CASE_INFO = {
  id: 'chapter-five', title: '借阅卡没有归还日', series: '裂隙档案 · 第五案', premise: '流动图书馆的目录把暂存物改列为公共资料，并替缺席者不断寻找下一位借阅人。',
  openings: Object.values(OPENINGS).map(({ id, title, subtitle }) => ({ id, title, subtitle })), archive: ENDING_CATALOG,
  evidenceCatalog: Object.values(EVIDENCE).map(({ id, title, category }) => ({ id, title, category })), evidenceCount: 14,
};

const has = (state, id) => state.evidence.some((item) => item.id === id);
const addEvidence = (state, id) => { if (!has(state, id)) state.evidence.push({ ...EVIDENCE[id] }); };
const addLog = (state, text, kind = 'event') => state.log.unshift({ id: `${Date.now()}-${state.log.length}`, day: state.day, kind, text, actor: state._actingActor || null });
const coreReady = (state) => ['old_card', 'route_ledger', 'microfilm_manifest'].every((id) => has(state, id));
const permissionsReady = (state) => ['miriam_permission', 'owen_permission', 'marla_permission'].every((id) => has(state, id));
const relicsReady = (state) => ['unrewound_tape', 'raincoat_button', 'double_address_card'].every((id) => has(state, id));
const hiddenReady = (state) => permissionsReady(state) && relicsReady(state) && has(state, 'claim_ledger') && !state.flags.masterCopy;

const ACTION_COSTS = {
  inspect_old_card: 2, read_route_ledger: 3, compare_microfilm: 2, expose_open_catalog: 1,
  speak_miriam: 3, speak_owen: 3, speak_marla: 3,
  listen_to_tape: 2, inspect_raincoat_button: 2, trace_second_address: 2, make_master_copy: 1,
  choose_public_reading: 1, choose_county_transfer: 1, choose_returnable_catalog: 1,
  call_claimants: 2, open_public_reading: 0, transfer_to_county: 0, file_returnable_catalog: 0, open_contact_window: 0, sort_bridge_notes: 0,
};
const SIDE_ACTION_IDS = new Set(['listen_to_tape', 'inspect_raincoat_button', 'trace_second_address', 'make_master_copy', 'call_claimants', 'sort_bridge_notes']);

export function createCaseState({ id, alias = '记录员', opening = 'overdue_card' }) {
  const selected = OPENINGS[opening] || OPENINGS.overdue_card;
  const state = {
    id, caseId: CASE_INFO.id, title: CASE_INFO.title, alias: String(alias).trim().slice(0, 24) || '记录员', opening: selected.id,
    chapter: 1, status: 'active', day: 1, watch: '20:50', actionsLeft: 3, corruption: 11,
    trust: { custody: 0, access: 0, return: 0, time: 0 }, evidence: [], flags: { decision: null, masterCopy: false, bridgeNotes: false, bridgeNotesSorted: false }, ending: null, log: [],
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  };
  addEvidence(state, selected.bonus); addLog(state, selected.firstLog, 'opening'); return state;
}

export function applyCarry(state, carriedEndings) {
  if (!Array.isArray(carriedEndings?.['chapter-four']) || !carriedEndings['chapter-four'].includes('empty_jury_box')) return state;
  state.flags.bridgeNotes = true;
  addLog(state, '七张桥头短笺夹在一张过期借阅卡里。没有一张写着“捐赠”，也没有一张替别的名字落款；它们只是被人小心地放在了不会进水的地方。', 'carry');
  return state;
}

function finish(state, endingId) {
  state.status = 'resolved'; state.ending = { ...ENDINGS[endingId] };
  addLog(state, `第五章结算：${state.ending.title}。获得「${state.ending.fragment}」。`, 'ending');
}
function spend(state, danger = 2) {
  state.actionsLeft -= 1; state.corruption = Math.min(100, state.corruption + danger);
  if (state.actionsLeft <= 0 && state.status === 'active') {
    state.day += 1; state.actionsLeft = 3; state.corruption = Math.min(100, state.corruption + 3);
    state.watch = state.day === 2 ? '00:20' : state.day >= 3 ? '04:10' : '22:10';
    addLog(state, `图书车的时钟跳过一格。第 ${state.day} 夜开始，县档案车离黎明更近了一步。`, 'clock');
  }
  if (state.corruption >= 100) finish(state, 'county_silence');
}

export function caseObjectives(state) {
  const first = ['old_card', 'route_ledger', 'microfilm_manifest'].filter((id) => has(state, id)).length;
  const second = ['miriam_permission', 'owen_permission', 'marla_permission'].filter((id) => has(state, id)).length;
  return [
    { id: 'night-one', act: 1, title: '无人认领，不等于无人拥有', detail: state.chapter > 1 ? '你已知道目录如何替缺席者打开资料。' : `核对“暂存”如何变成“可借阅” ${first}/3。`, complete: has(state, 'open_catalog') },
    { id: 'night-two', act: 2, title: '保管者也要被询问', detail: state.chapter < 2 ? '先找出目录越界的三步流程。' : `听见三个人愿意承担的授权边界 ${second}/3。`, complete: permissionsReady(state) },
    { id: 'night-three', act: 3, title: '归还日由谁决定', detail: state.status === 'resolved' ? `本时间线已获得：${state.ending.fragment}。` : state.chapter < 3 ? '三份授权边界齐全后，还书台会开放。' : state.flags.decision === 'returnable' ? '决定目录是否只公开存在与联系办法。' : '决定暮湾该把这些物件交给谁。', complete: state.status === 'resolved' },
  ];
}

export function availableActions(state) {
  if (state.status !== 'active') return [];
  const actions = [];
  if (!has(state, 'old_card')) actions.push({ id: 'inspect_old_card', group: '借阅卡箱', label: '比对旧借阅卡', note: '确认“暂存”从何时被改成“可借阅”。' });
  if (!has(state, 'route_ledger')) actions.push({ id: 'read_route_ledger', group: '流动图书车车库', label: '阅读 1983 年路线簿', note: '找回居民交出物件时留下的条件。' });
  if (!has(state, 'microfilm_manifest')) actions.push({ id: 'compare_microfilm', group: '地下缩微档案间', label: '核对缩微转运清单', note: '追查备份如何变成公共阅览。' });
  if (state.flags.bridgeNotes && !state.flags.bridgeNotesSorted) actions.push({ id: 'sort_bridge_notes', group: '图书车归还口', label: '将桥头短笺分回信封', note: '让每一张片段记录保留原本的归还路径。' });
  if (coreReady(state) && !has(state, 'open_catalog')) actions.push({ id: 'expose_open_catalog', group: '借阅卡箱', label: '叠放三份目录记录', note: '确认系统怎样替缺席者指定下一位借阅人。' });
  if (has(state, 'open_catalog') && !has(state, 'miriam_permission')) actions.push({ id: 'speak_miriam', group: '图书车归还口', label: '请米丽娅姆写下保管边界', note: '让她承认保存不等于占有。' });
  if (has(state, 'open_catalog') && !has(state, 'owen_permission')) actions.push({ id: 'speak_owen', group: '流动图书车车库', label: '请欧文关闭点名广播', note: '分清预警信息与私人内容。' });
  if (has(state, 'open_catalog') && !has(state, 'marla_permission')) actions.push({ id: 'speak_marla', group: '图书车归还口', label: '听玛拉决定领取条件', note: '让“还没准备好”保有它的意义。' });
  if (has(state, 'open_catalog') && !has(state, 'unrewound_tape')) actions.push({ id: 'listen_to_tape', group: '图书车归还口', label: '聆听未倒带的录音', note: '确认一段私人声音不该自动成为教材。' });
  if (has(state, 'open_catalog') && !has(state, 'raincoat_button')) actions.push({ id: 'inspect_raincoat_button', group: '儿童阅览室失物柜', label: '查找红雨衣纽扣', note: '找回一次没有完成的领取。' });
  if (has(state, 'open_catalog') && !has(state, 'double_address_card')) actions.push({ id: 'trace_second_address', group: '索引抽屉', label: '追查第二个地址', note: '确认“找不到”是否只是没有继续找。' });
  if (has(state, 'open_catalog') && !state.flags.masterCopy) actions.push({ id: 'make_master_copy', group: '地下缩微档案间', label: '制作全镇主副本', note: '能迅速保住资料，却会让每件物品失去可收回的边界。' });
  if (permissionsReady(state) && !state.flags.decision) {
    actions.push({ id: 'choose_public_reading', group: '一楼还书台', label: '开放公共阅览', note: '让资料立刻成为全镇的防灾提醒。' });
    actions.push({ id: 'choose_county_transfer', group: '一楼还书台', label: '交给县档案转运', note: '把保管交给程序最完整的地方。' });
    actions.push({ id: 'choose_returnable_catalog', group: '一楼还书台', label: '建立可归还目录', note: '让每件物品重新获得被询问的机会。' });
  }
  if (state.flags.decision === 'public') actions.push({ id: 'open_public_reading', group: '终局', label: '开启公开展柜', note: '让借阅卡把所有人带进同一段灾夜。' });
  if (state.flags.decision === 'county') actions.push({ id: 'transfer_to_county', group: '终局', label: '装上县档案车', note: '让统一编号替暮湾继续保存。' });
  if (state.flags.decision === 'returnable') {
    if (relicsReady(state) && !has(state, 'claim_ledger')) actions.push({ id: 'call_claimants', group: '一楼还书台', label: '拨打认领确认电话', note: '逐一询问仍能回答的人。' });
    actions.push({ id: 'file_returnable_catalog', group: '终局', label: '交付可归还目录', note: '让每件物品以自己的边界留在馆里或回到原主。' });
    if (hiddenReady(state)) actions.push({ id: 'open_contact_window', group: '终局', label: '只公开存在与联系办法', note: '让阅览室成为归还窗口，而不是公开展柜。' });
  }
  return actions.map((action) => ({ ...action, cost: ACTION_COSTS[action.id] ?? 0, side: SIDE_ACTION_IDS.has(action.id) }));
}

export function takeAction(state, actionId, actor) {
  if (state.status !== 'active') throw new Error('这一案件已经结算。请新开一局来探索另一条路线。');
  if (!availableActions(state).some((item) => item.id === actionId)) throw new Error('这个行动当前不可用。先检查案件档案和已掌握的证据。');
  state._actingActor = String(actor || '').trim().slice(0, 24) || null;
  const events = {
    inspect_old_card: () => { addEvidence(state, 'old_card'); addLog(state, '旧卡只写“暂存，待本人领取”。新目录却把两年无回复改成“可借阅”；原来一段没有完成的归还，被流程写成了永久许可。'); spend(state, 2); },
    read_route_ledger: () => { addEvidence(state, 'route_ledger'); addLog(state, '路线簿粘着雨水：替她留着、人找到了再来取、不要念给别人听。没有一条写着捐赠；它们只是被放在最不会进水的车里。'); spend(state, 3); },
    compare_microfilm: () => { addEvidence(state, 'microfilm_manifest'); addLog(state, '缩微清单最初标为“防潮备份”。五年间，复制用途被一笔一笔改成“公众可查”；每次复印，都少了一行原主的领取条件。'); spend(state, 2); },
    sort_bridge_notes: () => { state.flags.bridgeNotesSorted = true; addLog(state, '你没有把短笺编进总目录，只在每只信封上写下可再次询问的日期。最短的一张写着：如果有人来找，请先问我愿不愿意给。', 'carry'); },
    expose_open_catalog: () => { addEvidence(state, 'open_catalog'); state.chapter = 2; state.day = Math.max(state.day, 2); addLog(state, '三份记录叠在一起，目录的逻辑露了出来：无回复被译成无主，无主被译成可借阅，可借阅再被译成可复制。没有人偷走物件；系统只是不停替缺席者答应下一步。', 'reveal'); spend(state, 1); },
    speak_miriam: () => { addEvidence(state, 'miriam_permission'); state.trust.custody += 1; addLog(state, '米丽娅姆没有说自己做错了。她把“周五来取”的便条翻过来，用指甲刮掉干掉的胶带印，刮了很久才说：我以为我是在等他们回来；可他们回来以后，我该怎么把东西还给他们？'); spend(state, 3); },
    speak_owen: () => { addEvidence(state, 'owen_permission'); state.trust.access += 1; addLog(state, '欧文把扩音器音量拧到零，红灯却还亮着。他说，河堤的缺口应该让所有人知道；但玛拉妹妹的事不该和河堤一起被播出去。'); spend(state, 3); },
    speak_marla: () => { addEvidence(state, 'marla_permission'); state.trust.return += 1; addLog(state, '玛拉没有立刻拿走铁皮盒。她在“领取人”后面留了很长一段空白，最后只写：先由图书馆转交联系。目录第一次没有替她把沉默翻译成许可。'); spend(state, 3); },
    listen_to_tape: () => { addEvidence(state, 'unrewound_tape'); addLog(state, '录音带只有四十七秒。风声后，有人叫玛拉的名字，又轻声说别回来找我。妹妹不知道这是最后的话，也从未同意它成为公共教材。', 'side'); spend(state, 2); },
    inspect_raincoat_button: () => { addEvidence(state, 'raincoat_button'); addLog(state, '红纽扣的条目写着“无主儿童衣物，可教育展示”。路线簿边缘却写着：母亲将在周五来取。周五，她被转送到县外医院，馆里从未收到新地址。', 'side'); spend(state, 2); },
    trace_second_address: () => { addEvidence(state, 'double_address_card'); addLog(state, '明信片背面有两个地址。缩微片只留下洪水前那一个，蓝铅笔补写的去处仍在原件上。目录所谓“查无此人”，只是没有沿着线索继续找。', 'side'); spend(state, 2); },
    make_master_copy: () => { state.flags.masterCopy = true; state.trust.time += 1; addLog(state, '你制作全镇主副本。缩微机亮得刺眼，转运箱里的资料立刻有了安全备份；但每张卡都被抹去领取范围，归还口再也分不清原物该回到谁手里。', 'choice'); spend(state, 1); },
    choose_public_reading: () => { state.flags.decision = 'public'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.access += 1; addLog(state, '欧文在展板上写下“让灾夜被共同记住”。铁皮盒被放到第一格展柜，借阅卡自动印出了长长的预约名单。', 'choice'); spend(state, 1); },
    choose_county_transfer: () => { state.flags.decision = 'county'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.time += 1; addLog(state, '哈罗德封好转运箱。县库的编号干净、可靠，却没有一格能写下“等她准备好再问”。', 'choice'); spend(state, 1); },
    choose_returnable_catalog: () => { state.flags.decision = 'returnable'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.custody += 1; addLog(state, '米丽娅姆把目录卡翻到背面，填上“可见范围”“联系人”与“下次询问日期”。目录变慢了，但没有再替任何人决定去处。', 'choice'); spend(state, 1); },
    call_claimants: () => { addEvidence(state, 'claim_ledger'); addLog(state, '三通电话没有给出同一个答案：有人要立即归还，有人指定馆内保管，也有人只允许留下存在说明。认领簿第一次记下的不是物件状态，而是谁有资格回答。', 'side'); spend(state, 2); },
    open_public_reading: () => finish(state, 'borrowed_town'),
    transfer_to_county: () => finish(state, 'county_silence'),
    file_returnable_catalog: () => finish(state, 'returnable_catalog'),
    open_contact_window: () => finish(state, 'open_window'),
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
