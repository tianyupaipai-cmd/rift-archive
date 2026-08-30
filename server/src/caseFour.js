const OPENINGS = {
  player_affidavit: { id: 'player_affidavit', title: '写着你名字的宣誓书', subtitle: '速记机写下一份你从未目击过的完整证词。', firstLog: '法院速记室的卷纸垂到地上。最末一页描述了东岭桥头的雨、戴尔的手势和 Eli 的背影，落款处已经印好你的名字。', bonus: 'player_affidavit' },
  empty_jury: { id: 'empty_jury', title: '空着的陪审席', subtitle: '第七把椅子仍是温热的，签到表要求指定一位代言人。', firstLog: '陪审室有十二把椅子，十一把覆着灰布，只有第七把还温热。签到表所有名字都被划掉，只剩一句：请指定一位能替所有人说话的人。', bonus: 'empty_jury' },
  reverse_phone: { id: 'reverse_phone', title: '倒放的法庭电话', subtitle: '倒放庭审录音里，有人反复说自己听见了却不能证明。', firstLog: '闭庭多年的法庭电话在午夜响起。录音翻回正向后，一个男人反复说：我听见了，但我不能证明。', bonus: 'reverse_phone' },
};

const EVIDENCE = {
  player_affidavit: { id: 'player_affidavit', title: '写着记录员名字的宣誓书', category: '宣誓书', detail: '它记录了你未曾目击的细节，落款却是你的名字。' },
  unfiled_affidavits: { id: 'unfiled_affidavits', title: '未交宣誓书', category: '宣誓书', detail: '三份证词彼此矛盾，却都否认收到明确通行指令。' },
  empty_jury: { id: 'empty_jury', title: '空白陪审员签到表', category: '陪审席', detail: '所有名字被划掉，只要求指定一位能替所有人说话的人。' },
  reverse_phone: { id: 'reverse_phone', title: '倒放法庭电话', category: '录音', detail: '有人听见过什么，却无法证明那是命令。' },
  raw_steno: { id: 'raw_steno', title: '原始速记纸带', category: '速记', detail: '原话充满“也许”“雨太大”“听不清”。' },
  bridge_sign: { id: 'bridge_sign', title: '被改写的道路封闭牌', category: '道路', detail: '“等待复核”被后来的红漆盖成“道路可用”。' },
  single_verdict: { id: 'single_verdict', title: '单一责任版本', category: '规则', detail: '真实片段被删去迟疑后，拼成了可指定唯一责任人的故事。' },
  helen_testimony: { id: 'helen_testimony', title: '海伦的有限证词', category: '证词', detail: '她承认自己删去了迟疑，却不能再把编辑当作中立。' },
  dale_testimony: { id: 'dale_testimony', title: '戴尔的有限证词', category: '证词', detail: '他听到的是杂音，不能确认那是否为指令。' },
  lena_testimony: { id: 'lena_testimony', title: '莉娜的有限证词', category: '证词', detail: 'Eli 做过判断，也救过人；他不该成为唯一名字。' },
  original_steno: { id: 'original_steno', title: '原始速记页', category: '旧物', detail: '被删去的停顿证明“不确定”也能被记录。' },
  distorted_channel: { id: 'distorted_channel', title: '失真的应急频段', category: '旧物', detail: '戴尔当年的“指令”，可能只是风灌进天线缝隙。' },
  pencil_box: { id: 'pencil_box', title: '潮湿的铅笔盒', category: '旧物', detail: 'Eli 留下的字条提醒人们别只记他的名字。' },
  public_notes: { id: 'public_notes', title: '并列短证词', category: '见证', detail: '桥头志愿者、司机和避难所住户各自只写下所见的一小段。' },
};

const LOCATIONS = [
  { id: 'steno_room', title: '法院速记室', hint: '断电的速记机仍在把犹豫敲成肯定句。' },
  { id: 'jury_archive', title: '地下陪审档案库', hint: '未提交的材料，比归档稿保留更多停顿。' },
  { id: 'east_ridge', title: '东岭旧桥', hint: '封闭牌的背面还留着“等待复核”。' },
  { id: 'repair_room', title: '速记机维修间', hint: 'B-7 架后藏着海伦没有交出的原始页。' },
  { id: 'guard_room', title: '法院门卫室', hint: '一台旧收音机停在县应急频段。' },
  { id: 'night_school', title: '二楼夜校教室', hint: '莉娜把父亲的铅笔盒锁在课桌里。' },
  { id: 'sealing_room', title: '封存室', hint: '封存箱只接受一份看上去足够完整的文件。' },
];

const ENDINGS = {
  archived_accident: { id: 'archived_accident', title: '已归档的事故', summary: '诺拉在黎明前封上官方裁定。速记机打出“Eli Bell，主要责任人”，随后归于安静。档案完整，补偿程序得以启动；桥头其他人的名字却只剩脚注。', fragment: '撕下的判决页' },
  unheld_hearing: { id: 'unheld_hearing', title: '未开庭的早晨', summary: '案卷被撤回，封存库按程序清理无效材料。Eli 不再是唯一被告，但东岭事故也再次失去能被共同查阅的记录；晨风里，纸张发脆得像没能说完的话。', fragment: '熄灭的庭审灯' },
  limited_record: { id: 'limited_record', title: '限证记录', summary: '四份记录被分别封入同一档案盒。海伦写下删去迟疑，戴尔写下只听到杂音，莉娜写下父亲并不知道全部路线，诺拉写下这不是完整结论。封存延后，补偿也没有立刻开始。', fragment: '四份限证书' },
  empty_jury_box: { id: 'empty_jury_box', title: '陪审席仍空着', summary: '限证记录没有被塞进封存箱，而是和七张桥头短笺并排放到阅览桌上。没有主笔，没有总括句；速记机停在空白落款线上，晨光没有替任何人补字。', fragment: '无主笔录', hidden: true },
};

export const ENDING_CATALOG = [
  { id: 'archived_accident', title: '已归档的事故', fragment: '撕下的判决页', hint: '留下可执行的结论，并承担它的代价。' },
  { id: 'unheld_hearing', title: '未开庭的早晨', fragment: '熄灭的庭审灯', hint: '拒绝让任何名字成为唯一责任。' },
  { id: 'limited_record', title: '限证记录', fragment: '四份限证书', hint: '让每个人只为自己知道的部分署名。' },
  { id: 'empty_jury_box', title: '？？？', fragment: '未知残响', hint: '证人可以承认自己只看见了一部分。', hidden: true },
];

export const CASE_INFO = {
  id: 'chapter-four', title: '没有主笔的证词', series: '裂隙档案 · 第四案', premise: '停用速记机将片段记忆压成唯一裁定，并为它补上一名责任人。',
  openings: Object.values(OPENINGS).map(({ id, title, subtitle }) => ({ id, title, subtitle })), archive: ENDING_CATALOG,
  evidenceCatalog: Object.values(EVIDENCE).map(({ id, title, category }) => ({ id, title, category })), evidenceCount: 14,
};

const has = (state, id) => state.evidence.some((item) => item.id === id);
const addEvidence = (state, id) => { if (!has(state, id)) state.evidence.push({ ...EVIDENCE[id] }); };
const addLog = (state, text, kind = 'event') => state.log.unshift({ id: `${Date.now()}-${state.log.length}`, day: state.day, kind, text, actor: state._actingActor || null });
const coreReady = (state) => ['raw_steno', 'unfiled_affidavits', 'bridge_sign'].every((id) => has(state, id));
const testimonyReady = (state) => ['helen_testimony', 'dale_testimony', 'lena_testimony'].every((id) => has(state, id));
const relicsReady = (state) => ['original_steno', 'distorted_channel', 'pencil_box'].every((id) => has(state, id));
const hiddenReady = (state) => testimonyReady(state) && relicsReady(state) && has(state, 'public_notes') && !state.flags.polished;

const ACTION_COSTS = {
  compare_steno: 2, read_unfiled_affidavits: 3, inspect_bridge_sign: 2, expose_single_verdict: 1,
  hear_helen: 3, hear_dale: 3, hear_lena: 3,
  find_original_steno: 2, tune_old_radio: 2, open_pencil_box: 2, polish_transcript: 1,
  choose_official_record: 1, choose_withdraw_docket: 1, choose_limited_record: 1,
  collect_public_notes: 2, seal_official_record: 0, withdraw_docket: 0, file_limited_records: 0, open_public_gallery: 0, read_unclaimed_reply: 0,
};
const SIDE_ACTION_IDS = new Set(['find_original_steno', 'tune_old_radio', 'open_pencil_box', 'polish_transcript', 'collect_public_notes', 'read_unclaimed_reply']);

export function createCaseState({ id, alias = '记录员', opening = 'player_affidavit' }) {
  const selected = OPENINGS[opening] || OPENINGS.player_affidavit;
  const state = {
    id, caseId: CASE_INFO.id, title: CASE_INFO.title, alias: String(alias).trim().slice(0, 24) || '记录员', opening: selected.id,
    chapter: 1, status: 'active', day: 1, watch: '21:10', actionsLeft: 3, corruption: 9,
    trust: { record: 0, responsibility: 0, memory: 0, time: 0 }, evidence: [], flags: { decision: null, polished: false, unclaimedReply: false, unclaimedReplyRead: false }, ending: null, log: [],
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  };
  addEvidence(state, selected.bonus); addLog(state, selected.firstLog, 'opening'); return state;
}

export function applyCarry(state, carriedEndings) {
  if (!Array.isArray(carriedEndings?.['chapter-three']) || !carriedEndings['chapter-three'].includes('receipt_received')) return state;
  state.flags.unclaimedReply = true;
  addLog(state, '一张无署名的拒绝代签回执夹在速记纸带里。它没有替任何人回答，只把空白留在“是否同意”的位置，等愿意开口的人自己回来。', 'carry');
  return state;
}

function spend(state, danger = 2) {
  state.actionsLeft -= 1; state.corruption = Math.min(100, state.corruption + danger);
  if (state.actionsLeft <= 0 && state.status === 'active') {
    state.day += 1; state.actionsLeft = 3; state.corruption = Math.min(100, state.corruption + 3);
    state.watch = state.day === 2 ? '00:40' : state.day >= 3 ? '04:30' : '22:30';
    addLog(state, `法院的挂钟翻过一格。第 ${state.day} 夜开始，距离六点封存更近了一步。`, 'clock');
  }
  if (state.corruption >= 100) finish(state, 'archived_accident');
}
function finish(state, endingId) {
  state.status = 'resolved'; state.ending = { ...ENDINGS[endingId] };
  addLog(state, `第四章结算：${state.ending.title}。获得「${state.ending.fragment}」。`, 'ending');
}

export function caseObjectives(state) {
  const first = ['raw_steno', 'unfiled_affidavits', 'bridge_sign'].filter((id) => has(state, id)).length;
  const second = ['helen_testimony', 'dale_testimony', 'lena_testimony'].filter((id) => has(state, id)).length;
  return [
    { id: 'night-one', act: 1, title: '只有一个版本的事故', detail: state.chapter > 1 ? '你已知道完整裁定是如何被制造出来的。' : `核对单一版本的三份来源 ${first}/3。`, complete: has(state, 'single_verdict') },
    { id: 'night-two', act: 2, title: '谁该在证词下签字', detail: state.chapter < 2 ? '先让三份材料指向同一套删减。' : `听完三个人愿意承认的范围 ${second}/3。`, complete: testimonyReady(state) },
    { id: 'night-three', act: 3, title: '没有主笔的证词', detail: state.status === 'resolved' ? `本时间线已获得：${state.ending.fragment}。` : state.chapter < 3 ? '三份有限证词齐全后，封存室会打开。' : state.flags.decision === 'limited' ? '决定让记录进入封存箱，还是走出封存箱。' : '决定暮湾要留下怎样的事故记录。', complete: state.status === 'resolved' },
  ];
}

export function availableActions(state) {
  if (state.status !== 'active') return [];
  const actions = [];
  if (!has(state, 'raw_steno')) actions.push({ id: 'compare_steno', group: '法院速记室', label: '比对原始纸带与归档稿', note: '找出被删去的停顿和迟疑。' });
  if (!has(state, 'unfiled_affidavits')) actions.push({ id: 'read_unfiled_affidavits', group: '地下陪审档案库', label: '读取未交宣誓书', note: '确认桥头究竟有没有明确通行指令。' });
  if (!has(state, 'bridge_sign')) actions.push({ id: 'inspect_bridge_sign', group: '东岭旧桥', label: '刮开道路封闭牌', note: '找回被红漆盖住的原始补记。' });
  if (state.flags.unclaimedReply && !state.flags.unclaimedReplyRead) actions.push({ id: 'read_unclaimed_reply', group: '地下陪审档案库', label: '核对未署名回执', note: '确认空白不是替任何人默认同意的许可。' });
  if (coreReady(state) && !has(state, 'single_verdict')) actions.push({ id: 'expose_single_verdict', group: '法院速记室', label: '叠放三份原始记录', note: '确认“唯一责任人”是怎样被整理出来的。' });
  if (has(state, 'single_verdict') && !has(state, 'helen_testimony')) actions.push({ id: 'hear_helen', group: '速记室', label: '请海伦改正速记', note: '让她承认整理语言也会改变责任。' });
  if (has(state, 'single_verdict') && !has(state, 'dale_testimony')) actions.push({ id: 'hear_dale', group: '东岭旧桥', label: '让戴尔重听频段', note: '分辨那夜的通行声究竟是不是命令。' });
  if (has(state, 'single_verdict') && !has(state, 'lena_testimony')) actions.push({ id: 'hear_lena', group: '二楼夜校教室', label: '听莉娜补写课堂录音', note: '让她不再只替父亲寻找无罪版本。' });
  if (has(state, 'single_verdict') && !has(state, 'original_steno')) actions.push({ id: 'find_original_steno', group: '速记机维修间', label: '寻找原始速记页', note: '保留那些不能被整理掉的停顿。' });
  if (has(state, 'single_verdict') && !has(state, 'distorted_channel')) actions.push({ id: 'tune_old_radio', group: '法院门卫室', label: '调出旧应急频段', note: '让戴尔听见他当年真正听到的东西。' });
  if (has(state, 'single_verdict') && !has(state, 'pencil_box')) actions.push({ id: 'open_pencil_box', group: '二楼夜校教室', label: '打开潮湿的铅笔盒', note: '读出 Eli 留给莉娜的那句提醒。' });
  if (has(state, 'single_verdict') && !state.flags.polished) actions.push({ id: 'polish_transcript', group: '法院速记室', label: '把证词润色为唯一版本', note: '更快通过封存审核，但会抹去证词的边界。' });
  if (testimonyReady(state) && !state.flags.decision) {
    actions.push({ id: 'choose_official_record', group: '封存室', label: '接受官方裁定', note: '留下可执行结论，并承担它指定的责任。' });
    actions.push({ id: 'choose_withdraw_docket', group: '封存室', label: '撤回全部案卷', note: '拒绝让任何名字成为唯一责任。' });
    actions.push({ id: 'choose_limited_record', group: '封存室', label: '起草限证记录', note: '让每个人只签自己知道与不知道的部分。' });
  }
  if (state.flags.decision === 'official') actions.push({ id: 'seal_official_record', group: '终局', label: '封存官方裁定', note: '让档案在黎明前获得结论。' });
  if (state.flags.decision === 'withdraw') actions.push({ id: 'withdraw_docket', group: '终局', label: '撤回全部案卷', note: '让速记机失去能够归档的文本。' });
  if (state.flags.decision === 'limited') {
    if (relicsReady(state) && !has(state, 'public_notes')) actions.push({ id: 'collect_public_notes', group: '陪审室', label: '收集桥头短证词', note: '让其他在场者只写下自己所见的一小段。' });
    actions.push({ id: 'file_limited_records', group: '终局', label: '逐份封存限证记录', note: '让每份证词保留自己的边界。' });
    if (hiddenReady(state)) actions.push({ id: 'open_public_gallery', group: '终局', label: '让证词走出封存箱', note: '公开并列记录，拒绝任何一人担任主笔。' });
  }
  return actions.map((action) => ({ ...action, cost: ACTION_COSTS[action.id] ?? 0, side: SIDE_ACTION_IDS.has(action.id) }));
}

export function takeAction(state, actionId, actor) {
  if (state.status !== 'active') throw new Error('这一案件已经结算。请新开一局来探索另一条路线。');
  if (!availableActions(state).some((item) => item.id === actionId)) throw new Error('这个行动当前不可用。先检查案件档案和已掌握的证据。');
  state._actingActor = String(actor || '').trim().slice(0, 24) || null;
  const events = {
    compare_steno: () => { addEvidence(state, 'raw_steno'); addLog(state, '速记机断电，卷纸却在动。海伦的原稿写着“我……雨太大，听不清”；归档稿只留下“道路可用”。两张纸叠在一起，像隔着时间对话。'); spend(state, 2); },
    read_unfiled_affidavits: () => { addEvidence(state, 'unfiled_affidavits'); addLog(state, '三份未交宣誓书互相矛盾，却都否认收到明确通行指令。每个人只记得自己那一小段雨声。'); spend(state, 3); },
    inspect_bridge_sign: () => { addEvidence(state, 'bridge_sign'); addLog(state, '路牌背面的“等待复核”被砂纸磨得将断未断；正面“道路可用”的红漆，干裂得像从别处搬来的结论。'); spend(state, 2); },
    read_unclaimed_reply: () => { state.flags.unclaimedReplyRead = true; addLog(state, '你把回执放回原处，没有为它补上一个更方便归档的答案。纸带背面露出铅笔字：没回答，不等于已经说完。', 'carry'); },
    expose_single_verdict: () => { addEvidence(state, 'single_verdict'); state.chapter = 2; state.day = Math.max(state.day, 2); addLog(state, '三份原始记录被叠到灯下。没有人伪造过整场事故；被制造出来的，是一个没有迟疑、可以指定唯一责任人的完整版本。', 'reveal'); spend(state, 1); },
    hear_helen: () => { addEvidence(state, 'helen_testimony'); state.trust.record += 1; addLog(state, '海伦承认自己删去了“也许”和“没听清”。她以为这样救援才会开始，如今却知道：把话写得坚定，也让 Eli 的名字变得最容易被追责。'); spend(state, 3); },
    hear_dale: () => { addEvidence(state, 'dale_testimony'); state.trust.responsibility += 1; addLog(state, '戴尔把左耳贴在收音机上，只听见杂音。他终于签下：我听到的是风、串台或人声；我不能确认那是否为指令。'); spend(state, 3); },
    hear_lena: () => { addEvidence(state, 'lena_testimony'); state.trust.memory += 1; addLog(state, '莉娜承认父亲带过路，也做过判断。她不再要求一份无罪证明，只要求档案别只记住他的名字。'); spend(state, 3); },
    find_original_steno: () => { addEvidence(state, 'original_steno'); addLog(state, 'B-7 架后的维修间里，原始速记页仍保留着“可能是风”“重复”“停顿”。海伦说，这些字曾让她觉得材料不够体面。', 'side'); spend(state, 2); },
    tune_old_radio: () => { addEvidence(state, 'distorted_channel'); addLog(state, '旧收音机卡在县应急频段。戴尔听了很久，终于说：我当年也许只是在等一个足够像命令的声音。', 'side'); spend(state, 2); },
    open_pencil_box: () => { addEvidence(state, 'pencil_box'); addLog(state, '潮湿的铅笔盒里有 Eli 的字条：路在哪儿，我说不清，但我能带人走。背面浅痕写着：别让他们只记我的名字。', 'side'); spend(state, 2); },
    polish_transcript: () => { state.flags.polished = true; state.trust.time += 1; addLog(state, '你把所有迟疑润色为肯定句。速记机安静下来，封存流程短暂顺畅；可每一个被整理掉的“不知道”，都失去了回来作证的机会。', 'choice'); spend(state, 1); },
    choose_official_record: () => { state.flags.decision = 'official'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.time += 1; addLog(state, '诺拉把只有一页的官方裁定放到封存箱上。它足够干净，足够完整，也足够容易让一个名字承担所有重量。', 'choice'); spend(state, 1); },
    choose_withdraw_docket: () => { state.flags.decision = 'withdraw'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.responsibility += 1; addLog(state, '戴尔把案卷抱在怀里。撤回能阻止替罪，却也会让所有不完整的纸在晨光里失去被查阅的资格。', 'choice'); spend(state, 1); },
    choose_limited_record: () => { state.flags.decision = 'limited'; state.chapter = 3; state.day = Math.max(state.day, 3); state.actionsLeft = 3; state.trust.record += 1; addLog(state, '海伦、戴尔与莉娜各自写下能够确认的部分，也写下不能确认的部分。诺拉说：这不会是一份好归档，但也许会是一份诚实的开始。', 'choice'); spend(state, 1); },
    collect_public_notes: () => { addEvidence(state, 'public_notes'); addLog(state, '陪审室的第七把椅子终于凉下来。桥头志愿者、司机和避难所住户留下七张短笺：没有一张完整，却没有一张替别人落款。', 'side'); spend(state, 2); },
    seal_official_record: () => finish(state, 'archived_accident'),
    withdraw_docket: () => finish(state, 'unheld_hearing'),
    file_limited_records: () => finish(state, 'limited_record'),
    open_public_gallery: () => finish(state, 'empty_jury_box'),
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
