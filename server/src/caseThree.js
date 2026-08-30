const OPENINGS = {
  blank_card: { id: 'blank_card', title: '没有意见的回执', subtitle: '断电的复印机吐出一张会自行填写的意见卡。', firstLog: '断电的办公室里，复印机忽然嗡鸣。空白意见栏里的水迹慢慢聚成四个字：无异议。等莫莉赶到，墨迹已经干透，仿佛从未有人写过。', bonus: 'blank_card' },
  reverse_sound: { id: 'reverse_sound', title: '逆流的测深绳', subtitle: '失去动力的测深船，把绳子逆着水流拖向诺斯洛克。', firstLog: '测深船失去动力，一根测深绳却逆着河水爬向诺斯洛克。绳尾系着旧标牌：请先确认谁还在岸上。', bonus: 'reverse_sound' },
  backdated_order: { id: 'backdated_order', title: '盖错日期的开工令', subtitle: '明天的开工令，落款却是 1983 年洪水当夜。', firstLog: '达娜递来开工令。文件标着明天，落款却是 1983 年洪水当夜；每个签名都像刚写完，墨水还没有干。', bonus: 'backdated_order' },
};

const EVIDENCE = {
  blank_card: { id: 'blank_card', title: '无名意见卡', category: '意见卡', detail: '没有住户姓名，空白栏却会在潮气里写成“无异议”。' },
  reverse_sound: { id: 'reverse_sound', title: '逆流测深绳', category: '测深', detail: '绳尾的旧标牌要求先确认谁仍在岸上。' },
  branch_map: { id: 'branch_map', title: '未列支渠测深图', category: '测深', detail: '被划掉的支渠会把导流推向工程说明中不存在的旧屋。' },
  backdated_order: { id: 'backdated_order', title: '倒签开工令', category: '工程', detail: '开工日期属于明天，签字日期却停在 1983 年洪水夜。' },
  notice_log: { id: 'notice_log', title: '已联络电话记录', category: '通知', detail: '一些从未接通的号码，被系统标为已经联络。' },
  deferred_ledger: { id: 'deferred_ledger', title: '待后续处理账目', category: '赔偿', detail: '无法计价的人被归进同一栏，像一块可以忽略的空地。' },
  default_rule: { id: 'default_rule', title: '默认同意程序', category: '规则', detail: '没有答复、无法答复与害怕答复，被同一套程序归类为同意。' },
  molly_confession: { id: 'molly_confession', title: '莫莉的代录本', category: '证词', detail: '二十七个勾选，每一个都替某个人结束了发言。' },
  arthur_confession: { id: 'arthur_confession', title: '阿瑟的赔偿底稿', category: '证词', detail: '“待后续处理”从未迎来下一轮处理。' },
  elias_confession: { id: 'elias_confession', title: '伊莱亚斯的会议录音', category: '证词', detail: '他早知导流范围会扩大，却希望别人先开口。' },
  unmailed_claim: { id: 'unmailed_claim', title: '未寄出的索赔草稿', category: '旧物', detail: '请别把没有价值写成没有人。' },
  water_tape: { id: 'water_tape', title: '背面水位纸带', category: '旧物', detail: '七个没有进入正式赔偿表的住址，被写在水位尺背面。' },
  phone_tree: { id: 'phone_tree', title: '断线电话树', category: '旧物', detail: '被合并的三条线路，连着最难被通知到的住户。' },
  diversion_overlay: { id: 'diversion_overlay', title: '原始导流覆膜', category: '旧物', detail: '更早的图纸没有抹掉东侧住户，只要求更多准备时间。' },
  attic_ruler: { id: 'attic_ruler', title: '阁楼水痕尺', category: '旧物', detail: '旧屋门框留下的刻度，记录着 1983 年洪水的真实高度。' },
  refusal_call: { id: 'refusal_call', title: '明确的拒绝', category: '答复', detail: '有人终于说：别替我说同意。' },
  delay_call: { id: 'delay_call', title: '需要更多时间', category: '答复', detail: '有人没有给出许可，只请求在天亮前听完说明。' },
  child_message: { id: 'child_message', title: '未成年人的留言', category: '答复', detail: '孩子留下住址，却不能替父亲回答。' },
};

const LOCATIONS = [
  { id: 'northlock', title: '诺斯洛克临时站', hint: '断电的复印机仍会吐出意见卡。' },
  { id: 'archive', title: '档案间', hint: '白色图钉曾表示待回复，如今全被拔走。' },
  { id: 'survey_boat', title: '河道测深船', hint: '纸带上的蓝线总在被划掉的支渠处折返。' },
  { id: 'command_tent', title: '工程指挥棚', hint: '闸门钥匙与导流图被锁在同一张调度桌里。' },
  { id: 'gauge_station', title: '废弃水文站', hint: '水位尺背面保存着没有进入报表的刻度。' },
  { id: 'old_house', title: '被删去的旧屋', hint: '门框水痕比所有公开记录都高。' },
  { id: 'gate_room', title: '闸控室', hint: '三把不同齿纹的钥匙，分别对应三种后果。' },
];

const ENDINGS = {
  approved_river: { id: 'approved_river', title: '已批准的河道', summary: '05:47，诺斯洛克全开。镇中心躲过最深的洪水，芦苇滩却先被灰白的水吞没。阿瑟在广播里逐名读出撤离、安置与尚未确认的损失；莫莉在每一张卡上盖下“已告知”，不再盖“无异议”。', fragment: '灰色回执副本' },
  unsigned_bank: { id: 'unsigned_bank', title: '无签名的堤岸', summary: '闸门没有响。午后的暴雨灌进镇中心低洼街区，病房和商店一起搬向高地。伊莱亚斯把居民送上校车，达娜协助排水；没有人被悄悄填入损失栏，但所有人都看见了水。', fragment: '湿透的测深绳' },
  delayed_decision: { id: 'delayed_decision', title: '延后的决定', summary: '电台、电话树与岸边喇叭整夜没有停。达娜半开闸门，保住医院和消防站，镇中心低洼街区仍开始积水。记录员在每一个未接号码旁写下：未答复，不作推定。', fragment: '空白责任栏' },
  receipt_received: { id: 'receipt_received', title: '回执已收到', summary: '最后一张自动填满的副本褪回空白，雨却没有停止。达娜仍半开闸门，伊莱亚斯仍带人撤离；不同的是，调度桌上再没有任何一张卡替缺席者回答。白色图钉被一枚枚插回地图。', fragment: '反向复写纸', hidden: true },
};

export const ENDING_CATALOG = [
  { id: 'approved_river', title: '已批准的河道', fragment: '灰色回执副本', hint: '让工程执行，并把代价逐名写出来。' },
  { id: 'unsigned_bank', title: '无签名的堤岸', fragment: '湿透的测深绳', hint: '拒绝代签，让风险回到所有人眼前。' },
  { id: 'delayed_decision', title: '延后的决定', fragment: '空白责任栏', hint: '给回应留下有限但真实的时间。' },
  { id: 'receipt_received', title: '？？？', fragment: '未知残响', hint: '空白不是同意，也不是拒绝。', hidden: true },
];

export const CASE_INFO = {
  id: 'chapter-three', title: '河道没有回执', series: '裂隙档案 · 第三案', premise: '暴雨前的导流工程，把每一份没有答复的沉默自动写成了同意。',
  openings: Object.values(OPENINGS).map(({ id, title, subtitle }) => ({ id, title, subtitle })), archive: ENDING_CATALOG,
  evidenceCatalog: Object.values(EVIDENCE).map(({ id, title, category }) => ({ id, title, category })), evidenceCount: 18,
};

const has = (state, id) => state.evidence.some((item) => item.id === id);
const addEvidence = (state, id) => { if (!has(state, id)) state.evidence.push({ ...EVIDENCE[id] }); };
const addLog = (state, text, kind = 'event') => state.log.unshift({ id: `${Date.now()}-${state.log.length}`, day: state.day, kind, text, actor: state._actingActor || null });
const coreEvidence = (state) => ['notice_log', 'branch_map', 'deferred_ledger'].every((id) => has(state, id));
const testimonyReady = (state) => ['molly_confession', 'arthur_confession', 'elias_confession'].every((id) => has(state, id));
const hiddenRelicsReady = (state) => ['unmailed_claim', 'water_tape', 'phone_tree', 'diversion_overlay', 'attic_ruler'].every((id) => has(state, id));
const responseCount = (state) => ['refusal_call', 'delay_call', 'child_message'].filter((id) => has(state, id)).length;
const hiddenReady = (state) => testimonyReady(state) && hiddenRelicsReady(state) && responseCount(state) === 3 && !state.flags.autoFilled;

const ACTION_COSTS = {
  inspect_notice_log: 2, chart_deleted_channels: 3, review_deferred_ledger: 2, expose_default_rule: 1,
  confront_molly: 3, read_arthur_bottom_draft: 3, hear_elias_recording: 3,
  recover_unmailed_claim: 2, visit_gauge_station: 2, repair_phone_tree: 2, reveal_original_overlay: 2, take_attic_ruler: 2, auto_fill_cards: 1,
  choose_full_gate: 1, choose_cancel_gate: 1, choose_response_network: 1,
  receive_refusal: 1, receive_delay_request: 1, record_child_message: 1, record_single_answer: 1,
  open_full_gate: 0, revoke_emergency_order: 0, open_partial_gate: 0, keep_cards_blank: 0, trace_wet_postmark: 0,
};
const SIDE_ACTION_IDS = new Set(['recover_unmailed_claim', 'visit_gauge_station', 'repair_phone_tree', 'reveal_original_overlay', 'take_attic_ruler', 'auto_fill_cards', 'trace_wet_postmark']);

export function createCaseState({ id, alias = '记录员', opening = 'blank_card' }) {
  const selected = OPENINGS[opening] || OPENINGS.blank_card;
  const state = {
    id, caseId: CASE_INFO.id, title: CASE_INFO.title, alias: String(alias).trim().slice(0, 24) || '记录员', opening: selected.id,
    chapter: 1, status: 'active', day: 1, watch: '20:40', actionsLeft: 3, corruption: 8,
    trust: { order: 0, record: 0, field: 0, time: 0 }, evidence: [], flags: { decision: null, autoFilled: false, wetPostmark: false, wetPostmarkRead: false }, ending: null, log: [],
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  };
  addEvidence(state, selected.bonus); addLog(state, selected.firstLog, 'opening'); return state;
}

export function applyCarry(state, carriedEndings) {
  if (!Array.isArray(carriedEndings?.['chapter-two']) || !carriedEndings['chapter-two'].includes('delivered_farewell')) return state;
  state.flags.wetPostmark = true;
  addLog(state, '河道边的联络箱里有一枚潮湿邮戳。它的日期比今晚早十三分钟，寄件人栏空着，像有人已经把一场告别投进下游。', 'carry');
  return state;
}

function spend(state, danger = 2) {
  state.actionsLeft -= 1; state.corruption = Math.min(100, state.corruption + danger);
  if (state.actionsLeft <= 0 && state.status === 'active') {
    state.day += 1; state.actionsLeft = 3; state.corruption = Math.min(100, state.corruption + 3);
    state.watch = state.day === 2 ? '23:10' : state.day >= 3 ? '03:00' : '21:30';
    addLog(state, `雨带又向南压近了一段。第 ${state.day} 夜开始，留给诺斯洛克的安全通知时间更少了。`, 'clock');
  }
  if (state.corruption >= 100) finish(state, 'approved_river');
}
function finish(state, endingId) {
  state.status = 'resolved'; state.ending = { ...ENDINGS[endingId] };
  addLog(state, `第三章结算：${state.ending.title}。获得「${state.ending.fragment}」。`, 'ending');
}

export function caseObjectives(state) {
  const first = ['notice_log', 'branch_map', 'deferred_ledger'].filter((id) => has(state, id)).length;
  const second = ['molly_confession', 'arthur_confession', 'elias_confession'].filter((id) => has(state, id)).length;
  return [
    { id: 'night-one', act: 1, title: '没有人反对的工程', detail: state.chapter > 1 ? '你已经知道“无异议”是如何被生产出来的。' : `确认默认同意程序的三份来源 ${first}/3。`, complete: has(state, 'default_rule') },
    { id: 'night-two', act: 2, title: '替别人填写的答案', detail: state.chapter < 2 ? '先让三份记录指向同一套程序。' : `听完三个人亲口承认的责任 ${second}/3。`, complete: testimonyReady(state) },
    { id: 'night-three', act: 3, title: '河道没有回执', detail: state.status === 'resolved' ? `本时间线已获得：${state.ending.fragment}。` : state.chapter < 3 ? '三份证词都到齐后，闸控室会交出钥匙。' : state.flags.decision === 'response' ? `真实答复 ${responseCount(state)}/3；无答复不得作推定。` : '决定闸门如何开启，以及谁来承担后果。', complete: state.status === 'resolved' },
  ];
}

export function availableActions(state) {
  if (state.status !== 'active') return [];
  const actions = [];
  if (!has(state, 'notice_log')) actions.push({ id: 'inspect_notice_log', group: '诺斯洛克档案间', label: '核对“已联络”电话记录', note: '找出被系统错误标记的住户。' });
  if (!has(state, 'branch_map')) actions.push({ id: 'chart_deleted_channels', group: '河道测深船', label: '复原被划掉的支渠', note: '确认导流真正会淹没哪些住址。' });
  if (!has(state, 'deferred_ledger')) actions.push({ id: 'review_deferred_ledger', group: '工程指挥棚', label: '查看待后续处理账目', note: '确认哪些人被写成了无法计价。' });
  if (state.flags.wetPostmark && !state.flags.wetPostmarkRead) actions.push({ id: 'trace_wet_postmark', group: '河道联络箱', label: '追查潮湿邮戳', note: '确认那场先被寄出的告别最终落在了谁的记录里。' });
  if (coreEvidence(state) && !has(state, 'default_rule')) actions.push({ id: 'expose_default_rule', group: '诺斯洛克临时站', label: '把三份记录放在一起', note: '确认空白为何会被自动填成无异议。' });
  if (has(state, 'default_rule') && !has(state, 'molly_confession')) actions.push({ id: 'confront_molly', group: '临时站文员桌', label: '阅读莫莉的代录本', note: '让她承认每一个勾选替谁结束了发言。' });
  if (has(state, 'default_rule') && !has(state, 'arthur_confession')) actions.push({ id: 'read_arthur_bottom_draft', group: '阿瑟的公文包', label: '读取赔偿底稿', note: '问清“待后续处理”为何从未来过。' });
  if (has(state, 'default_rule') && !has(state, 'elias_confession')) actions.push({ id: 'hear_elias_recording', group: '被删去的旧屋', label: '听伊莱亚斯的会议录音', note: '确认他为何没有把导流范围告诉邻居。' });
  if (has(state, 'default_rule') && !has(state, 'unmailed_claim')) actions.push({ id: 'recover_unmailed_claim', group: '阿瑟的公文包', label: '保留未寄出的索赔草稿', note: '看起来像废纸，却写着不能归档的那句话。' });
  if (has(state, 'default_rule') && !has(state, 'water_tape')) actions.push({ id: 'visit_gauge_station', group: '废弃水文站', label: '查看水位尺背面', note: '七个住址被藏在正式报表背后。' });
  if (has(state, 'default_rule') && !has(state, 'phone_tree')) actions.push({ id: 'repair_phone_tree', group: '临时站配线柜', label: '接回断线电话树', note: '被合并的线路，可能仍有人愿意回答。' });
  if (has(state, 'default_rule') && !has(state, 'diversion_overlay')) actions.push({ id: 'reveal_original_overlay', group: '工程指挥棚地图柜', label: '透看原始导流覆膜', note: '找出被粗黑线盖住的撤离可能。' });
  if (has(state, 'default_rule') && !has(state, 'attic_ruler')) actions.push({ id: 'take_attic_ruler', group: '被删去的旧屋', label: '记录阁楼水痕尺', note: '让 1983 年的洪水高度回到具体门框上。' });
  if (has(state, 'default_rule') && !state.flags.autoFilled) actions.push({ id: 'auto_fill_cards', group: '临时站文员桌', label: '按旧表补齐空白栏', note: '省下核验时间，但会让未答复者再次被写成同意。' });
  if (testimonyReady(state) && !state.flags.decision) {
    actions.push({ id: 'choose_full_gate', group: '闸控室', label: '选择全开闸门', note: '优先保住镇中心，并把代价逐名公开。' });
    actions.push({ id: 'choose_cancel_gate', group: '闸控室', label: '撤回紧急开工令', note: '拒绝代签，让镇中心共同承受内涝。' });
    actions.push({ id: 'choose_response_network', group: '闸控室', label: '启动紧急回应网络', note: '只记录明确答复，让空白继续保持空白。' });
  }
  if (state.flags.decision === 'full') actions.push({ id: 'open_full_gate', group: '终局', label: '全开诺斯洛克闸门', note: '让工程执行，并公开逐名代价。' });
  if (state.flags.decision === 'cancel') actions.push({ id: 'revoke_emergency_order', group: '终局', label: '撤回开工令', note: '让闸门保持关闭。' });
  if (state.flags.decision === 'response') {
    if (has(state, 'phone_tree')) {
      if (!has(state, 'refusal_call')) actions.push({ id: 'receive_refusal', group: '回应网络', label: '记录一声明确的拒绝', note: '“别替我说同意。”' });
      if (!has(state, 'delay_call')) actions.push({ id: 'receive_delay_request', group: '回应网络', label: '记录“需要更多时间”', note: '这不是许可，也不是反对。' });
      if (!has(state, 'child_message')) actions.push({ id: 'record_child_message', group: '回应网络', label: '保留孩子留下的地址', note: '听见地址，不代表能替父亲回答。' });
    } else if (!has(state, 'refusal_call')) actions.push({ id: 'record_single_answer', group: '回应网络', label: '记录唯一接通的答复', note: '没有电话树，今夜只能确认一户人。' });
    if (responseCount(state) > 0) actions.push({ id: 'open_partial_gate', group: '终局', label: '半开闸门并启动撤离线', note: '保住关键设施，承担低洼街区进水。' });
    if (hiddenReady(state)) actions.push({ id: 'keep_cards_blank', group: '终局', label: '让所有空白保持空白', note: '拒绝最后一次自动补填。' });
  }
  return actions.map((action) => ({ ...action, cost: ACTION_COSTS[action.id] ?? 0, side: SIDE_ACTION_IDS.has(action.id) }));
}

export function takeAction(state, actionId, actor) {
  if (state.status !== 'active') throw new Error('这一案件已经结算。请新开一局来探索另一条路线。');
  if (!availableActions(state).some((item) => item.id === actionId)) throw new Error('这个行动当前不可用。先检查案件档案和已掌握的证据。');
  state._actingActor = String(actor || '').trim().slice(0, 24) || null;
  const events = {
    inspect_notice_log: () => { addEvidence(state, 'notice_log'); addLog(state, '电话记录上的绿色图钉排得过分整齐。你拨回其中三个号码：一个早已断线，一个没人接听，一个老人只说自己从没收到工程图。'); spend(state, 2); },
    chart_deleted_channels: () => { addEvidence(state, 'branch_map'); addLog(state, '测深纸带在被划掉的支渠处向东弯折。潮痕沿着那条不存在的蓝线爬到旧屋与养殖池门前。'); spend(state, 3); },
    review_deferred_ledger: () => { addEvidence(state, 'deferred_ledger'); addLog(state, '阿瑟的账目没有伪造任何数字，只把所有无法计价的人归进“待后续处理”。表格边缘新浮出一句：未提出索赔，视为放弃。'); spend(state, 2); },
    trace_wet_postmark: () => { state.flags.wetPostmarkRead = true; addLog(state, '你沿着潮湿的邮戳找到一张被雨泡开的回执。收件人一栏始终空着，只有一句未署名的批注：别把没有回应的人，当成已经离开的人。', 'carry'); },
    expose_default_rule: () => { addEvidence(state, 'default_rule'); state.chapter = 2; state.day = Math.max(state.day, 2); addLog(state, '三份记录指向同一件事：没有答复、无法答复与害怕答复，都被程序处理成同意。第二夜，空白栏开始出现不同人的笔迹。', 'reveal'); spend(state, 1); },
    confront_molly: () => { addEvidence(state, 'molly_confession'); state.trust.record += 1; addLog(state, '莫莉翻开代录本。二十七个勾选里，有人没有电话，有人听不清广播，有人只是害怕说话。她说：每一笔都是我写的，我不能再假装它们自己长出来。'); spend(state, 3); },
    read_arthur_bottom_draft: () => { addEvidence(state, 'arthur_confession'); state.trust.order += 1; addLog(state, '阿瑟拿出 1983 年赔偿底稿。他承认自己让“待后续处理”替表格结案，因为他相信会有下一轮复查；那一轮从未来过。'); spend(state, 3); },
    hear_elias_recording: () => { addEvidence(state, 'elias_confession'); state.trust.field += 1; addLog(state, '旧录音里，伊莱亚斯早就看见导流范围会扩大。他没有告诉邻居，只希望先保住最靠河的一块地，再替所有人争取时间。'); spend(state, 3); },
    recover_unmailed_claim: () => { addEvidence(state, 'unmailed_claim'); addLog(state, '阿瑟说这只是该扔的草稿。你把它折好收起：请别把没有价值写成没有人。', 'side'); spend(state, 2); },
    visit_gauge_station: () => { addEvidence(state, 'water_tape'); addLog(state, '水位尺背面藏着七行铅笔数字与七个门牌。阿瑟承认它们从未进入正式表格，因为那会让赔偿范围无法结案。', 'side'); spend(state, 2); },
    repair_phone_tree: () => { addEvidence(state, 'phone_tree'); addLog(state, '莫莉把断线重新接回总机。一盏早被涂黑的灯亮起，听筒里传来苍老的声音：别替我说同意，我只是还没听完。', 'side'); spend(state, 2); },
    reveal_original_overlay: () => { addEvidence(state, 'diversion_overlay'); addLog(state, '透明覆膜下的原始范围没有抹掉东侧住户，只要求多六小时加筑土堤。达娜删去的是来不及完成的保护，不是地图上的水。', 'side'); spend(state, 2); },
    take_attic_ruler: () => { addEvidence(state, 'attic_ruler'); addLog(state, '旧屋门框最高的水痕旁写着：妈妈在阁楼。伊莱亚斯终于承认，他拿到扩展图那天路过这里，却没有敲门。', 'side'); spend(state, 2); },
    auto_fill_cards: () => { state.flags.autoFilled = true; state.trust.time += 1; addLog(state, '你按旧表补齐空白栏。复印机安静下来，工作流短暂恢复；可每一张被补上的卡，都失去了原本等待回答的机会。', 'choice'); spend(state, 1); },
    choose_full_gate: () => { state.flags.decision = 'full'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.order += 1; addLog(state, '达娜把齿纹完整的钥匙推到你面前。全开能保住镇中心，但芦苇滩会在天亮前被淹没。', 'choice'); spend(state, 1); },
    choose_cancel_gate: () => { state.flags.decision = 'cancel'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.field += 1; addLog(state, '伊莱亚斯要求撤回开工令。闸门不响，镇中心的低洼街区便要接下即将到来的水。', 'choice'); spend(state, 1); },
    choose_response_network: () => { state.flags.decision = 'response'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.record += 1; addLog(state, '莫莉打开电台与电话树。今夜只登记明确的同意、拒绝与需要更多时间；没有答复的人，仍然拥有空白。', 'choice'); spend(state, 1); },
    receive_refusal: () => { addEvidence(state, 'refusal_call'); addLog(state, '电话那头的老人沉默很久，才说：别替我说同意。我只是还没听完。莫莉把“拒绝”写得很慢。'); spend(state, 1); },
    receive_delay_request: () => { addEvidence(state, 'delay_call'); addLog(state, '一位母亲没有给出许可，只请求到天亮前再听一遍撤离路线。你把“需要更多时间”单独写进新的一栏。'); spend(state, 1); },
    record_child_message: () => { addEvidence(state, 'child_message'); addLog(state, '孩子留下父亲的住址与一句“他在河边”。莫莉没有替父亲勾选任何意见，只把地址交给撤离队。'); spend(state, 1); },
    record_single_answer: () => { addEvidence(state, 'refusal_call'); addLog(state, '唯一接通的号码只留下一个明确回答。其余空白没有被填上，却也没有足够时间一一找到。'); spend(state, 1); },
    open_full_gate: () => finish(state, 'approved_river'),
    revoke_emergency_order: () => finish(state, 'unsigned_bank'),
    open_partial_gate: () => finish(state, 'delayed_decision'),
    keep_cards_blank: () => finish(state, 'receipt_received'),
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
