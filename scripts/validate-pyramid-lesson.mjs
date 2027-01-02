#!/usr/bin/env node
/**
 * Validates a pyramid daily lesson file before commit.
 * Usage: node scripts/validate-pyramid-lesson.mjs [path/to/lesson.mdx]
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);

const SERIES_DIR = 'docs/learning/thinking/pyramid-principle-daily';
const REQUIRED_FM = [
  'series',
  'sidebar_position',
  'title',
  'description',
  'date',
  'lesson',
  'one_liner',
];

const REQUIRED_MARKERS = [
  '<PyramidSeriesRoot>',
  '<LessonChrome',
  '<CourseRoadmap',
  '<LessonHero',
  '<PyramidDiagram',
  '<CaseCompare',
  '<MicroExercise',
  '<CollapsiblePanel title="适用边界"',
  '<CollapsiblePanel title="可靠来源"',
];

export function parseFrontMatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const lines = match[1].split(/\r?\n/);
  const fm = {};
  for (const line of lines) {
    const m = line.match(/^([a-z_]+):\s*(.+)$/);
    if (m) fm[m[1]] = m[2].trim();
  }
  return fm;
}

export function validateLessonFile(filePath, root = process.cwd()) {
  const rel = path.relative(root, path.resolve(root, filePath));
  const errors = [];

  if (!rel.startsWith(SERIES_DIR) || rel.endsWith('index.mdx')) {
    errors.push(`Path must be under ${SERIES_DIR}/ and not index.mdx (got ${rel})`);
  }
  if (!/\.mdx$/.test(rel)) {
    errors.push('Lesson must be a .mdx file');
  }
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push('File does not exist');
    return {ok: false, errors};
  }

  const text = fs.readFileSync(path.join(root, rel), 'utf8');
  const fm = parseFrontMatter(text);
  if (!fm) errors.push('Missing YAML front matter');

  if (fm) {
    for (const key of REQUIRED_FM) {
      if (fm[key] == null || fm[key] === '') errors.push(`Missing front matter: ${key}`);
    }
    if (fm.series !== 'pyramid') errors.push('series must be pyramid');
  }

  for (const marker of REQUIRED_MARKERS) {
    if (!text.includes(marker)) errors.push(`Missing block marker: ${marker}`);
  }

  if (fm?.lesson === '2') {
    errors.push(...validateLesson02Content(text));
  }

  if (fm?.lesson === '3') {
    errors.push(...validateLesson03Content(text));
  }

  if (fm?.lesson === '4') {
    errors.push(...validateLesson04Content(text, root));
  }

  if (fm?.lesson === '5') {
    errors.push(...validateLesson05Content(text, root));
  }

  if (fm?.lesson === '6') {
    errors.push(...validateLesson06Content(text, root));
  }

  if (fm?.lesson === '7') {
    errors.push(...validateLesson07Content(text, root));
  }

  if (fm?.lesson === '8') {
    errors.push(...validateLesson08Content(text, root));
  }

  if (fm?.lesson === '9') {
    errors.push(...validateLesson09Content(text, root));
  }

  if (fm?.lesson === '10') {
    errors.push(...validateLesson10Content(text, root));
  }

  if (fm?.lesson === '11') {
    errors.push(...validateLesson11Content(text, root));
  }

  if (fm?.lesson === '12') {
    errors.push(...validateLesson12Content(text, root));
  }

  if (fm?.lesson === '13') {
    errors.push(...validateLesson13Content(text, root));
  }

  if (fm?.lesson === '14') {
    errors.push(...validateLesson14Content(text, root));
  }

  if (fm?.lesson === '15') {
    errors.push(...validateLesson15Content(text, root));
  }

  if (fm?.lesson === '16') {
    errors.push(...validateLesson16Content(text, root));
  }

  if (fm?.lesson === '17') {
    errors.push(...validateLesson17Content(text, root));
  }

  if (fm?.lesson === '18') {
    errors.push(...validateLesson18Content(text, root));
  }

  if (fm?.lesson === '19') {
    errors.push(...validateLesson19Content(text, root));
  }

  if (fm?.lesson === '20') {
    errors.push(...validateLesson20Content(text, root));
  }

  if (fm?.lesson === '21') {
    errors.push(...validateLesson21Content(text, root));
  }

  if (fm?.lesson === '22') {
    errors.push(...validateLesson22Content(text, root));
  }

  if (fm?.lesson === '23') {
    errors.push(...validateLesson23Content(text, root));
  }

  if (fm?.lesson === '24') {
    errors.push(...validateLesson24Content(text, root));
  }

  if (fm?.lesson === '25') {
    errors.push(...validateLesson25Content(text, root));
  }

  if (fm?.lesson === '26') {
    errors.push(...validateLesson26Content(text, root));
  }

  if (fm?.lesson === '27') {
    errors.push(...validateLesson27Content(text, root));
  }

  if (fm?.lesson === '28') {
    errors.push(...validateLesson28Content(text, root));
  }

  if (fm?.lesson === '29') {
    errors.push(...validateLesson29Content(text, root));
  }

  if (fm?.lesson === '30') {
    errors.push(...validateLesson30Content(text, root));
  }

  if (fm?.lesson === '31') {
    errors.push(...validateLesson31Content(text, root));
  }

  if (fm?.lesson === '32') {
    errors.push(...validateLesson32Content(text, root));
  }

  if (fm?.lesson === '34') {
    errors.push(...validateLesson34Content(text, root));
  }

  if (fm?.lesson === '35') {
    errors.push(...validateLesson35Content(text, root));
  }

  if (fm?.lesson === '36') {
    errors.push(...validateLesson36Content(text, root));
  }

  if (fm?.lesson === '37') {
    errors.push(...validateLesson37Content(text, root));
  }

  if (fm?.lesson === '38') {
    errors.push(...validateLesson38Content(text, root));
  }

  if (fm?.lesson === '39') {
    errors.push(...validateLesson39Content(text, root));
  }

  if (fm?.lesson === '40') {
    errors.push(...validateLesson40Content(text, root));
  }

  if (fm?.lesson === '41') {
    errors.push(...validateLesson41Content(text, root));
  }

  if (fm?.lesson === '42') {
    errors.push(...validateLesson42Content(text, root));
  }

  if (fm?.lesson === '43') {
    errors.push(...validateLesson43Content(text, root));
  }

  if (fm?.lesson === '44') {
    errors.push(...validateLesson44Content(text, root));
  }

  if (fm?.lesson === '45') {
    errors.push(...validateLesson45Content(text, root));
  }

  if (fm?.lesson === '46') {
    errors.push(...validateLesson46Content(text, root));
  }

  if (fm?.lesson === '47') {
    errors.push(...validateLesson47Content(text, root));
  }

  return {ok: errors.length === 0, errors, rel};
}

/**
 * Lesson 2 semantics: fictional cases, coherent exercise options, unrelated side topics.
 */
export function validateLesson02Content(text) {
  const errors = [];

  if (!/原创虚构|虚构教学例子/.test(text)) {
    errors.push('第2课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (text.includes('一篇表达只能有一个总观点')) {
    errors.push('避免「一篇表达只能有一个总观点」的绝对表述，应限定为单次论证/表达单元');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  if (/并不支撑改期/.test(text) && /空调/.test(text)) {
    errors.push('CaseCompare：空调与演示体验可能相关改期，不宜与「并不支撑改期」并用');
  }

  if (!/报销/.test(text)) {
    errors.push('CaseCompare 旁支应使用与改期无关的报销截止类提醒');
  }

  const optionB = text.match(
    /\{\s*id:\s*'B',\s*text:\s*'([^']*)'/,
  )?.[1];
  if (optionB && /改到周四/.test(optionB) && /周四我要外出半天/.test(optionB)) {
    errors.push('MicroExercise B：「改到周四」不能与「周四外出半天」作为同日支撑');
  }

  if (text.includes('correctId="B"') && text.includes('周四我要外出半天')) {
    const microBlock = text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2);
    if (/id:\s*'B'[\s\S]*?周四我要外出半天/.test(microBlock)) {
      errors.push('MicroExercise B 选项正文含与改期冲突的「周四外出半天」');
    }
  }

  return errors;
}

/**
 * Lesson 3 semantics: top-down walk, fictional cases, exercise B layered.
 */
export function validateLesson03Content(text) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第3课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/啰嗦版已经先说了结论/.test(text)) {
    errors.push('compareNotes 应点明啰嗦版已有结论但结论后堆细节');
  }

  if (/本课只教.*先说结论/.test(text) || /今天只练先说结论/.test(text)) {
    errors.push('本课要点是带读者走下金字塔，不应把全文重心写成仅教「先说结论」');
  }

  const hedgeTokens = ['好像', '不确定', '有人说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`CaseCompare/verbose 应保留「${token}」等原样措辞`);
    }
  }

  if (/主管反对切换|主管坚持不换|主管不许切换/.test(text)) {
    errors.push('理由 3 不能把「主管可以评估」升格为主管反对切换');
  }

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && !/id:\s*'B'[\s\S]*?往返更轻松/.test(microBlock)) {
    errors.push('MicroExercise B 应体现结论加分层理由与对应事实');
  }

  if (microBlock && /id:\s*'A'/.test(microBlock) && !/id:\s*'A'[\s\S]*?这次团建/.test(microBlock)) {
    errors.push('MicroExercise A 应先给结论但细节未分层');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第3课不应编造具体引语页码');
  }

  if (/本课已讲完读者问题|已掌握分组检查|今天讲完读者问题/.test(text)) {
    errors.push('不要把读者问题、分组检查写成本课已讲完');
  }

  if (!/留到后续课/.test(text)) {
    errors.push('读者问题、分组检查等应明确留到后续课');
  }

  return errors;
}

/**
 * Lesson 4 semantics: reader's question first, wrong-question verbose, SCQ not taught here.
 */
export function validateLesson04Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第4课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/啰嗦版主要在评价/.test(text) && !/答非所问/.test(text)) {
    errors.push('compareNotes 应点明啰嗦版在答另一个问题（或答非所问）');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const hedgeTokens = ['好像', '有人说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`CaseCompare/verbose 应保留「${token}」等原样措辞`);
    }
  }

  if (!/结业证书|讲师在业内口碑/.test(text)) {
    errors.push('啰嗦版应含与读者问题无关、但结构版不借用的旁支事实（如培训评价类措辞）');
  }

  if (/与去不去周四这场无关/.test(text)) {
    errors.push('compareNotes 不宜把口碑、证书说成与培训「完全无关」，应区分「培训好不好」与「周四去不去」');
  }

  if (/第\s*5–7\s*课、第\s*8\s*课和第\s*11\s*课/.test(text)) {
    errors.push('课程页前瞻课号应与 roadmap 一致（行动建议→第 9 课，情景/SCQ→第 8 课，界定问题→第 11 课）');
  }

  if (/行动建议[\s\S]{0,80}第\s*8\s*课/.test(text) && !/行动建议[\s\S]{0,80}第\s*9\s*课/.test(text)) {
    errors.push('行动建议应明确留到第 9 课（与 pyramid-roadmap.json 一致）');
  }

  if (/title:\s*'理由 3[^']*考核/.test(text)) {
    errors.push('理由 3 不得把「不记缺席」升格为「考核」等原文没有的概念');
  }

  errors.push(...validateLesson04Diagram(root));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && !/id:\s*'B'[\s\S]*?我建议/.test(microBlock)) {
    errors.push('MicroExercise B 应先回答读者问题（含明确建议或判断）');
  }

  if (microBlock && /id:\s*'A'/.test(microBlock) && !/id:\s*'A'[\s\S]*?值得/.test(microBlock)) {
    errors.push('MicroExercise A 应体现答非所问（评价会议/培训好坏而非是否召开）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第4课不应编造具体引语页码');
  }

  if (/本课已讲完.*SCQ|今天教完.*SCQ|已掌握.*SCQ 步骤/.test(text)) {
    errors.push('不要把 SCQ 完整步骤写成本课已教完');
  }

  if (/本课已讲完分组|今天讲完问题界定|已掌握分组检查/.test(text)) {
    errors.push('不要把分组检查、问题界定写成本课已讲完');
  }

  if (!/留到.*课|留到后续课/.test(text)) {
    errors.push('SCQ 步骤、分组检查、问题界定等应明确留到后续课');
  }

  if (!/周五.*方案|方案初稿/.test(text)) {
    errors.push('案例应围绕「周五交方案、周四培训去不去」类读者问题');
  }

  return errors;
}

/**
 * Lesson 4 diagram must stay aligned with CaseCompare reason 3 wording.
 */
export function validateLesson04Diagram(root) {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-04-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-04-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-04-diagram.json 不是合法 JSON');
    return errors;
  }

  const reasonItems =
    diagram.levels?.find((l) => l.id === 'reasons')?.items ?? [];
  const r3 = reasonItems.find((i) => i.id === 'r3');
  if (!r3) {
    errors.push('图中缺少理由 r3');
    return errors;
  }
  if (/考核|不影响考核/.test(r3.text)) {
    errors.push('图的理由 3 不得升格为「考核」等原文没有的概念');
  }
  if (!/缺席|可选/.test(r3.text)) {
    errors.push('理由 3 应概括可选与不记缺席类依据');
  }
  if (!/好像|补听|下季度|还有/.test(r3.text)) {
    errors.push('理由 3 应保留「好像」等不确定性（如补听或下季度场次）');
  }

  return errors;
}

/**
 * Lesson 5 semantics: group similar facts only; insight → lesson 6, critical grouping → lesson 7.
 */
export function validateLesson05Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第5课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/留到第\s*6\s*课|第\s*6\s*课再练/.test(text)) {
    errors.push('应明确「从一组事实里抽出见解」留到第 6 课');
  }

  if (!/第\s*7\s*课/.test(text)) {
    errors.push('应明确分组批判性检查留到第 7 课');
  }

  if (/本课已讲完.*见解|今天教完.*抽出见解|已掌握分组检查/.test(text)) {
    errors.push('不要把见解抽取或分组检查写成本课已讲完');
  }

  if (/There are three reasons/i.test(text)) {
    errors.push('不应把 course 页反例引语当作本课见解');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const hedgeTokens = ['好像', '可能', '不一定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`CaseCompare/verbose 应保留「${token}」等原样措辞`);
    }
  }

  if (!/啰嗦版把天气|混在一段话里/.test(text) && !/不同种类的事实混/.test(text)) {
    errors.push('compareNotes 应点明啰嗦版把不同种类事实混在一起');
  }

  if (!/野餐让人放松|值得安排/.test(text)) {
    errors.push('啰嗦版应含不参与分组的旁支评价，结构版不宜升格为论据');
  }

  if (/所以从一组事实里已经看出|因此必须去野餐/.test(text)) {
    errors.push('结构版总起不得把分组夸大为已抽出的见解');
  }

  if (!/差别只在是否按同类分组/.test(text)) {
    errors.push('compareNotes 应说明差别只在分组而非换事实');
  }

  errors.push(...validateLesson05Diagram(root));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (/CaseCompare\s*组件/.test(text)) {
    errors.push('正文不宜出现 CaseCompare 组件等开发术语');
  }

  if (/组别\s*4：同伴与时间[\s\S]*?面包店|title:\s*'组别 4：同伴与时间'[\s\S]*?面包店/.test(text)) {
    errors.push('「同伴与时间」组不宜放入面包店排队等与同伴档期无关的事实');
  }

  if (microBlock && !/出租前要处理|出租前.*哪些问题/.test(microBlock)) {
    errors.push('MicroExercise 题干应对准整套房屋出租前事项分类');
  }

  if (microBlock && !/id:\s*'B'[\s\S]*?和墙面有关/.test(microBlock)) {
    errors.push('MicroExercise B 应按相似点分组事实');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (
      /栏杆/.test(optionB) &&
      /和门窗有关[^']*栏杆|门窗有关：[^']*栏杆螺丝/.test(optionB) &&
      !/栏杆安全/.test(optionB)
    ) {
      errors.push('MicroExercise B 不得把阳台栏杆归入「门窗」组');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    const sharedFacts = ['墙皮', '水槽下面管子', '窗户关不严', '栏杆螺丝'];
    for (const token of sharedFacts) {
      if (optionA.includes(token) !== optionB.includes(token)) {
        errors.push(`MicroExercise A/B 事实集合应一致（含「${token}」）`);
      }
    }
  }

  if (microBlock && /id:\s*'A'/.test(microBlock) && !/id:\s*'A'[\s\S]*?墙皮/.test(microBlock)) {
    errors.push('MicroExercise A 应体现不同种类混在一起');
  }

  if (microBlock && /id:\s*'C'/.test(microBlock) && !/id:\s*'C'[\s\S]*?早该粉刷/.test(microBlock)) {
    errors.push('MicroExercise C 应体现只有笼统判断、未分组事实');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第5课不应编造具体引语页码');
  }

  if (/本课已讲完.*MECE|今天教完.*SCQ/.test(text)) {
    errors.push('不要把 MECE、SCQ 等写成本课已教完');
  }

  if (!/Grouping together low-level facts|相似的低层事实收成一组|相似的低层事实/.test(text)) {
    errors.push('应点明官网概念页第一步是相似事实分组');
  }

  return errors;
}

/**
 * Lesson 5 diagram: middle layer is group labels; facts must support correct group ids.
 */
export function validateLesson05Diagram(root) {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-05-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-05-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-05-diagram.json 不是合法 JSON');
    return errors;
  }

  const groups = diagram.levels?.find((l) => l.id === 'groups')?.items ?? [];
  if (groups.length < 3) {
    errors.push('图的中层应至少有若干同类组别');
  }
  const groupIds = new Set(groups.map((g) => g.id));

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  for (const f of facts) {
    if (!f.supports || !groupIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效组别`);
    }
  }

  const weatherFacts = facts.filter((f) => f.supports === 'g1');
  if (!weatherFacts.some((f) => /阵雨/.test(f.text)) || !weatherFacts.some((f) => /更晴/.test(f.text))) {
    errors.push('天气组事实应与正文天气类一致');
  }

  const gearFacts = facts.filter((f) => f.supports === 'g2');
  if (!gearFacts.some((f) => /野餐垫/.test(f.text)) || !gearFacts.some((f) => /保温箱/.test(f.text))) {
    errors.push('用具组事实不应张冠李戴（野餐垫、保温箱应在 g2）');
  }

  if (facts.some((f) => /野餐垫/.test(f.text) && f.supports !== 'g2')) {
    errors.push('野餐垫事实不得撑在非用具组上');
  }

  const peerFacts = facts.filter((f) => f.supports === 'g4');
  if (peerFacts.some((f) => /面包店|三明治|排队很长/.test(f.text))) {
    errors.push('图解「同伴与时间」组不应含面包店排队类事实');
  }
  if (
    peerFacts.length > 0 &&
    !peerFacts.some((f) => /小周|朋友/.test(f.text)) &&
    !peerFacts.some((f) => /汇合|出发|集合|下午到|上午/.test(f.text))
  ) {
    errors.push('图解同伴与时间组应含同伴档期或汇合时间类事实');
  }

  const middleLabel = diagram.levels?.find((l) => l.layer === 'middle')?.label ?? '';
  if (/理由/.test(middleLabel) && !/组别/.test(middleLabel)) {
    errors.push('图的中层标签宜用组别而非单独「理由」');
  }

  if (!/第\s*6\s*课/.test(diagram.caption ?? '')) {
    errors.push('图注应点明见解抽取留到第 6 课');
  }

  return errors;
}

function insightTextOverStrong(text) {
  if (/必去|必不去|必须选周日|肯定更晴|周日一定晴/.test(text)) return true;
  if (/一定晴/.test(text) && !/不能|还不|不宜|不是|不按|别按/.test(text)) return true;
  if (/一定下雨/.test(text) && !/不能|还不|不宜/.test(text)) return true;
  return false;
}

/**
 * Lesson 6 semantics: draw insight from grouped similar facts; critical grouping → lesson 7.
 */
export function validateLesson06Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第6课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/先把同类的事实收在一起/.test(text)) {
    errors.push('上节回顾应准确概括第 5 课要点（同类事实收成一组）');
  }

  if (
    !/Drawing an insight from having seen the similarity|从看到相似中抽出见解|从一组事实里抽出见解/.test(
      text,
    )
  ) {
    errors.push('应点明官网概念页第二步是从相似中抽出见解');
  }

  if (!/第\s*7\s*课/.test(text)) {
    errors.push('应明确 How to Look Critically at the Groupings 等分组检查留到第 7 课');
  }

  if (/本课已讲完分组检查|已掌握.*Look Critically|今天教完.*理由个数/.test(text)) {
    errors.push('不要把第 7 课的系统分组检查写成本课已讲完');
  }

  if (
    /There are three reasons/i.test(text) &&
    !/not an appropriate insight|不宜当作|不是.*恰当见解|反例|举例/.test(text)
  ) {
    errors.push('不应把「There are three reasons」类报个数写法当作恰当见解示范');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const requiredFactSnippets = [
    '周六预报说午后可能阵雨，不一定下透。',
    '周日好像更晴一点，但也不确定。',
    '野餐垫上周用完还没洗，可能来得及晾。',
    '保温箱盖子卡扣好像有点松，不一定漏气。',
    '导航显示两处草坪都要步行二十分钟左右。',
    '其中一处好像要预约，另一处先到先得。',
    '朋友小周周六上午有事，只能下午出发。',
    '大家原先说周日上午十点在地铁站集合，小周下午才能到，汇合时间可能要往后挪。',
  ];
  for (const snippet of requiredFactSnippets) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留野餐案列事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '不一定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';
  if (caseBlock && /conclusion="[^"]*(必去|必不去|一定选周日|周日一定晴|肯定更晴)/.test(caseBlock)) {
    errors.push('结构版结论不得把不确定性升格为必去/一定晴等过强判断');
  }
  if (caseBlock) {
    const titles = [...caseBlock.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
    for (const inner of titles) {
      if (/^(?:天气|野餐用具|地点|同伴)/.test(inner) && insightTextOverStrong(inner)) {
        errors.push('结构版各组见解不得明显强于事实（如一定晴、必去）');
        break;
      }
    }
  }

  if (!/差别.*抽出|见解.*事实强度|罗列完就停/.test(text)) {
    errors.push('compareNotes 应说明差别在于是否抽出与事实强度相符的见解');
  }

  if (!/换了一组事实/.test(text) && !/而不是换了一组虚构事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用相同事实而非换案');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const picnicInsightTitles = reasonTitles.filter((t) => /天气|用具|地点|同伴/.test(t));
  if (picnicInsightTitles.length < 4) {
    errors.push('CaseCompare 结构版应含四组见解（或「组别：见解」）标题');
  }
  if (picnicInsightTitles.some((t) => /^组别\s*\d：/.test(t) && !/：.*[。；]|不稳|还不|可能|好像|不确定|未必|要确认|要挪|不能按/.test(t))) {
    errors.push('CaseCompare 组别标题后应写出见解，不宜只重复组别标签');
  }
  if (reasonTitles.some((t) => /一共有.*条|共有\d|三个原因|两个理由/.test(t))) {
    errors.push('见解不宜只报个数（如「一共有两条」）');
  }

  errors.push(...validateLesson06Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && /出租前要处理|出租前.*哪些问题/.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复第 5 课出租房题');
  }

  if (microBlock && /组件|JSON/.test(microBlock)) {
    errors.push('MicroExercise 不宜出现组件、JSON 等开发术语');
  }

  if (microBlock && !/id:\s*'B'[\s\S]*?(见解|说明|意味着|还不|可能要|未必)/.test(microBlock)) {
    errors.push('MicroExercise B 应体现从分组事实抽出与强度相符的见解');
  }

  if (/CaseCompare\s*组件|PyramidDiagram\s*组件/.test(text)) {
    errors.push('正文不宜出现组件等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第6课不应编造具体引语页码');
  }

  if (!/one_liner|oneLiner/.test(text)) {
    errors.push('LessonHero oneLiner 应与 front matter one_liner 要点一致');
  }

  return errors;
}

/**
 * Lesson 6 diagram: middle layer is insights; facts support matching insight ids.
 */
export function validateLesson06Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-06-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-06-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-06-diagram.json 不是合法 JSON');
    return errors;
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (/组别/.test(middle.label ?? '') && !/见解/.test(middle.label ?? '')) {
    errors.push('图的中层标签应为见解而非仅「同类组别」');
  }
  if (middle.id === 'groups') {
    errors.push('第 6 图中层 id 宜用 insights 等，不应沿用 lesson 5 的 groups');
  }

  const insightItems = middle.items ?? [];
  const insightIds = new Set(insightItems.map((i) => i.id));
  if (insightItems.length < 4) {
    errors.push('图的中层应至少有四条例见的概括');
  }
  if (insightItems.some((i) => /^(天气与日子|野餐用具|地点与到达|同伴与时间)$/.test(i.text))) {
    errors.push('图的中层文字应是见解，不宜仅为组别名词');
  }
  if (insightItems.some((i) => /一共有|共有\d|三个原因/.test(i.text))) {
    errors.push('图的中层不宜用报个数充当见解');
  }
  if (insightItems.some((i) => insightTextOverStrong(i.text ?? ''))) {
    errors.push('图中见解不得过强（如一定晴、必去）');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  for (const f of facts) {
    if (!f.supports || !insightIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效见解 id`);
    }
  }

  const weatherFacts = facts.filter((f) => /阵雨|更晴/.test(f.text ?? ''));
  if (weatherFacts.length >= 2) {
    const weatherInsightIds = new Set(weatherFacts.map((f) => f.supports));
    if (weatherInsightIds.size !== 1) {
      errors.push('两条天气事实应支撑同一条天气见解');
    }
  }

  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构并点出本课在练抽出见解');
  }
  if (!/抽出见解|见解/.test(diagram.caption ?? '')) {
    errors.push('图注应点明本课练习抽出见解');
  }

  return errors;
}

/**
 * Lesson 7 semantics: critical check on parallel reasons (count, grouping, insight).
 */
export function validateLesson07Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第7课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/不超过事实强度的见解/.test(text)) {
    errors.push('上节回顾应准确概括第 6 课要点（抽出不超过事实强度的见解）');
  }

  if (!/批判性检查|检查并列/.test(text)) {
    errors.push('应说明本课对并列理由做批判性检查');
  }

  if (!/How to Look Critically at the Groupings/.test(text)) {
    errors.push('应引用课程页 How to Look Critically at the Groupings');
  }

  if (!/not an appropriate insight|不是.*恰当见解/.test(text)) {
    errors.push('应点明 “There are three reasons” 不是恰当见解');
  }

  if (!/个数对不对|分组找得对不对|见解是否恰当/.test(text)) {
    errors.push('应列出三项检查（个数、分组、见解）');
  }

  if (/本课已讲完.*SCQ|今天教完.*问题界定|本课讲完行动建议/.test(text)) {
    errors.push('不要把 SCQ、问题界定、行动建议等写成本课已教完');
  }

  if (/MECE/.test(text) && !/教学用语|帮助理解/.test(text)) {
    errors.push('提及 MECE 时应标明为教学用语而非官网本段原话');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const requiredFactSnippets = [
    '最近两次迭代里，需求在群里中途改过，有人说可能没注意到 @ 提醒。',
    '在群里搜旧对话，有时要等挺久才出结果，不一定每次都很慢。',
    '上周试运行里，八人团队里大概三人好像打开过看板视图，其余好像还没点开。',
    '后端同事说留在群里上下文已经都在，可能不太想两边切。',
    '安全同事说供应商的数据条款可能还在审，目前好像不能下定论。',
    '免费席位上限明年一季度可能碰到，还不确定会不会超。',
  ];
  for (const snippet of requiredFactSnippets) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留换工具案事实：「${snippet.slice(0, 14)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '不一定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';
  if (caseBlock && /conclusion="[^"]*(必须换|下周就换|一定切换|全员必换)/.test(caseBlock)) {
    errors.push('结构版结论不得把不确定性升格为必须切换等过强判断');
  }

  if (!/差别.*检查|个数|分组|见解/.test(text) || !/同一批事实|相同事实/.test(text)) {
    errors.push('compareNotes 应点明两版事实相同、差别在检查（个数/分组/见解）');
  }

  if (!/饭团|便利店/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如便利店饭团）');
  }
  if (caseBlock && /title:\s*'[^']*饭团/.test(text)) {
    errors.push('结构版不得把旁支饭团升格为一条理由');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const toolReasons = reasonTitles.filter((t) => /协作|试用|切换前提|意愿/.test(t));
  if (toolReasons.length !== 3) {
    errors.push('CaseCompare 结构版经检查后应正好三条并列理由');
  }
  if (reasonTitles.some((t) => /^一共有|共有\d个理由|There are three reasons$/i.test(t.trim()))) {
    errors.push('结构版理由标题不宜只报个数');
  }

  errors.push(...validateLesson07Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && /野餐|出租房/.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复第 5–6 课案例');
  }

  if (microBlock && /咖啡机|饭团/.test(microBlock)) {
    errors.push('MicroExercise 选项不应引入题干未给出的旁支事实');
  }

  if (microBlock) {
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && /一共有/.test(optionA) && !/各算一条|重复|拆成|关旧路径/.test(optionA)) {
      errors.push('MicroExercise A 应体现未经检查的个数或分组问题');
    }
    if (optionB && !/流程|系统|规则/.test(optionB)) {
      errors.push('MicroExercise B 应按相似点分组并写出见解');
    }
    if (optionB && !/还不|可能|好像|未必|弹性|不能假设/.test(optionB)) {
      errors.push('MicroExercise B 见解应与不确定性措辞相称');
    }
    const explanation =
      microBlock.match(/explanation="([^"]+)"/)?.[1]
      ?? microBlock.match(/explanation=\{['"`]([^'"`]+)['"`]\}/)?.[1]
      ?? '';
    if (/无关旁支/.test(explanation) && !/饭团|咖啡|便利店/.test(microBlock)) {
      errors.push('MicroExercise 解析不宜把「无关旁支」当作 A 的主错（除非题干或选项真有题干外旁支）');
    }
    if (optionB && /流程[：:]/.test(optionB)) {
      const head = optionB.split(/流程[：:]/)[0];
      if (head.length < 6 || !/最好先|不宜|先确认|再定|还不能|留弹性|都还有不确定/.test(head)) {
        errors.push('MicroExercise B 宜有由三条理由共同支撑的谨慎总判断，而非只有分列见解');
      }
    }
    if (/可能下月才公布|还不确定要不要先改/.test(microBlock) && optionB) {
      const ruleSeg = optionB.match(/规则[：:][^。]+/)?.[0] ?? '';
      if (
        ruleSeg
        && /下月才公布|标准未定/.test(ruleSeg)
        && !/可能|还不确定|好像/.test(ruleSeg)
      ) {
        errors.push('MicroExercise B 规则条见解应保留题干「可能」「还不确定」强度');
      }
      const sysSeg = optionB.match(/系统[：:][^。]+/)?.[0] ?? '';
      if (sysSeg && /上传习惯|不会传附件/.test(sysSeg) && !/可能|好像|还不/.test(sysSeg)) {
        errors.push('MicroExercise B 系统条见解应保留题干不确定性措辞');
      }
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';
  if (
    compareNotesBlob
    && /算一条|混成一条/.test(compareNotesBlob)
    && /@/.test(compareNotesBlob)
    && /搜/.test(compareNotesBlob)
    && !/共同相似|相似点|同组|群内信息/.test(compareNotesBlob)
  ) {
    errors.push(
      'compareNotes 若批评啰嗦版把 @ 与搜旧消息合并计数，应说明结构版同组依据（如共同相似点），避免「前错后对」假象',
    );
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第7课不应编造具体引语页码');
  }

  if (!/第\s*5\s*课/.test(text) && !/分组/.test(text)) {
    errors.push('适用边界或回顾应提及本课不代替第 5 课分组');
  }

  return errors;
}

/**
 * Lesson 7 diagram: middle layer is checked parallel reasons; not count-only.
 */
export function validateLesson07Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-07-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-07-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-07-diagram.json 不是合法 JSON');
    return errors;
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/检查|理由/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出经检查站得住的并列理由');
  }
  if (middle.id === 'insights' && !/理由|检查/.test(diagram.caption ?? '')) {
    errors.push('第 7 图中层宜为 reasons 等，语义为经检查的理由而非纯见解层');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条例经检查的并列理由');
  }
  if (reasonItems.some((i) => /一共有|There are three reasons/i.test(i.text ?? ''))) {
    errors.push('图的中层不宜用报个数充当理由或见解');
  }
  if (reasonItems.some((i) => insightTextOverStrong(i.text ?? ''))) {
    errors.push('图中理由概括不得过强（如必须切换）');
  }
  if (reasonItems.some((i) => /^(协作|试用|切换)/.test(i.text ?? '') && (i.text ?? '').length < 12)) {
    errors.push('图的中层文字应是带见解的理由概括，不宜仅为类别名词');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length < 6) {
    errors.push('图底层应含换工具案六条事实');
  }
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (!r1Facts.some((f) => /@/.test(f.text)) || !r1Facts.some((f) => /搜旧对话/.test(f.text))) {
    errors.push('协作组事实应含 @ 漏看与搜对话类条目');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (!r2Facts.some((f) => /看板/.test(f.text)) || !r2Facts.some((f) => /留在群里/.test(f.text))) {
    errors.push('试用意愿组应含看板试用与留在群里类事实');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (!r3Facts.some((f) => /安全/.test(f.text)) || !r3Facts.some((f) => /席位/.test(f.text))) {
    errors.push('切换前提组应含安全审查与席位类事实');
  }

  if (!/批判性检查|检查/.test(diagram.caption ?? '')) {
    errors.push('图注应点明本课练习分组/并列理由的批判性检查');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  return errors;
}

/**
 * Lesson 8 semantics: SCQ path — situation, complication, question, then answer.
 */
export function validateLesson08Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第8课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/个数.*分组.*见解|并列理由.*检查/.test(text)) {
    errors.push('上节回顾应概括第 7 课要点（个数、分组与见解的检查）');
  }

  if (!/情景|Situation/.test(text) || !/变化|Complication/.test(text) || !/问题|Question/.test(text)) {
    errors.push('应说明情景（S）、变化（C）、问题（Q）三步');
  }

  if (!/SCQ Framework|identifying the question in your reader's mind/i.test(text)) {
    errors.push('可靠来源或正文应提及官网 SCQ Framework 与识别读者 question 的用途');
  }

  if (!/How to Build a Pyramid|identify the reader's question/i.test(text)) {
    errors.push('应引用课程页 How to Build a Pyramid 中先弄清读者 question 的表述');
  }

  if (!/第\s*4\s*课|弄清读者心里的问题/.test(text)) {
    errors.push('应说明与第 4 课「先弄清问题」的衔接');
  }

  if (!/先说结论|顶端答案|再给出顶端答案/.test(text)) {
    errors.push('应点明问题清楚后仍先说结论（顶端答案），与第 1 课一致');
  }

  if (!/第\s*9\s*课/.test(text) || !/第\s*10\s*课/.test(text) || !/第\s*11\s*课/.test(text) || !/第\s*12\s*课/.test(text)) {
    errors.push('应前瞻第 9–12 课主题但不展开');
  }

  if (
    /本课已(经)?讲完.*行动建议|今天教完.*归纳与演绎|本课展开讲授.*复杂情境|全文回头检查的具体步骤/.test(
      text,
    )
  ) {
    errors.push('不要把第 9–12 课主题写成本课已教完或展开讲授');
  }

  if (/结论埋在长篇背景.*正确|不给答案.*示范/.test(text)) {
    errors.push('不宜把「不给答案」或把结论埋进长背景当作正确示范');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const requiredFactSnippets = [
    '财务同事说捐款入账可能要等新捐赠管理办法出台，还不确定能否和抽奖奖金走同一笔预算。',
    '工会介绍捐步时提到步数可以折算小额捐款，但具体额度口径好像还在和法务核对。',
    '有的同事在茶水间聊天时好像更想保留面对面热闹感。',
    '也有人表示愿意试试捐步，但目前好像还没有统一问卷结果。',
    '活动筹备组说距离年会还有六周，节目单好像还在收意见。',
    '去年年会到场率大概八成，抽奖时现场气氛挺热闹。',
    '筹备同事担心大改形态可能来不及排练收尾，也不一定来得及把捐步互动排进流程。',
  ];
  for (const snippet of requiredFactSnippets) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留年会案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '不一定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';
  if (caseBlock && !/scq=\{\{/.test(caseBlock)) {
    errors.push('CaseCompare 结构版应通过 scq 属性展示可读的情景、变化、问题三句');
  }
  if (caseBlock && /scq=\{\{/.test(caseBlock)) {
    const scqBody = caseBlock.match(/scq=\{\{([\s\S]*?)\}\}\s*\n\s*conclusion=/)?.[1] ?? '';
    if (!/situation:/.test(scqBody) || !/complication:/.test(scqBody) || !/question:/.test(scqBody)) {
      errors.push('scq 应含 situation、complication、question 三项');
    }
  }
  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion && /小规模抽奖/.test(structuredConclusion)) {
    errors.push('结构版结论不宜写「小规模抽奖」等无事实依据的规模判断');
  }
  if (
    structuredConclusion
    && /(全面改成捐步|必须改成捐步|立刻全面)/.test(structuredConclusion)
    && !/不宜|不要|还不能|不宜现在/.test(structuredConclusion)
  ) {
    errors.push('结构版结论不得把不确定性升格为必须全面改捐步等过强判断');
  }

  if (!/S→C→Q|情景.*变化.*问题/.test(text)) {
    errors.push('compareNotes 或正文应点明结构版先走 S→C→Q 再答');
  }

  if (!/同一批事实|相同事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实');
  }

  if (!/停车位|摇号/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如停车位摇号）');
  }
  if (caseBlock && /title:\s*'[^']*摇号/.test(text)) {
    errors.push('结构版不得把旁支摇号升格为一条理由');
  }

  if (!/麻辣香锅|食堂/.test(text)) {
    errors.push('啰嗦版宜用不参与成理由的旁支背景冲淡问题（如食堂侧写）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const scqReasons = reasonTitles.filter((t) => /预算|偏好|筹备/.test(t));
  if (scqReasons.length !== 3) {
    errors.push('CaseCompare 结构版在带上问题后应有三条并列理由');
  }

  errors.push(...validateLesson08Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && /野餐|群聊换|报销单据|出租房检修/.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复前几课案例');
  }

  if (microBlock && /停车位摇号|年会抽奖/.test(microBlock)) {
    errors.push('MicroExercise 不宜重复本课年会案例');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/情景|变化|问题/.test(optionB)) {
      errors.push('MicroExercise B 应体现情景→变化→问题路径');
    }
    if (optionB && !/不宜|还不|未查清|摸底|先/.test(optionB)) {
      errors.push('MicroExercise B 答案应与事实强度相符（谨慎）');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/带到.*问题|情景/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否把读者带到问题前');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第8课不应编造具体引语页码');
  }

  if (!/教学设计/.test(text)) {
    errors.push('展开 S/C/Q 操作步骤时应标明为教学设计');
  }

  if (!/第\s*5.*7\s*课|分组.*见解.*检查/.test(text)) {
    errors.push('适用边界应提及本课不代替第 5–7 课分组与检查');
  }

  return errors;
}

/**
 * Lesson 8 diagram: top is answer after SCQ; middle reasons; facts support ids; not SCQ labels only.
 */
export function validateLesson08Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-08-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-08-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-08-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/情景|变化|问题|带到/.test(diagram.caption ?? '')) {
    errors.push('图注应点明用情景把读者带到问题前');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (!/抽奖|捐步/.test(topText) || !/保留|不宜|摸底/.test(topText)) {
    errors.push('图顶层应是回答问题后的顶端答案，不宜只写「有一个问题」');
  }
  if (/^问题[：:]\s*$/.test(topText)) {
    errors.push('图顶层不宜只有问题标签而无答案');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (/^情景$|^变化$|^问题$/.test(middle.label ?? '')) {
    errors.push('图的中层不宜仅用情景/变化/问题类别词而无理由结构');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条支撑答案的并列理由');
  }
  if (reasonItems.some((i) => /^(情景|变化|问题)$/.test(i.text ?? ''))) {
    errors.push('图的中层条目应是理由概括，不宜仅为 SCQ 类别词');
  }
  if (reasonItems.some((i) => insightTextOverStrong(i.text ?? ''))) {
    errors.push('图中理由概括不得过强（如必须全面改捐步）');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length < 7) {
    errors.push('图底层应含年会案例七条事实');
  }
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (!r1Facts.some((f) => /捐赠|预算/.test(f.text)) || !r1Facts.some((f) => /法务|额度/.test(f.text))) {
    errors.push('预算与合规组应含捐赠入账与额度核对类事实');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (!r2Facts.some((f) => /热闹/.test(f.text)) || !r2Facts.some((f) => /捐步/.test(f.text))) {
    errors.push('同事偏好组应含热闹感与捐步意愿类事实');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (!r3Facts.some((f) => /六周|节目单/.test(f.text)) || !r3Facts.some((f) => /排练/.test(f.text))) {
    errors.push('筹备节奏组应含时间窗口与排练类事实');
  }
  if (r3Facts.some((f) => /去年|八成/.test(f.text))) {
    errors.push('去年到场/热闹宜放在偏好或情景侧，不宜仅挂在筹备节奏理由下');
  }
  const r2FactsHot = facts.filter((f) => f.supports === 'r2');
  if (!r2FactsHot.some((f) => /去年|八成/.test(f.text))) {
    errors.push('同事偏好组宜含去年热闹体验类事实，支撑保留抽奖的偏好语境');
  }
  if (/小规模抽奖/.test(topText)) {
    errors.push('图顶层不宜写无依据的「小规模抽奖」');
  }

  if (lessonText && !lessonText.includes('公司年会按惯例有压轴抽奖')) {
    errors.push('年会情景宜在正文中交代惯例抽奖与热闹体验');
  }

  return errors;
}

/**
 * Lesson 9 semantics: recommendations provoke action — executable total + parallel actions.
 */
export function validateLesson09Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第9课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/情景|变化/.test(text) || !/问题前|带到/.test(text)) {
    errors.push('上节回顾应概括第 8 课情景—变化—问题前要点');
  }

  if (!/How to Deal with Action Ideas|provoke action|lead to change/i.test(text)) {
    errors.push('应引用课程页 How to Deal with Action Ideas 及 provoke action / lead to change');
  }

  if (!/推动行动|能推动行动/.test(text)) {
    errors.push('应点明本课练「建议写得能推动行动」');
  }

  if (!/第\s*10\s*课/.test(text) || !/第\s*11\s*课/.test(text) || !/第\s*12\s*课/.test(text)) {
    errors.push('应前瞻第 10–12 课主题但不展开');
  }

  if (
    /本课已(经)?讲完.*归纳与演绎|今天教完.*复杂情境|本课展开讲授.*全文回头检查/.test(text)
  ) {
    errors.push('不要把第 10–12 课主题写成本课已教完或展开讲授');
  }

  if (!/教学设计/.test(text)) {
    errors.push('展开操作步骤时应标明为教学设计');
  }

  if (!/第\s*4\s*课|第\s*5.*7\s*课|第\s*8\s*课/.test(text)) {
    errors.push('适用边界应提及本课不代替第 4–8 课已学步骤');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const requiredFactSnippets = [
    '三楼会议室多年来凭前台登记领钥匙，同事一般熟悉这套做法。',
    '工作日下午两点到四点高峰时段，纸质登记表常常约满，偶尔为签字先后顺序争执。',
    'IT 同事说工牌读头接口可能能对接，但与会议室日历的联动还没试过，排期好像还要四到六周，还不确定能否赶上本季度窗口。',
    '安防同事说若改成自助进出，审计日志格式可能要用新规，制度草案好像还在内审，还不确定何时能定稿。',
    '有的团队习惯到前台当面交接钥匙，也有人表示愿意用 App 提前一天预约。',
    '设施组拿到读头安装报价单，但采购审批周期好像还不明朗，不一定本季能走完。',
  ];
  for (const snippet of requiredFactSnippets) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留会议室案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '不一定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';
  if (caseBlock && /scq=\{\{/.test(caseBlock)) {
    errors.push('本课 CaseCompare 可不使用 scq；若未用则不要在 compareNotes 里声称结构版先展示 SCQ');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion && /建议考虑|关于.*的一些想法|可以再议/.test(structuredConclusion)) {
    errors.push('结构版总建议应是可执行行动，不宜停在「建议考虑」式空话');
  }
  if (structuredConclusion && !/试点|并排|两周|问询|保留|核对|缺口|批准/.test(structuredConclusion)) {
    errors.push('结构版总建议宜含读者可执行或拍板的具体步骤（如核对、试点、保留兜底）');
  }
  if (
    structuredConclusion
    && /(全楼一律|一律刷牌|全面自助)/.test(structuredConclusion)
    && !/不宜|不要|还不能|保留|试点/.test(structuredConclusion)
  ) {
    errors.push('结构版总建议不得把不确定性升格为必须立刻全面刷牌自助');
  }
  if (
    structuredConclusion
    && /(未来|下月).{0,8}(六周|试点|试运行)/.test(structuredConclusion)
    && !/条件满足|书面批准|核对条件|批准后再|待接口/.test(structuredConclusion)
  ) {
    errors.push('结构版总建议不宜在未核实条件、排期与审批前就按下固定周数启动试点');
  }
  if (structuredConclusion && /草案/.test(structuredConclusion) && !/不等于|不宜把草案|草案不等于/.test(structuredConclusion)) {
    errors.push('涉及制度草案时，结构版宜点明草案达标不等于正式合规授权');
  }

  const reasonTitlesOrdered = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const pilotIdx = reasonTitlesOrdered.findIndex((t) => /试点|并行试运行/.test(t));
  const willIdx = reasonTitlesOrdered.findIndex((t) => /意愿|问询/.test(t));
  if (pilotIdx >= 0 && willIdx >= 0 && willIdx > pilotIdx) {
    errors.push('摸清意愿类行动宜排在限定试点之前，不宜写在试点行动之后');
  }

  const firstActionTitle = reasonTitlesOrdered.find((t) => /联调|核对|合规|排期/.test(t)) ?? '';
  if (
    firstActionTitle
    && /两周内/.test(firstActionTitle)
    && /试连|联调/.test(firstActionTitle)
    && !/缺口|排期清单|可行排期|提议期限/.test(firstActionTitle)
  ) {
    errors.push('在事实写联调排期约四到六周时，不宜把两周写成完成全部试连，宜改为排期与缺口摸底');
  }

  if (/啰嗦版以.*收尾/.test(text)) {
    errors.push('compareNotes 不宜写「啰嗦版以…收尾」，因啰嗦版其后还有升格断言等正文');
  }

  if (caseBlock && !/原创教学建议|并非.*唯一方案/.test(text)) {
    errors.push('结构版示范中的特定期限或试点规模宜标明为原创教学建议，而非事实推出的唯一方案');
  }

  if (!/同一批事实|相同事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实');
  }

  if (!/推动行动|可执行|并列行动/.test(text)) {
    errors.push('compareNotes 或正文应点明差别在建议是否写得能推动行动');
  }

  if (caseBlock && /先展示.{0,16}SCQ/.test(text) && !/不先展示/.test(text)) {
    errors.push('未使用 scq 时 compareNotes 不宜声称结构版先展示 SCQ');
  }

  if (!/绿植|浇灌/.test(text)) {
    errors.push('啰嗦版宜含不参与成行动的旁支（如绿植浇灌提醒）');
  }
  if (caseBlock && /title:\s*'[^']*绿植/.test(text)) {
    errors.push('结构版不得把绿植旁支升格为一条并列行动');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const actionReasons = reasonTitles.filter((t) => /联调|试点|意愿|合规|核对|排期/.test(t));
  if (actionReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条并列行动（核对排期、摸底意愿、限定试点等）');
  }

  errors.push(...validateLesson09Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes = /野餐|群聊换|出租房检修|年会抽奖|捐步|消防演练|停车位摇号|三楼会议室|工牌自助/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复前几课或本课案例场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/行动|两周|一周|试跑|并排/.test(optionB)) {
      errors.push('MicroExercise B 应写出能推动行动的并列步骤');
    }
    if (optionB && !/还不|不明朗|先保留|再定/.test(optionB)) {
      errors.push('MicroExercise B 答案应与事实强度相符（谨慎）');
    }
    if (optionB && /试跑一次/.test(optionB) && /两次/.test(optionB)) {
      errors.push('MicroExercise B 中总建议的试跑次数与行政演练名额不宜不一致（一次/两次）');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/关于|建议研究|全面/.test(optionA)) {
      errors.push('MicroExercise A 宜体现建议含糊或过强');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && /总建议|行动：/.test(optionC)) {
      errors.push('MicroExercise C 宜只有背景、无可执行建议');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/推动行动|可执行|并列/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否能推动行动');
    }
    if (explanation && /好像.*原样|保持原样.*好像|逐字保留.*好像/.test(explanation)) {
      errors.push('MicroExercise 解析不宜声称 B 逐字保留「好像」，B 通常用概括语表达不确定性');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第9课不应编造具体引语页码');
  }

  return errors;
}

/**
 * Lesson 9 diagram: top = actionable recommendation; middle = parallel actions; facts align.
 */
export function validateLesson09Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-09-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-09-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-09-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/推动行动|并列行动|可执行/.test(diagram.caption ?? '')) {
    errors.push('图注应点明建议写得能推动行动');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (!/试点|并排|保留|不宜|核对|缺口/.test(topText) || !/工牌|预约/.test(topText)) {
    errors.push('图顶层应是可执行的总建议（含核对、试点/保留兜底与不宜全面切换）');
  }
  if (
    topText
    && /(未来|下月).{0,8}(六周|试点)/.test(topText)
    && !/条件满足|书面批准|核对|批准后再|待接口/.test(topText)
  ) {
    errors.push('图顶层不宜在未写清条件核实与批准前就按下固定周数启动试点');
  }
  if (topText && /两周内.*试连/.test(topText) && !/缺口|排期|清单|提议期限/.test(topText)) {
    errors.push('图顶层「两周」宜指向排期与缺口摸底，不宜写成两周内完成全部试连');
  }
  if (/建议考虑|关于.*思考/.test(topText)) {
    errors.push('图顶层不宜是题目式空话');
  }
  if (
    /(全楼一律|一律刷牌)/.test(topText)
    && !/不宜|不要|还不能|保留/.test(topText)
  ) {
    errors.push('图顶层不宜在无兜底表述下过强要求全楼刷牌');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (/^情景$|^变化$|^问题$/.test(middle.label ?? '')) {
    errors.push('图的中层不宜仅用情景/变化/问题类别词');
  }

  const actionItems = middle.items ?? [];
  const actionIds = new Set(actionItems.map((i) => i.id));
  if (actionItems.length !== 3) {
    errors.push('图的中层应正好三条并列行动');
  }
  if (actionItems.some((i) => /^(情景|变化|问题)$/.test(i.text ?? ''))) {
    errors.push('图的中层条目应是行动概括，不宜仅为 SCQ 类别词');
  }
  if (!actionItems.some((i) => /联调|IT|安防|核对|排期/.test(i.text ?? ''))) {
    errors.push('并列行动应含核对排期或联调与合规类步骤');
  }
  if (!actionItems.some((i) => /限定并排试点|并排试运行|高峰工牌/.test(i.text ?? ''))) {
    errors.push('并列行动应含限定并排试点类步骤');
  }
  if (!actionItems.some((i) => /问询|意愿|交接/.test(i.text ?? ''))) {
    errors.push('并列行动应含摸清意愿类步骤');
  }
  if (actionItems.some((i) => insightTextOverStrong(i.text ?? ''))) {
    errors.push('图中行动概括不得过强（如必须全楼刷牌）');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length < 6) {
    errors.push('图底层应含会议室案例至少六条事实');
  }
  for (const f of facts) {
    if (!f.supports || !actionIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效行动 id`);
    }
  }

  const canonicalFacts = [
    '三楼会议室多年来凭前台登记领钥匙，同事一般熟悉这套做法。',
    '工作日下午两点到四点高峰时段，纸质登记表常常约满，偶尔为签字先后顺序争执。',
    'IT 同事说工牌读头接口可能能对接，但与会议室日历的联动还没试过，排期好像还要四到六周，还不确定能否赶上本季度窗口。',
    '安防同事说若改成自助进出，审计日志格式可能要用新规，制度草案好像还在内审，还不确定何时能定稿。',
    '有的团队习惯到前台当面交接钥匙，也有人表示愿意用 App 提前一天预约。',
    '设施组拿到读头安装报价单，但采购审批周期好像还不明朗，不一定本季能走完。',
  ];
  for (const snippet of canonicalFacts) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const verifyId = actionItems.find((i) => /联调|核对|IT|安防|排期/.test(i.text ?? ''))?.id;
  const pilotId = actionItems.find((i) => /限定并排试点|并排试运行|高峰工牌/.test(i.text ?? ''))?.id;
  const willId = actionItems.find((i) => /摸清意愿|发简短问询/.test(i.text ?? ''))?.id;
  const verifyFacts = facts.filter((f) => f.supports === verifyId);
  if (
    verifyId
    && (!verifyFacts.some((f) => /IT|工牌|接口/.test(f.text)) || !verifyFacts.some((f) => /安防|审计/.test(f.text)))
  ) {
    errors.push('核对排期类行动应含 IT 接口与安防日志类事实');
  }
  const pilotFacts = facts.filter((f) => f.supports === pilotId);
  if (
    pilotId
    && (!pilotFacts.some((f) => /前台|钥匙/.test(f.text)) || !pilotFacts.some((f) => /高峰|约满/.test(f.text)))
  ) {
    errors.push('限定试点行动应含登记惯例与高峰争执类事实');
  }
  const willFacts = facts.filter((f) => f.supports === willId);
  if (willId && !willFacts.some((f) => /当面|App|预约/.test(f.text))) {
    errors.push('摸清意愿行动应含交接偏好类事实');
  }
  const willAction = actionItems.find((i) => i.id === willId);
  const pilotAction = actionItems.find((i) => i.id === pilotId);
  if (willAction && pilotAction) {
    const willPos = actionItems.indexOf(willAction);
    const pilotPos = actionItems.indexOf(pilotAction);
    if (willPos > pilotPos) {
      errors.push('图中摸清意愿行动宜排在限定试点之前');
    }
  }

  if (lessonText && !lessonText.includes('三楼会议室多年来凭前台登记领钥匙')) {
    errors.push('会议室惯例宜在正文中交代前台登记领钥匙');
  }

  return errors;
}

/**
 * Lesson 10 semantics: induction (parallel) vs deduction (chain); do not disguise chains as parallel reasons.
 */
export function validateLesson10Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第10课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/推动行动|能执行|能拍板|建议考虑一下/.test(text)) {
    errors.push('上节回顾应概括第 9 课行动建议要点');
  }

  if (!/deduction and induction|Deduction and induction/i.test(text)) {
    errors.push('应引用 Pearson 公开介绍或目录中 deduction and induction 表述');
  }

  if (!/explains the difference between deduction and induction/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍 explains the difference between deduction and induction');
  }

  if (!/相似的低层事实收成一组|相似低层事实|相似.*事实收成一组/.test(text)) {
    errors.push('应点明官网概念页相似低层事实分组与归纳思路的衔接');
  }

  if (!/归纳/.test(text) || !/演绎/.test(text)) {
    errors.push('应说明归纳与演绎两种推理方式');
  }

  if (!/教学设计/.test(text)) {
    errors.push('展开归纳/演绎操作说明时应标明为教学设计');
  }

  if (!/第\s*5.*6\s*课|第\s*5–6\s*课/.test(text)) {
    errors.push('应衔接第 5–6 课分组与抽见解（归纳）');
  }

  if (!/第\s*11\s*课/.test(text) || !/第\s*12\s*课/.test(text)) {
    errors.push('应前瞻第 11–12 课主题但不展开');
  }

  if (
    /本课已(经)?讲完.*问题想清楚|今天教完.*回头检查|本课展开讲授.*界定问题/.test(text)
  ) {
    errors.push('不要把第 11–12 课主题写成本课已教完或展开讲授');
  }

  if (!/课程页.*并未|未单独列出.*归纳/.test(text)) {
    errors.push('应说明课程页未单独列出归纳与演绎条目，不宜据课程页下定义');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const requiredFactSnippets = [
    '三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。',
    '本学期学校把早自习铃改到七点十分；六点半时宿舍走廊可能还比较安静，但还不确定新作息下六点半收听率会不会掉。',
    '设备组说调钟软件可能能一键改时，但与课表播报模块的联动好像还没试过。',
    '播音员反映七点半前录音棚外人声夹杂可能更少，但录音棚上午档预约表常常约满。',
    '有老师觉得六点半利于简短校务提醒，也有同学表示希望多睡二十分钟再听。',
    '上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。',
  ];
  for (const snippet of requiredFactSnippets) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留广播站案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '不一定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  if (!/还不确定/.test(text)) {
    errors.push('CaseCompare/verbose 应保留「还不确定」等原样措辞');
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (
    structuredConclusion
    && /(必须全线|立即改档|下月起必须)/.test(structuredConclusion)
    && !/不宜|不要|还不能|先试播|试点/.test(structuredConclusion)
  ) {
    errors.push('结构版结论不得把不确定性升格为必须全线改档');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|相同事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实');
  }

  if (!/推理关系|归纳.*演绎|演绎.*归纳/.test(text) && !/推理关系/.test(compareNotesBlob)) {
    errors.push('compareNotes 或正文应点明差别在推理关系（归纳并列 vs 演绎成链）');
  }

  if (
  !/伪装|推演步骤/.test(compareNotesBlob)
    && !/理由一[\s\S]{0,40}理由二/.test(caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '')
  ) {
    errors.push('compareNotes 应点明啰嗦版把演绎步骤伪装成并列理由');
  }

  if (
    compareNotesBlob
    && !/演绎链|若用演绎|改写成.*演绎/.test(compareNotesBlob)
    && !/演绎链|若用演绎|改写成.*演绎/.test(text.replace(/<MicroExercise[\s\S]*?\/>\s*/g, ''))
  ) {
    errors.push('compareNotes 或正文应点明同一批事实可改写成演绎链的对照');
  }

  if (!/菜单|食堂/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如食堂菜单提醒）');
  }
  if (caseBlock && /title:\s*'[^']*菜单/.test(text)) {
    errors.push('结构版不得把食堂菜单旁支升格为一条理由');
  }

  if (/三楼会议室|工牌自助|野餐|年会抽奖|捐步|消防演练/.test(text)) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const inductionReasons = reasonTitles.filter((t) => /归纳·|收听|制作|意见/.test(t));
  if (inductionReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条归纳式并列理由（收听、制作、意见/试点等）');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  if (
    reasonTitles.some((t) =>
      /棚外人声与上午约满是同一类|同一类制作与档期问题/.test(t),
    )
  ) {
    errors.push(
      '归纳理由二标题不得把棚档期与课表联动硬说成「同一类档期问题」；应改为诚实覆盖两点的类别（如改档的制作与技术条件）',
    );
  }

  if (
    structuredConclusion
    && /可先.*试播|并排试播/.test(structuredConclusion)
    && !/核对|排上棚|可行后再/.test(structuredConclusion)
  ) {
    errors.push(
      '结构版结论应先核对限定试播能否排上棚、联动是否可行，不宜把试播期限写成可立即开工的承诺',
    );
  }
  if (
    structuredConclusion
    && /两周/.test(structuredConclusion)
    && !/原创教学|提议期限|实际开始后|自试播/.test(structuredConclusion)
  ) {
    errors.push('顶端「两周」等试播期限应标明为原创教学建议（且宜说明自试播实际开始后计）');
  }

  const factsUncertaintyPool = [
    ...requiredFactSnippets,
    ...(caseBlock.match(/facts:\s*\[[\s\S]*?\]/g) ?? []).join('\n'),
  ].join('\n');
  if (
    compareNotesBlob.includes('不一定')
    && !factsUncertaintyPool.includes('不一定')
    && !caseBlock.includes('不一定')
  ) {
    errors.push(
      'compareNotes 不确定性列举不得含事实未出现的「不一定」措辞',
    );
  }

  if (compareNotesBlob && /改写成.*演绎|演绎链.*可以是|若改写成.*演绎/.test(compareNotesBlob)) {
    const deductionFactsCited =
      /联动.*还没试|联动未试|联动好像/.test(compareNotesBlob)
      && /样本|十几条|不代表全体/.test(compareNotesBlob)
      && /约满|预约/.test(compareNotesBlob)
      && /收听率.*不确定|收听.*不确定/.test(compareNotesBlob)
      && /核对.*试播|不宜.*全线/.test(compareNotesBlob);
    if (!deductionFactsCited) {
      errors.push(
        'compareNotes 演绎对照应串入收听率不确定、联动未试、样本不足、棚约满等已有事实，再引出核对试播或不宜全线改档',
      );
    }
    if (/收听场景肯定|肯定不对/.test(compareNotesBlob)) {
      errors.push('compareNotes 演绎示范勿把收听场景不确定升格为「肯定受影响」');
    }
  }

  errors.push(...validateLesson10Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /野餐|群聊换|出租房检修|年会抽奖|捐步|消防演练|三楼会议室|工牌自助|晨间短讯|六点半/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/归纳|演绎|并列/.test(optionB)) {
      errors.push('MicroExercise B 应辨认归纳并列或点出演绎对照');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/理由一|理由二|因此/.test(optionA)) {
      errors.push('MicroExercise A 宜体现假并列的演绎链');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/归纳|演绎|并列/.test(explanation)) {
      errors.push('MicroExercise 解析应点明归纳与演绎差别');
    }
    if (optionB && /更吃紧|雨天坡道更/.test(optionB)) {
      errors.push(
        'MicroExercise B 演绎示范不得把冬季打滑记录直接升格为「雨天坡道更吃紧」',
      );
    }
    if (
      optionB
      && /去年有打滑|冬天.*打滑/.test(optionB)
      && /雨天坡道|雨季同样/.test(optionB)
      && !/并不自动等于|不等于已证明|不能由去年/.test(optionB)
    ) {
      errors.push(
        'MicroExercise B 应写明冬天打滑记录并不自动等于已证明雨季同样打滑',
      );
    }
    if (
      explanation.includes('没有新增题干外事实')
      && (optionB.includes('更吃紧') || /雨天坡道/.test(optionB))
    ) {
      errors.push('MicroExercise 解析不宜在 B 仍含升格措辞时声称「没有新增题干外事实」');
    }
    if (explanation && !/A.*过强|结论.*过强|写得过强/.test(explanation)) {
      errors.push('MicroExercise 解析应点明 A 把演绎链假装成并列且结论过强');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第10课不应编造具体引语页码');
  }

  if (!/第\s*[5-9]\s*课|不适用|不代替/.test(text)) {
    errors.push('适用边界应提及本课不代替前几课已学步骤');
  }

  if (/第\s*64\s*页|第\s*66\s*页|第\s*67\s*页|第\s*68\s*页/.test(text)) {
    errors.push('勿把带页码的二手笔记当作已核实书中引语');
  }

  return errors;
}

/**
 * Lesson 10 diagram: middle = parallel induction reasons; facts align; caption notes deduction contrast.
 */
export function validateLesson10Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-10-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-10-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-10-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/归纳|演绎/.test(diagram.caption ?? '')) {
    errors.push('图注应点明辨认归纳与演绎');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (!/不宜|试播|试点/.test(topText) || !/七点半|开播/.test(topText)) {
    errors.push('图顶层应是谨慎判断（含不宜立刻全线改档与试播），不宜只有强硬断言');
  }
  if (
    /(必须全线|立即改档)/.test(topText)
    && !/不宜|不要|还不能/.test(topText)
  ) {
    errors.push('图顶层不宜在无兜底表述下过强要求全线改档');
  }
  if (
    /可先.*试播|并排试播/.test(topText)
    && !/核对|排上棚|可行后再/.test(topText)
  ) {
    errors.push('图顶层应先写核对试播能否排棚、联动是否可行，再写试播期限');
  }
  if (/两周/.test(topText) && !/原创教学|提议期限|实际开始后|自试播/.test(topText)) {
    errors.push('图顶层「两周」应标明为原创教学建议期限');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/归纳/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出归纳式并列理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条例经整理的并列归纳理由');
  }
  if (reasonItems.some((i) => /^理由\s*[一二三123]/.test(i.text ?? ''))) {
    errors.push('图的中层不宜用「理由一、二、三」式条目');
  }
  if (reasonItems.some((i) => insightTextOverStrong(i.text ?? ''))) {
    errors.push('图中理由概括不得过强（如必须改档）');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length < 6) {
    errors.push('图底层应含广播站案例六条事实');
  }
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
  }

  for (const snippet of [
    '三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。',
    '本学期学校把早自习铃改到七点十分；六点半时宿舍走廊可能还比较安静，但还不确定新作息下六点半收听率会不会掉。',
    '设备组说调钟软件可能能一键改时，但与课表播报模块的联动好像还没试过。',
    '播音员反映七点半前录音棚外人声夹杂可能更少，但录音棚上午档预约表常常约满。',
    '有老师觉得六点半利于简短校务提醒，也有同学表示希望多睡二十分钟再听。',
    '上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。',
  ]) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (!r1Facts.some((f) => /六点半|洗漱/.test(f.text)) || !r1Facts.some((f) => /早自习|收听率/.test(f.text))) {
    errors.push('收听作息组应含惯例与新作息类事实');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (!r2Facts.some((f) => /人声|预约/.test(f.text)) || !r2Facts.some((f) => /联动|调钟/.test(f.text))) {
    errors.push('制作档期组应含棚内条件与联动类事实');
  }
  const r2Item = reasonItems.find((i) => i.id === 'r2');
  if (
    r2Item
    && /棚外人声与上午预约满是一类|同一类制作与档期/.test(r2Item.text ?? '')
  ) {
    errors.push('图 r2 不宜把棚约满与课表联动硬说成同一类档期问题');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (!r3Facts.some((f) => /校务|多睡/.test(f.text)) || !r3Facts.some((f) => /十几条|试播/.test(f.text))) {
    errors.push('意见试点组应含偏好与样本类事实');
  }

  if (lessonText && !lessonText.includes('三年来晨间短讯固定在六点半')) {
    errors.push('广播惯例宜在正文中交代六点半开播习惯');
  }

  return errors;
}

/**
 * Lesson 11 semantics: define the problem / document objective before writing; complex arose vs resolve.
 */
export function validateLesson11Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第11课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/归纳/.test(text) || !/演绎/.test(text) || !/伪装|并列理由/.test(text)) {
    errors.push('上节回顾应概括第 10 课归纳与演绎辨认要点');
  }

  if (!/How to Define a Problem/i.test(text)) {
    errors.push('应引用课程页 How to Define a Problem');
  }

  if (
    !/how a problem arose|问题如何出现|怎样出现/.test(text)
    || !/how to resolve|如何解决|怎样解决/.test(text)
  ) {
    errors.push('应转述课程页复杂情境下「问题如何出现」与「如何解决」并存的表述');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍 organise your thinking before you start writing');
  }

  if (!/Define complex problems/i.test(text)) {
    errors.push('应转述 Pearson Define complex problems and set the objective');
  }

  if (!/教学设计/.test(text)) {
    errors.push('展开界定问题操作说明时应标明为教学设计');
  }

  if (!/第\s*4\s*课/.test(text) || !/第\s*8\s*课/.test(text)) {
    errors.push('应说明与第 4 课读者问题、第 8 课 SCQ 的区分，本课不重复那两步');
  }

  if (/本课已讲完.*SCQ 步骤|今天教完.*带到问题前|逐步展开.*Situation/i.test(text)) {
    errors.push('不要把第 8 课 SCQ 步骤写成本课展开讲授');
  }

  if (/本课已(经)?讲完.*读者心里的问题|今天再教.*How to Build a Pyramid/.test(text)) {
    errors.push('不要把第 4 课「弄清读者问题」写成本课重讲');
  }

  if (!/第\s*12\s*课/.test(text)) {
    errors.push('应前瞻第 12 课回头检查但不展开');
  }

  if (/本课已讲完.*回头检查|今天教完.*Questioning the problem-solving/i.test(text)) {
    errors.push('不要把第 12 课回头检查写成本课已教完');
  }

  if (!/本文要回答|界定.*问题|把问题想清楚/.test(text)) {
    errors.push('应强调动笔前界定「本文要回答的问题」');
  }

  if (!/方案|换.*柜|上新/.test(text) && !/误当成.*问题|不是解决方案/.test(text)) {
    errors.push('应点明「问题」不是现成方案（如换系统、换柜）');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  const requiredFactSnippets = [
    '社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。',
    '今年春天新来了几十户租客，登记字迹与缩写习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。',
    '街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。',
    '厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。',
    '有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。',
    '有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。',
  ];
  for (const snippet of requiredFactSnippets) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留工具屋案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (
    structuredConclusion
    && /(全线换|下月起必须|立即换柜)/.test(structuredConclusion)
    && !/不宜|不要|还不能|先.*盘点|复盘/.test(structuredConclusion)
  ) {
    errors.push('结构版结论不得把不确定性升格为必须全线换柜');
  }

  if (!structuredConclusion.includes('本文要回答')) {
    errors.push('结构版结论应先写清本文要回答的问题');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|相同事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实');
  }

  if (!/界定|本文要回答|问题类型|搅/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版未界定问题或搅合成因与方案');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须换|全线换/.test(verbose)) {
    errors.push('啰嗦版宜把方案误当成问题或过早宣布换柜');
  }

  if (!/绿植/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如绿植提醒）');
  }
  if (caseBlock && /title:\s*'[^']*绿植/.test(text)) {
    errors.push('结构版不得把绿植旁支升格为一条理由');
  }

  if (/三楼会议室|工牌自助|野餐|年会抽奖|捐步|晨间短讯|六点半|校园广播/.test(text)) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const defineReasons = reasonTitles.filter((t) => /成因|换柜|人力|样本|问题类型/.test(t));
  if (defineReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条并列理由（成因、换柜条件、人力/样本等）');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  if (structuredConclusion && /双人复盘/.test(structuredConclusion)) {
    errors.push('结构版结论不得编造事实中未出现的人手或流程（如「双人复盘」）');
  }

  if (
    structuredConclusion
    && /两周/.test(structuredConclusion)
    && !/原创教学/.test(structuredConclusion)
  ) {
    errors.push('顶端「两周」观察窗口应标明为原创教学建议');
  }

  if (
    structuredConclusion
    && /两周/.test(structuredConclusion)
    && !/限量盘点|志愿者能做的范围|现有志愿者/.test(structuredConclusion)
  ) {
    errors.push('总建议应先写限量盘点且落在现有志愿者能力内，勿暗示新人培训几周后才会开工');
  }

  if (
    structuredConclusion
    && /盘点/.test(structuredConclusion)
    && !/不取决于新人培训|培训.*还要几周/.test(structuredConclusion + text)
  ) {
    errors.push('盘点安排应点明不取决于新人培训已结束（事实仍写培训还要几周）');
  }

  if (
    structuredConclusion
    && /两周/.test(structuredConclusion)
    && /两周内(完成|结束).{0,8}培训|培训.{0,12}两周内/.test(structuredConclusion)
  ) {
    errors.push('「两周」不得与新人培训几周相冲突，勿让读者以为两周内培训已完成');
  }

  const causeReasonTitle = reasonTitles.find((t) => /成因|问题类型/.test(t)) ?? '';
  if (causeReasonTitle && /并存/.test(causeReasonTitle) && !/可能并存|尚未分清|可能.*并存/.test(causeReasonTitle)) {
    errors.push('成因理由标题勿把「可能」升格为「并存」；宜用「可能并存」或「尚未分清」');
  }

  if (verbose && !verbose.includes(requiredFactSnippets[0])) {
    errors.push('啰嗦版与结构版宜使用同一字面事实句（含三年来纸质登记簿借还那句）');
  }

  if (
    compareNotesBlob
    && /搅成.*流水账|答非所问/.test(compareNotesBlob)
    && !/分层|支撑层|可分层|混成一段/.test(compareNotesBlob)
  ) {
    errors.push('compareNotes 宜说明「如何出现」与「如何解决」可分层写，勿声称混讲必然答非所问');
  }

  errors.push(...validateLesson11Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /野餐|群聊换|出租房检修|年会抽奖|捐步|消防演练|三楼会议室|工牌自助|晨间短讯|六点半|工具屋|扫码柜/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本文要回答|界定/.test(optionB)) {
      errors.push('MicroExercise B 应先界定本文要回答的问题');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须|因此|理由一/.test(optionA)) {
      errors.push('MicroExercise A 宜体现把方案误当成问题或过早行动');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/界定|误当成|问题/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否先界定问题');
    }
    if (explanation && !/过强|A/.test(explanation)) {
      errors.push('MicroExercise 解析应点明 A 把方案写成问题且结论过强');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第11课不应编造具体引语页码');
  }

  if (!/第\s*[5-9]\s*课|第\s*10\s*课|不适用|不代替|不抢讲|不重复/.test(text)) {
    errors.push('适用边界应提及本课不代替前几课已学步骤');
  }

  if (/R1\/R2|Starting Point|Disturbing Event/.test(text) && !/未在官网|不当作|二手/.test(text)) {
    errors.push('未经官方核实的 R1/R2 等框架宜仅在适用边界说明不采用');
  }

  return errors;
}

/**
 * Lesson 11 diagram: top states document question; middle parallel reasons after defining problem.
 */
export function validateLesson11Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-11-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-11-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-11-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/界定|本文要回答|问题想清楚/.test(diagram.caption ?? '')) {
    errors.push('图注应点明动笔前界定问题');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (!/本文要回答/.test(topText)) {
    errors.push('图顶层应写明本文要回答的问题');
  }
  if (
    /(必须全线|下月起必须)/.test(topText)
    && !/不宜|不要|还不能/.test(topText)
  ) {
    errors.push('图顶层不宜在无兜底表述下过强要求全线换柜');
  }
  if (/双人复盘/.test(topText)) {
    errors.push('图顶层不得编造事实中未出现的人手或流程（如「双人复盘」）');
  }

  if (/两周/.test(topText) && !/原创教学/.test(topText)) {
    errors.push('图顶层「两周」应标明为原创教学建议观察窗口');
  }

  if (
    /两周/.test(topText)
    && !/限量盘点|志愿者能做的范围|现有志愿者/.test(topText)
  ) {
    errors.push('图顶层总建议应先写限量盘点且落在现有志愿者能力内');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/界定|问题/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出界定问题后的理由结构');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  const r1Item = reasonItems.find((i) => i.id === 'r1');
  const r1Text = r1Item?.text ?? '';
  if (r1Text && /并存/.test(r1Text) && !/可能并存|尚未分清|可能.*并存/.test(r1Text)) {
    errors.push('图 r1 勿把「可能」升格为确定「并存」');
  }
  if (r1Text && /答非所问/.test(r1Text) && !/分层|支撑层|混成一段|才易/.test(r1Text)) {
    errors.push('图 r1 宜说明可分层写，勿写成混讲两者必然答非所问');
  }
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }
  if (reasonItems.some((i) => /^理由\s*[一二三123]/.test(i.text ?? ''))) {
    errors.push('图的中层不宜用「理由一、二、三」式条目');
  }
  if (reasonItems.some((i) => insightTextOverStrong(i.text ?? ''))) {
    errors.push('图中理由概括不得过强（如必须换柜）');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length < 6) {
    errors.push('图底层应含工具屋案例六条事实');
  }
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
  }

  for (const snippet of [
    '社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。',
    '今年春天新来了几十户租客，登记字迹与缩写习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。',
    '街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。',
    '厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。',
    '有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。',
    '有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。',
  ]) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (!r1Facts.some((f) => /登记簿|纸质/.test(f.text)) || !r1Facts.some((f) => /租客|字迹/.test(f.text))) {
    errors.push('成因组应含惯例登记与租客习惯类事实');
  }
  if (!r1Facts.some((f) => /梯子|编号/.test(f.text))) {
    errors.push('成因组应含抽检编号不符类事实');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (!r2Facts.some((f) => /联动|门禁/.test(f.text))) {
    errors.push('换柜条件组应含门禁联动类事实');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (!r3Facts.some((f) => /志愿者|盘点/.test(f.text)) || !r3Facts.some((f) => /十来条|社媒/.test(f.text))) {
    errors.push('人力样本组应含盘点培训与社媒样本类事实');
  }

  if (lessonText && !lessonText.includes('社区共享工具屋三年来靠纸质登记簿借还')) {
    errors.push('工具屋惯例宜在正文中交代纸质登记');
  }

  return errors;
}

const LESSON12_FACT_SNIPPETS = [
  '过去一年周五多为现场自取，大约八成同事会来，但各周人数好像有起伏，还没有按周统计。',
  '上个月做了一次「提前点单再送到工位」试做：有人说少排队更方便，也有人说等餐比现场取更久，还不确定哪一种感受更常见。',
  '那次试做收回了三十多份反馈，部门一共大约一百二十人，样本还不代表全体。',
  '现有供应商说工作日下午产能好像只能再多做四十份左右，还不确定周五高峰能不能全覆盖。',
  '工位配送要占用两名行政同事大约一个半小时；这两人周五下午本来还要对接访客，是否能调班还没核对。',
  '有同事希望保留现场聊天，也有人说点单可以少浪费；上周茶歇剩余份数好像在八到十五份之间波动，还没有连续四周的记录。',
];

/**
 * Lesson 12 semantics: question the summary statement — vertical support for top conclusion.
 */
export function validateLesson12Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第12课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/本文要回答|把问题想清楚|界定/.test(text)) {
    errors.push('上节回顾应概括第 11 课动笔前界定「本文要回答的问题」要点');
  }

  if (!/不超过事实强度|见解/.test(text)) {
    errors.push('应衔接第 6 课见解不超过事实强度，并用于顶端结论与下层理由的纵向关系');
  }

  if (!/第\s*7\s*课/.test(text) || !/横向|并列理由.*个数|分组/.test(text)) {
    errors.push('应说明第 7 课已做横向并列理由检查，本课不重讲个数与分组');
  }

  if (/本课重点是检查并列理由的个数|今天再教.*How to Look Critically at the Groupings/i.test(text)) {
    errors.push('不要把第 7 课个数/分组检查写成本课核心（本课聚焦纵向撑住顶端结论）');
  }

  if (!/归纳/.test(text) || !/演绎/.test(text)) {
    errors.push('宜简要区分本课不重讲第 10 课归纳与演绎定义');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页金字塔想法 relate vertically and horizontally，并点明本课聚焦纵向');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Review your ideas and understand/i.test(text)) {
    errors.push('应转述 Pearson Review your ideas and understand which ones are most important');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement 并落实为检查顶端概括');
  }

  if (!/教学设计/.test(text)) {
    errors.push('展开回头检查操作说明时应标明为教学设计');
  }

  if (!/第\s*13\s*课/.test(text) || !/检查一组理由的排列顺序/.test(text)) {
    errors.push('适用边界或前瞻应预告第 13 课检查一组理由的排列顺序');
  }

  if (!/纵向|撑住|顶端结论/.test(text)) {
    errors.push('应强调回头检查纵向关系：顶端结论是否被下层理由撑住');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  for (const snippet of LESSON12_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留下午茶案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (
    structuredConclusion
    && /(下周五起全面|必须全面|肯定全面)/.test(structuredConclusion)
    && !/不宜|不要|还不能|先.*核对/.test(structuredConclusion)
  ) {
    errors.push('结构版结论不得把不确定性升格为必须或下周五起全面改点单配送');
  }

  if (structuredConclusion && !/不宜|还不能|先.*核对/.test(structuredConclusion)) {
    errors.push('结构版结论应减弱过强判断并回到核对步骤');
  }

  if (
    structuredConclusion
    && /两周|观察窗口|限定范围|试点/.test(structuredConclusion)
    && !/原创教学/.test(structuredConclusion)
  ) {
    errors.push('限定范围或观察窗口应标明为原创教学建议');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/全面|大家都说|完全跟得上|不会再浪费/.test(verbose)) {
    errors.push('啰嗦版宜体现只有金字塔外形却纵向撑不住（如全面改、大家都说方便）');
  }

  if (verbose && !verbose.includes(LESSON12_FACT_SNIPPETS[0])) {
    errors.push('啰嗦版与结构版宜使用同一字面事实句（含过去一年周五现场自取那句）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|相同事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实');
  }

  if (!/纵向|撑住|外形/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版只有外形、纵向并不撑住，结构版减弱结论');
  }

  if (!/垃圾桶/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如垃圾桶分类提醒）');
  }
  if (caseBlock && /title:\s*'[^']*垃圾桶/.test(text)) {
    errors.push('结构版不得把垃圾桶旁支升格为一条理由');
  }

  if (/社区共享工具屋|扫码柜|晨间短讯|六点半|校园广播|任务看板|卫生院|小程序号源/.test(text)) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const checkReasons = reasonTitles.filter((t) => /试做|反馈|样本|浪费|剩余|产能|配送|人手/.test(t));
  if (checkReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条并列理由（试做反馈、浪费记录、产能与人手等）');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  for (const t of reasonTitles) {
    if (/都已确认|完全跟得上|不会再浪费|大家都说/.test(t) && !/撑不住|还不|不宜/.test(t)) {
      errors.push('结构版理由标题勿把「还不确定」升格为已确认或必胜判断');
    }
  }

  errors.push(...validateLesson12Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /野餐|群聊换|出租房检修|年会抽奖|捐步|消防演练|三楼会议室|工牌自助|晨间短讯|六点半|工具屋|扫码柜|下午茶|点单配送|现场自取/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/不宜|先核对|回头|撑住|还不能/.test(optionB)) {
      errors.push('MicroExercise B 宜体现回头检查后减弱结论');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须|全面|理由一|肯定/.test(optionA)) {
      errors.push('MicroExercise A 宜体现外形像金字塔但结论过强');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/撑住|纵向|升格|过强/.test(explanation)) {
      errors.push('MicroExercise 解析应点明纵向撑住与升格问题');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第12课不应编造具体引语页码');
  }

  if (!/第\s*[6-9]\s*课|第\s*10\s*课|不适用|不代替|不抢讲|不重讲/.test(text)) {
    errors.push('适用边界应提及本课不代替前几课已学步骤');
  }

  return errors;
}

/**
 * Lesson 12 diagram: top summary questioned; middle reasons vertically support top.
 */
export function validateLesson12Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-12-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-12-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-12-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/回头检查|纵向|撑住/.test(diagram.caption ?? '')) {
    errors.push('图注应点明回头检查纵向关系、结论是否被理由撑住');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (
    /(下周五起全面|必须全面改成)/.test(topText)
    && !/不宜|不要|还不能/.test(topText)
  ) {
    errors.push('图顶层不宜在无兜底表述下过强要求全面改点单配送');
  }
  if (topText && !/不宜|先核对|还不能/.test(topText)) {
    errors.push('图顶层应减弱结论并含核对步骤');
  }
  if (/两周|限定范围|观察窗口/.test(topText) && !/原创教学/.test(topText)) {
    errors.push('图顶层期限或试点窗口应标明原创教学建议');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/理由|纵向|撑住/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出纵向支撑顶端结论的理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }
  if (reasonItems.some((i) => /^理由\s*[一二三123]/.test(i.text ?? ''))) {
    errors.push('图的中层不宜用「理由一、二、三」式条目');
  }
  if (reasonItems.some((i) => /大家都说方便已确认|完全跟得上|不会再浪费/.test(i.text ?? '') && !/撑不住/.test(i.text ?? ''))) {
    errors.push('图中理由概括不得把不确定性升格为已确认');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length < 6) {
    errors.push('图底层应含下午茶案例六条事实');
  }
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
  }

  for (const snippet of LESSON12_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (
    !r1Facts.some((f) => /试做|点单|方便/.test(f.text))
    || !r1Facts.some((f) => /三十多份|一百二十人|样本/.test(f.text))
  ) {
    errors.push('试做反馈组应含试做感受与样本类事实');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (!r2Facts.some((f) => /剩余|浪费|八到十五/.test(f.text))) {
    errors.push('浪费记录组应含剩余份数波动类事实');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (
    !r3Facts.some((f) => /产能|四十份/.test(f.text))
    || !r3Facts.some((f) => /行政|访客|调班/.test(f.text))
  ) {
    errors.push('产能人手组应含供应商产能与配送人手类事实');
  }

  if (lessonText && !lessonText.includes('过去一年周五多为现场自取')) {
    errors.push('下午茶惯例宜在正文中交代现场自取背景');
  }

  return errors;
}

const LESSON13_FACT_SNIPPETS = [
  '过去两年东区环形慢跑道整条洒水多在周二四六点前完成，慢跑者投诉路面打滑好像每月一两次，还不确定是否与洒水直接相关。',
  '分段洒水试点两周：有人说入口不再同时湿路，也有人抱怨要等第二段才能跑完整圈，还不确定哪种声音更多。',
  '试点只覆盖十个清晨，全园区常跑时段登记约六十人，样本好像还不够代表全体。',
  '洒水车司机班表好像只能多绕一圈，还不确定周三是否能加一班。',
  '东区三个入口旁消防栓检修还没对接物业，白天是否禁水还没核对。',
  '有人希望保留整段保湿，也有人说分段可能减少投诉；上周投诉条数好像在一到四条之间波动，还没有连续八周的记录。',
];

/**
 * Lesson 13 semantics: questioning the order of a grouping — horizontal order of parallel reasons.
 */
export function validateLesson13Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第13课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/撑住|回头检查/.test(text)) {
    errors.push('上节回顾应概括第 12 课回头检查结论有没有被理由撑住');
  }

  if (!/第\s*7\s*课/.test(text) || !/个数|分组/.test(text)) {
    errors.push('应说明第 7 课已做并列理由个数与分组检查，本课不把「有三个理由」当核心');
  }

  if (/本课重点是检查并列理由的个数|How to Look Critically at the Groupings/i.test(text)) {
    errors.push('不要把第 7 课个数/分组检查写成本课核心（本课聚焦并列理由的排列顺序）');
  }

  if (!/归纳/.test(text) || !/演绎/.test(text)) {
    errors.push('宜简要区分本课不重讲第 10 课归纳与演绎定义');
  }

  if (/官方四种|书中写明只有[三四]种/.test(text)) {
    errors.push('勿声称书中只有固定几种官方顺序类型');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally，并点明本课聚焦横向排列顺序');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push(
      '应转述 Pearson When ideas are not arranged in a clear and logical order, it may confuse the readers',
    );
  }

  if (!/Organise your reasoning into a clear and logical structure/i.test(text)) {
    errors.push('应转述 Pearson Organise your reasoning into a clear and logical structure');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Questioning the order of a grouping/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the order of a grouping');
  }

  if (!/教学设计/.test(text)) {
    errors.push('排列原则示例应标明为教学设计');
  }

  if (!/核对先后|时间先后|重要性/.test(text)) {
    errors.push('宜给出教学设计里的排列原则示例（如核对先后、时间先后或重要性）');
  }

  if (!/第\s*14\s*课|阶段复习/.test(text)) {
    errors.push('适用边界或前瞻应预告第 14 课阶段复习');
  }

  if (!/排列顺序|顺序原则|排队/.test(text)) {
    errors.push('应强调检查并列理由的排列顺序是否有清楚原则');
  }

  if (text.includes('完全等量')) {
    errors.push('compareNotes 不应使用「完全等量」类表述');
  }

  for (const snippet of LESSON13_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare 应保留慢跑道洒水案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/理由\s*[一二三123]/.test(verbose)) {
    errors.push('啰嗦版宜用无原则的「理由一、二、三」式占位或乱序');
  }

  if (verbose && !verbose.includes(LESSON13_FACT_SNIPPETS[4])) {
    errors.push('啰嗦版与结构版宜使用同一字面事实句（含消防栓检修那句）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|相同事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实');
  }

  if (!/顺序|排列|核对先后|原则/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版乱序、结构版按顺序原则排列');
  }

  if (!/垃圾袋|垃圾/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如垃圾袋分类提醒）');
  }
  if (caseBlock && /title:\s*'[^']*垃圾/.test(text)) {
    errors.push('结构版不得把垃圾旁支升格为一条理由');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  const checkReasons = reasonTitles.filter((t) => /合规|试点|投诉|运维|班表|禁水/.test(t));
  if (checkReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条并列理由（合规、试点与投诉、运维班表等）');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  if (!/第\s*12\s*课.*纵向|纵向.*第\s*12\s*课|不代替.*12/.test(text)) {
    errors.push('适用边界应说明本课不代替第 12 课纵向撑住检查');
  }

  errors.push(...validateLesson13Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /野餐|群聊|出租房|年会抽奖|捐步|消防演练|三楼会议室|工牌|晨间短讯|六点半|工具屋|扫码柜|下午茶|点单配送|现场自取|员工书屋|慢跑|洒水|慢跑道/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/核对|顺序|先后|不宜|试开|围挡/.test(optionB)) {
      errors.push('MicroExercise B 宜体现按清楚原则重排并列理由');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/理由\s*[一二三123]|理由三|理由一/.test(optionA)) {
      errors.push('MicroExercise A 宜体现理由能并列但排列无原则（如编号乱跳）');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/顺序|排列|原则|先后|乱跳/.test(explanation)) {
      errors.push('MicroExercise 解析应点明顺序原则，而不是重讲纵向撑住');
    }
    if (explanation && /纵向撑住|升格结论/.test(explanation)) {
      errors.push('MicroExercise 解析不宜把本课重心写成纵向撑住');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('第13课不应编造具体引语页码');
  }

  if (!/第\s*7\s*课|第\s*10\s*课|第\s*11\s*课|不代替|不重讲/.test(text)) {
    errors.push('适用边界应提及本课不代替前几课已学步骤');
  }

  if (/社区共享工具屋|周五下午茶|书屋扫码|任务看板|卫生院|小程序号源|工牌自助/.test(text)) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  return errors;
}

/**
 * Lesson 13 diagram: parallel reasons ordered by a clear principle (核对先后).
 */
export function validateLesson13Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-13-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-13-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-13-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/排列|顺序|核对/.test(diagram.caption ?? '')) {
    errors.push('图注应点明并列理由排列顺序');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText && !/不宜|先核对|还不能/.test(topText)) {
    errors.push('图顶层应保持与课文一致的谨慎判断');
  }
  if (/三周|限定范围|观察窗口/.test(topText) && !/原创教学/.test(topText)) {
    errors.push('图顶层期限或试点窗口应标明原创教学建议');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/并列|核对先后|顺序/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出并列理由的排列原则');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }
  if (reasonItems.some((i) => /^理由\s*[一二三123]/.test(i.text ?? ''))) {
    errors.push('图的中层不宜用「理由一、二、三」式条目');
  }

  const r1 = reasonItems.find((i) => i.id === 'r1');
  const r2 = reasonItems.find((i) => i.id === 'r2');
  const r3 = reasonItems.find((i) => i.id === 'r3');
  if (r1 && !/合规|禁水|消防栓/.test(r1.text ?? '')) {
    errors.push('核对先后原则下 r1 宜为合规禁水类理由');
  }
  if (r2 && !/试点|投诉|样本/.test(r2.text ?? '')) {
    errors.push('核对先后原则下 r2 宜为试点与投诉记录类理由');
  }
  if (r3 && !/班表|运维|司机/.test(r3.text ?? '')) {
    errors.push('核对先后原则下 r3 宜为运维班表类理由');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length < 6) {
    errors.push('图底层应含慢跑道洒水案例六条事实');
  }
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
  }

  for (const snippet of LESSON13_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (!r1Facts.some((f) => /消防栓|禁水/.test(f.text))) {
    errors.push('合规组应含消防栓检修与禁水类事实');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (
    !r2Facts.some((f) => /试点|分段洒水/.test(f.text))
    || !r2Facts.some((f) => /六十人|样本/.test(f.text))
    || !r2Facts.some((f) => /投诉|一到四条/.test(f.text))
  ) {
    errors.push('试点投诉组应含试点感受、样本与投诉波动类事实');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (!r3Facts.some((f) => /司机|班表|周三/.test(f.text))) {
    errors.push('运维组应含司机班表类事实');
  }

  if (lessonText && !lessonText.includes('东区三个入口旁消防栓检修')) {
    errors.push('洒水案例宜在正文中交代消防栓检修背景');
  }

  return errors;
}

const LESSON14_FACT_SNIPPETS = [
  '过去一年周六上午多是九点到十二点连班；大约十点到十一点读者好像更多，但只有八个周末的手写点人数，还不确定能不能代表所有周六。',
  '上个月试了对班两个周六：有人说交接更清楚，也有人说换班时读者要多等一会儿，还不确定哪种感受更常见。',
  '试做只覆盖两个周六，约十四个值班位，月均周末班次大约四十个，样本好像还不够代表全体。',
  '服务台旁消防通道有时会堆捐赠纸箱；周末消防巡查时段还没对接物业，还不确定换班会不会挡住通道。',
  '有人只能值九十分钟，也有人更想连值三小时；上个月群里有两条消息说若拆班可能退出，条数好像太少，还不代表全体意愿。',
  '签到平板也许能拆成两个时段，但班表模板还没试过，还不确定同一上午能不能拆开登记。',
];

const LESSON14_CONCLUSION =
  '总判断：不宜现在就宣布下周六起全面改成两段对班；应先核对周末消防巡查与通道堆物，再看清试做样本与点人数记录，然后才核对准班意愿与签到方式；其后可再考虑一次限定范围、为期四周的对班试做。「四周」为限定试做实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON14_MICRO_B =
  '不宜现在就宣布工作日上午全线加开；应先核对屋顶年检与疏散通道是否冲突，再对照试开样本与留言记录（样本好像还不够，还不确定留言能否代表全体），最后看一名讲解员上午能否同时带两组，以及大家对集中参观和分段加开的不同想法；其后可再考虑一次为期三周的限定范围试开。「三周」为原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON14_REASON_TITLES = [
  '合规与通道：周末消防巡查还没对接物业，通道有时堆物，应最先核对，以免尚未核对就安排换班。',
  '试点与点人数：两次试做样本好像还不够、感受不一，历史点人数还不确定能否代表全体，还看不清能否支撑全面改班。',
  '人力与工具：准班意愿不一、退出消息好像太少，签到拆班还没试过，应排在看清试点之后。',
];

/**
 * Lesson 14 semantics: stage review — chain lesson 7, 12, 13 checks in teaching design order.
 */
export function validateLesson14Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第14课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!/排列顺序|清楚原则|迷路/.test(text)) {
    errors.push('上节回顾应概括第 13 课检查并列理由排列顺序');
  }

  if (!/第\s*7\s*课/.test(text) || !/个数|分组|见解/.test(text)) {
    errors.push('应回叙第 7 课：并列理由的个数、分组与见解是否相称');
  }

  if (!/There are three reasons/i.test(text) || !/not an appropriate insight/i.test(text)) {
    errors.push(
      '应引用课程页 How to Look Critically at the Groupings 中 "There are three reasons" is not an appropriate insight',
    );
  }

  if (!/第\s*12\s*课/.test(text) || !/撑住|纵向/.test(text)) {
    errors.push('应回叙第 12 课：顶端结论是否被下层理由撑住');
  }

  if (!/第\s*13\s*课/.test(text) || !/排列顺序|核对先后/.test(text)) {
    errors.push('应回叙第 13 课：并列理由排列顺序是否有清楚原则');
  }

  if (!/教学设计/.test(text)) {
    errors.push('推荐检查顺序应标明为教学设计，不是原书固定流程');
  }

  if (/原书目录.*(先|规定).*(第\s*7|7).*12.*13|作者规定.*检查顺序|书中规定.*先.*分组.*纵向.*顺序/i.test(text)) {
    errors.push('勿把「先第 7 课再第 12 课再第 13 课」写成原书目录或作者规定的官方检查顺序');
  }

  if (!/Questioning the order of a grouping/i.test(text) || !/Questioning the problem-solving process/i.test(text)) {
    errors.push('宜标明 Pearson 公开目录 Part 2 三项 questioning 顺序与本系列课序不同');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement（对应第 12 课纵向检查）');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push('应转述 Pearson When ideas are not arranged in a clear and logical order');
  }

  if (!/Organise your reasoning into a clear and logical structure/i.test(text)) {
    errors.push('应转述 Pearson Organise your reasoning into a clear and logical structure');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Review your ideas and understand/i.test(text)) {
    errors.push('应转述 Pearson Review your ideas and understand which ones are most important');
  }

  if (!/第\s*15\s*课|按检查步骤改一稿/.test(text)) {
    errors.push('应预告第 15 课「应用：按检查步骤改一稿」');
  }

  if (!/先.*第\s*7|先做.*分组|分组检查/.test(text) || !/第\s*12|纵向|撑住/.test(text) || !/第\s*13|顺序/.test(text)) {
    errors.push('正文应写明教学设计推荐顺序：先分组（第 7 课）、再纵向（第 12 课）、再顺序（第 13 课）');
  }

  for (const snippet of LESSON14_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留图书馆案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON14_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON14_CONCLUSION）');
  }

  if (
    structuredConclusion
    && /(下周六起必须|必须全面改成两段|肯定全面)/.test(structuredConclusion)
    && !/不宜|不要|还不能|先.*核对/.test(structuredConclusion)
  ) {
    errors.push('结构版结论过强：不宜宣布「下周六起全面」或「必须全面改班」');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面|下周六起全面|有三个理由/.test(verbose)) {
    errors.push('啰嗦版宜示范分组乱、纵向过强、顺序乱（如「有三个理由」或「下周六起必须全面改」）');
  }
  const channelFactSnippet =
    '服务台旁消防通道有时会堆捐赠纸箱；周末消防巡查时段还没对接物业，还不确定换班会不会挡住通道。';
  if (verbose && !verbose.includes(channelFactSnippet)) {
    errors.push('啰嗦版通道事实应与结构版、图解逐字相同（纸箱后用分号再接巡查对接）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (let i = 0; i < LESSON14_REASON_TITLES.length; i++) {
    if (!reasonTitles.includes(LESSON14_REASON_TITLES[i])) {
      errors.push(`结构版理由标题应与图解一致：「${LESSON14_REASON_TITLES[i].slice(0, 20)}…」`);
    }
  }

  if (reasonTitles.length >= 3) {
    const structured = reasonTitles.filter((t) => LESSON14_REASON_TITLES.includes(t));
    if (structured.length === 3) {
      const idx = (title) => reasonTitles.indexOf(title);
      if (
        idx(LESSON14_REASON_TITLES[0]) > idx(LESSON14_REASON_TITLES[1])
        || idx(LESSON14_REASON_TITLES[1]) > idx(LESSON14_REASON_TITLES[2])
      ) {
        errors.push('结构版理由应按核对先后：合规与通道 → 试点与点人数 → 人力与工具');
      }
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/分组|纵向|顺序|三项检查|串/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版在三项检查上的问题及结构版如何串联三项检查');
  }

  if (!/花茶|杯子/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如茶水间花茶提醒）');
  }

  errors.push(...validateLesson14Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /野餐|群聊|出租房|年会抽奖|捐步|消防演练|三楼会议室|工牌|晨间短讯|六点半|工具屋|扫码柜|下午茶|点单配送|现场自取|员工书屋|慢跑|洒水|慢跑道|岗亭|看板|早自习广播|图书馆周末服务台|两段对班/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/分组|纵向|顺序|先后|撑住/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先分组、再纵向、再顺序');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && optionB !== LESSON14_MICRO_B) {
      errors.push('MicroExercise B 应与教学设计规定的正确项全文逐字一致（见 LESSON14_MICRO_B）');
    }
    if (optionB && /报名拆分/.test(optionB)) {
      errors.push('MicroExercise B 不宜偷运题干未给出的「报名拆分」');
    }
    if (optionB && !/为期三周的限定范围试开/.test(optionB)) {
      errors.push('MicroExercise B 宜在行动句中写明「为期三周的限定范围试开」');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && /correct|全部正确/.test(optionA)) {
      errors.push('MicroExercise A 不宜写成正确答案');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (!/localeDate="2026-11-30"/.test(text) || !/^date:\s*2026-11-30$/m.test(text)) {
    errors.push('日期应为 2026-11-30（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l14 = roadmap.lessons?.find((l) => l.lesson === 14);
      const l15 = roadmap.lessons?.find((l) => l.lesson === 15);
      if (l14?.status === '尚未发布') {
        errors.push('路线图第 14 课发布后应去掉 status: 尚未发布');
      }
      if (!l15 || l15.title !== '应用：按检查步骤改一稿') {
        errors.push('路线图应包含第 15 课「应用：按检查步骤改一稿」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (/图书馆/.test(microBlock)) {
    errors.push('微练习不宜复用本课图书馆场景');
  }

  return errors;
}

/**
 * Lesson 14 diagram: chained checks result — library volunteer shift case.
 */
export function validateLesson14Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-14-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-14-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-14-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/三项检查|串起来/.test(diagram.caption ?? '')) {
    errors.push('图注应点明按教学设计串联三项检查');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON14_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/并列|核对先后|顺序/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出并列理由按核对先后排列');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON14_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含图书馆案例六条事实');
  }

  for (const snippet of LESSON14_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f4: 'r1',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

function structuredConclusionMismatch(lessonText, topText) {
  const caseBlock = lessonText.includes('<CaseCompare')
    ? lessonText.slice(lessonText.indexOf('<CaseCompare'), lessonText.indexOf('/>', lessonText.indexOf('<CaseCompare')) + 2)
    : '';
  const conclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  return conclusion && topText && conclusion !== topText;
}

const LESSON15_FACT_SNIPPETS = [
  '过去一年晚间多是先练满两小时；大约七点到八点练习者好像更多，但只有六个晚间的手写签到，还不确定能不能代表所有晚间。',
  '上个月试了节次预约两个晚间：有人说交接更清楚，也有人说换节时门口要多等一会儿，还不确定哪种感受更常见。',
  '试做只覆盖两个晚间，约十二个练习位，月均晚间班次大约三十五个，样本好像还不够代表全体。',
  '练习室旁疏散通道有时会堆闲置琴箱；晚间物业巡查时段还没对接，还不确定改预约会不会挡住通道。',
  '有人只能练四十五分钟，也有人更想连练两小时；上个月群里有两条消息说若拆节次可能退出，条数好像太少，还不代表全体意愿。',
  '预约平板也许能拆成多个节次，但班表模板还没试过，还不确定同一晚间能不能拆开登记。',
];

const LESSON15_CONCLUSION =
  '总判断：不宜现在就宣布下月起全面改成按节次预约；应先核对晚间物业巡查与疏散通道堆物，再看清试做样本与签到记录，然后才核对练琴意愿与预约平板能不能拆开登记；其后可再考虑一次限定范围、为期三周的节次预约试做。「三周」为限定试做实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON15_MICRO_B =
  '不宜现在就宣布把包裹自取窗改成分时段预约取件；应先核对后巷装卸车位年检时段还没对接物业、晚高峰会不会占消防通道，再对照试开样本与纠纷情况（样本好像还不够；上周纠纷条数好像在零到三条之间波动，还没有连续四周的记录），最后看一名兼职高峰时能否同时开窗取件，以及大家对随到随取和分时段的不同想法；其后可再考虑一次为期两周的限定范围试做。「两周」为原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON15_REASON_TITLES = [
  '合规与通道：晚间物业巡查还没对接，通道有时堆琴箱，应最先核对，以免尚未核对就改预约。',
  '试点与签到：两个晚间的试做样本好像还不够、感受不一，历史签到还不确定能不能代表所有晚间，还看不清能否支撑全面改预约。',
  '人力与工具：练琴意愿不一、退出消息好像太少，预约拆节次还没试过，应排在看清试点之后。',
];

const LESSON15_ONE_LINER =
  '拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。';

const LESSON14_ONE_LINER_RECAP =
  '搭好金字塔后，把三项检查按顺序串起来：先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚。';

const LESSON15_CHECK_7 =
  '并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。';

const LESSON15_CHECK_12 =
  '金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。';

const LESSON15_CHECK_13 =
  '并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。';

/**
 * Lesson 15 semantics: apply chained checks 7→12→13 to revise a flawed draft.
 */
export function validateLesson15Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第15课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON14_ONE_LINER_RECAP)) {
    errors.push('上节回顾应与第14课 one_liner 一致（串联三项检查）');
  }

  if (!/今天只练一件事|改出一稿|改一稿/.test(text)) {
    errors.push('应写明本节只练一件事：把检查步骤应用到草稿上改稿');
  }

  if (!text.includes(LESSON15_CHECK_7)) {
    errors.push('三项检查第7课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON15_CHECK_12)) {
    errors.push('三项检查第12课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON15_CHECK_13)) {
    errors.push('三项检查第13课表述应与已上线课文逐字一致');
  }

  if (!/第\s*7\s*课/.test(text) || !/第\s*12\s*课/.test(text) || !/第\s*13\s*课/.test(text)) {
    errors.push('正文应分别点出第7、12、13课检查');
  }

  if (!/There are three reasons/i.test(text) || !/not an appropriate insight/i.test(text)) {
    errors.push(
      '应引用课程页 How to Look Critically at the Groupings 中 "There are three reasons" is not an appropriate insight',
    );
  }

  if (!/教学设计/.test(text)) {
    errors.push('检查顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/Pearson.*Part\s*2|公开目录.*Part\s*2/i.test(text)) {
    errors.push('宜标明 Pearson 公开目录 Part 2 顺序与本系列教学设计不同');
  }

  if (!/Questioning the order of a grouping/i.test(text) || !/Questioning the problem-solving process/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Part 2 前两项 questioning');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push('应转述 Pearson When ideas are not arranged in a clear and logical order');
  }

  if (
    /原书目录规定应先|书中规定应先做第\s*7|作者规定.*检查顺序.*先.*7.*12.*13/i.test(text)
    && !/不是.*原书|不同于.*Part\s*2|不是作者官方/i.test(text)
  ) {
    errors.push('勿把「先第 7 课再第 12 课再第 13 课」写成原书或作者官方固定检查顺序');
  }

  if (!/先.*分组|第\s*7.*分组|分组检查/.test(text) || !/纵向|撑住|第\s*12/.test(text) || !/顺序|第\s*13|核对先后/.test(text)) {
    errors.push('正文应写明改稿时按教学设计：先分组、再纵向、再顺序');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/第\s*16\s*课|间隔复习：情景、问题与行动建议/.test(text)) {
    errors.push('应预告第16课「间隔复习：情景、问题与行动建议」');
  }

  if (!/改哪里|改稿/.test(text)) {
    errors.push('正文应让读者看见改稿过程（如改哪里、按检查步骤改写）');
  }

  for (const snippet of LESSON15_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留电子琴练习室案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON15_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON15_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面|下月起必须全面|有三个理由/.test(verbose)) {
    errors.push('啰嗦版宜示范分组乱、纵向过强、顺序乱（如「有三个理由」或「下月起必须全面改」）');
  }

  const channelFactSnippet = LESSON15_FACT_SNIPPETS[3];
  if (verbose && !verbose.includes(channelFactSnippet)) {
    errors.push('啰嗦版通道事实应与结构版、图解逐字相同');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON15_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }

  if (/试点与签到：两次试做/.test(text)) {
    errors.push('理由2标题不宜编造「两次试做」，应与事实原文「两个晚间」一致');
  }
  if (/历史签到还不确定能否代表全体，还看不清能否支撑全面改预约/.test(text)) {
    errors.push('理由2标题宜用「所有晚间」，不宜把签到代表性收窄为「全体」');
  }

  if (reasonTitles.length >= 3) {
    const structured = reasonTitles.filter((t) => LESSON15_REASON_TITLES.includes(t));
    if (structured.length === 3) {
      const idx = (title) => reasonTitles.indexOf(title);
      if (
        idx(LESSON15_REASON_TITLES[0]) > idx(LESSON15_REASON_TITLES[1])
        || idx(LESSON15_REASON_TITLES[1]) > idx(LESSON15_REASON_TITLES[2])
      ) {
        errors.push('结构版理由应按核对先后：合规与通道 → 试点与签到 → 人力与工具');
      }
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第\s*7|分组/.test(compareNotesBlob) || !/第\s*12|纵向|撑住/.test(compareNotesBlob) || !/第\s*13|顺序/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三项检查各改了什么（分组、纵向、顺序）');
  }

  if (!/除湿盒|储物柜/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如储物柜除湿盒提醒）');
  }

  errors.push(...validateLesson15Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /社区图书馆|周末服务台|两段对班|光伏电站|参观预约|慢跑道|洒水|下午茶|点单配送|员工书屋|扫码借阅|电子琴练习|节次预约|文化活动中心/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/分组|纵向|顺序|先后|撑住/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先分组、再纵向、再顺序');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && optionB !== LESSON15_MICRO_B) {
      errors.push('MicroExercise B 应与教学设计规定的正确项全文逐字一致（见 LESSON15_MICRO_B）');
    }
    if (optionB && /自取窗全线/.test(optionB)) {
      errors.push('MicroExercise B 不宜使用题干没有的「自取窗全线」措辞');
    }
    if (optionB && /纠纷条数能否代表全体|覆盖各时段开窗/.test(optionB)) {
      errors.push('MicroExercise B 不宜加入题干未给出的条件（如「纠纷条数能否代表全体」「覆盖各时段开窗」）');
    }
    if (explanation && /自取窗全线/.test(explanation)) {
      errors.push('MicroExercise 解析不宜使用「自取窗全线」，应与正确项 B 的减弱结论一致');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须全面|有三个理由/.test(optionA)) {
      errors.push('MicroExercise A 宜示范结论仍过强或分组仍乱');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON15_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第15课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-01"/.test(text) || !/^date:\s*2026-12-01$/m.test(text)) {
    errors.push('日期应为 2026-12-01（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l15 = roadmap.lessons?.find((l) => l.lesson === 15);
      const l16 = roadmap.lessons?.find((l) => l.lesson === 16);
      if (l15?.status === '尚未发布') {
        errors.push('路线图第 15 课发布后应去掉 status: 尚未发布');
      }
      if (l15?.title !== '应用：按检查步骤改一稿') {
        errors.push('路线图第 15 课标题应为「应用：按检查步骤改一稿」');
      }
      if (!l16 || l16.title !== '间隔复习：情景、问题与行动建议') {
        errors.push('路线图第 16 课标题应为「间隔复习：情景、问题与行动建议」');
      }
      const l17 = roadmap.lessons?.find((l) => l.lesson === 17);
      if (!l17 || l17.title !== '应用：用情景引出问题并写出可执行建议') {
        errors.push('路线图应有第 17 课「应用：用情景引出问题并写出可执行建议」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /电子琴|琴练习室/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课电子琴练习室场景');
  }

  return errors;
}

/**
 * Lesson 15 diagram: revised draft after applying checks 7, 12, 13.
 */
export function validateLesson15Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-15-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-15-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-15-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/三项检查|改稿|检查步骤/.test(diagram.caption ?? '')) {
    errors.push('图注应点明按教学设计三项检查改稿后的结构');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON15_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/并列|核对先后|顺序/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出并列理由按核对先后排列');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON15_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含电子琴练习室案例六条事实');
  }

  for (const snippet of LESSON15_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f4: 'r1',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const expectedFactSupportsOrder = ['r1', 'r2', 'r2', 'r2', 'r3', 'r3'];
  if (facts.length === expectedFactSupportsOrder.length) {
    for (let i = 0; i < facts.length; i++) {
      if (facts[i].supports !== expectedFactSupportsOrder[i]) {
        errors.push('图底层事实应按核对先后排列：合规与通道 → 试点与签到 → 人力与工具');
        break;
      }
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON15_ONE_LINER_RECAP =
  '拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。';

const LESSON16_FACT_SNIPPETS = [
  '社区布料角多年来靠柜台手写登记，街坊一般也熟悉午后随到随取。',
  '近月领取记录对不上，有人说要立刻上新登记小程序，也有人只是抱怨登记簿难翻，还不确定差错究竟怎样出现。',
  '过去一年工作日午后多是随到随取；大约两点到四点领取者好像更多，但只有十二个午后的手写人数，还不确定能不能代表所有工作日午后。',
  '上个月试了分时段预约两个午后：有人说排队更短，也有人说换时段要多等一会儿，还不确定哪种感受更常见。',
  '试领只覆盖两个午后，约九个领取位，月均午后班次大约二十八个，样本好像还不够代表全体。',
  '布料角旁装卸车位年检时段还没对接物业，还不确定改预约会不会占疏散通道。',
  '有人只能领半小时用量，也有人更想一次领够一周；上个月群里有两条消息说若拆时段可能不再来，条数好像太少，还不代表全体意愿。',
  '登记小程序报价单已收到，但与社区通知栏小程序的联动好像还没试过，还不确定同一午后能不能拆开登记。',
];

const LESSON16_CONCLUSION =
  '本文要回答：在装卸车位年检还没对接物业、试领感受与手写记录还没对照汇总清楚、登记小程序联动好像还没试过前，现在要不要立刻把边角布料领取全面改成分时段在线预约？总判断：不宜现在就宣布全面改成分时段在线预约；建议当班志愿者在两周内（提议期限，非已承诺上线日）书面核对装卸车位年检与疏散通道是否冲突，并排汇总手写记录与试领感受；待核对清单到位后，再启动一次为期两周的限定范围预约试领，并保留工作日午后随到随取兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试领实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购新登记系统。';

const LESSON16_ONE_LINER =
  '动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。';

const LESSON16_CHECK_11 =
  '动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。';

const LESSON16_CHECK_8 =
  '用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。';

const LESSON16_CHECK_9 =
  '建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。';

const LESSON16_REASON_TITLES = [
  '问题界定：先把「现在要不要全面改预约」说清楚，不把「上新登记系统」误当成读者要问的问题。',
  'SCQ引读：用读者已接受的随到随取惯例，以及手写人数与试领感受仍不确定的变化，把读者带到这个问题前。',
  '可执行建议：把总判断写成当班志愿者能核对、能拍板的行动，保留不确定措辞，不宣称必须立刻全面改预约。',
];

/**
 * Lesson 16 semantics: interval review chaining lessons 11 → 8 → 9.
 */
export function validateLesson16Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第16课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON15_ONE_LINER_RECAP)) {
    errors.push('上节回顾应与第15课 one_liner 一致（按检查步骤改稿）');
  }

  if (!/今天只练一件事|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：把第8、9、11课要点串成一条顺序');
  }

  if (!text.includes(LESSON16_CHECK_11)) {
    errors.push('三项要点第11课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON16_CHECK_8)) {
    errors.push('三项要点第8课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON16_CHECK_9)) {
    errors.push('三项要点第9课表述应与已上线课文逐字一致');
  }

  if (!/第\s*11\s*课/.test(text) || !/第\s*8\s*课/.test(text) || !/第\s*9\s*课/.test(text)) {
    errors.push('正文应分别点出第11、8、9课');
  }

  if (/先.*第\s*7\s*课|三项检查.*第\s*14/i.test(text) && !/不重讲三项检查|不是第\s*14/.test(text)) {
    errors.push('间隔复习课不应把重心写成第7/12/13三项检查复习');
  }

  if (!/identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述官网 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/how a problem arose/i.test(text) || !/how to resolve it/i.test(text)) {
    errors.push('应转述课程页 How to Define a Problem 中 how a problem arose / how to resolve it');
  }

  if (!/provoke action/i.test(text) || !/lead to change/i.test(text)) {
    errors.push('应转述课程页 How to Deal with Action Ideas 中 provoke action and lead to change');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/Define complex problems and set the objective/i.test(text)) {
    errors.push('应转述 Pearson Define complex problems and set the objective');
  }

  if (!/Questioning the problem-solving process/i.test(text)) {
    errors.push('宜标明 Pearson Questioning the problem-solving process 与第8/9/11间隔复习不是同一件事');
  }

  if (!/教学设计/.test(text)) {
    errors.push('推荐串联顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/先做第\s*11|第\s*11\s*课.*界定/.test(text) || !/第\s*8\s*课|SCQ|情景/.test(text) || !/第\s*9\s*课|行动|可执行/.test(text)) {
    errors.push('正文应写明教学设计推荐顺序：先第11课界定问题、再第8课 SCQ、再第9课行动建议');
  }

  if (!/第\s*17\s*课|应用：用情景引出问题并写出可执行建议/.test(text)) {
    errors.push('应预告第17课「应用：用情景引出问题并写出可执行建议」');
  }

  if (!/SCQ|Situation|Complication|Question|情景—变化—问题/.test(text)) {
    errors.push('应点明 SCQ（情景—变化—问题）');
  }

  if (!/^sidebar_position:\s*17$/m.test(text)) {
    errors.push('sidebar_position 应为 17');
  }

  for (const snippet of LESSON16_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留布料角案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON16_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON16_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面|建议考虑一下|下月起必须全面/.test(verbose)) {
    errors.push('啰嗦版宜示范未界定问题、题目式空话或过强命令');
  }

  const channelFactSnippet = LESSON16_FACT_SNIPPETS[5];
  if (verbose && !verbose.includes(channelFactSnippet)) {
    errors.push('啰嗦版通道事实应与结构版、图解逐字相同');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON16_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第\s*11|界定问题|问题界定/.test(compareNotesBlob) || !/第\s*8|SCQ|情景/.test(compareNotesBlob) || !/第\s*9|行动|可执行/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三步串联（问题界定、SCQ、可执行建议）');
  }

  if (!/樟木丸|防潮/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如樟木丸提醒）');
  }

  errors.push(...validateLesson16Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /四季布料角|边角布料|布料角|樟木丸|电子琴|节次预约|邮政自取|光伏电站|图书馆周末|两段对班|工具屋|扫码柜|年会抽奖|捐步|消防演练|三楼会议室|工牌/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/界定|SCQ|情景|行动|可执行/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先界定问题、再 SCQ、再可执行建议');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须全面|考虑一下/.test(optionA)) {
      errors.push('MicroExercise A 宜示范把方案当问题或过强命令');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本文要回答|不宜现在就宣布/.test(optionB)) {
      errors.push('MicroExercise B 宜体现界定问题与减弱结论');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON16_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第16课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-02"/.test(text) || !/^date:\s*2026-12-02$/m.test(text)) {
    errors.push('日期应为 2026-12-02（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l16 = roadmap.lessons?.find((l) => l.lesson === 16);
      const l17 = roadmap.lessons?.find((l) => l.lesson === 17);
      if (l16?.status === '尚未发布') {
        errors.push('路线图第 16 课发布后应去掉 status: 尚未发布');
      }
      if (l16?.title !== '间隔复习：情景、问题与行动建议') {
        errors.push('路线图第 16 课标题应为「间隔复习：情景、问题与行动建议」');
      }
      if (!l17 || l17.title !== '应用：用情景引出问题并写出可执行建议') {
        errors.push('路线图应有第 17 课「应用：用情景引出问题并写出可执行建议」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /四季布料角|布料角/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课布料角场景');
  }

  return errors;
}

/**
 * Lesson 16 diagram: chained 11 → 8 → 9 interval review.
 */
export function validateLesson16Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-16-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-16-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-16-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/第\s*11|第\s*8|第\s*9|11.*8.*9|教学设计/.test(diagram.caption ?? '')) {
    errors.push('图注应点明按教学设计把第11、8、9课串起来的结构');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON16_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/问题|SCQ|行动|教学设计/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出问题 → SCQ → 行动的教学设计');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列支撑');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON16_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含布料角案例八条事实');
  }

  for (const snippet of LESSON16_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f7: 'r1',
    f8: 'r1',
    f4: 'r1',
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON17_FACT_SNIPPETS = [
  '社区旧书漂流角多年来靠桌面留言本登记，街坊一般也熟悉午后随到随换。',
  '近月换书记录对不上，有人说要立刻上新登记小程序，也有人只是抱怨留言本难翻，还不确定差错究竟怎样出现。',
  '过去一年工作日午后多是随到随换；大约两点到四点换书者好像更多，但只有十二个午后的手写人数，还不确定能不能代表所有工作日午后。',
  '上个月试了分时段预约两个午后：有人说找书更清楚，也有人说换时段要多等一会儿，还不确定哪种感受更常见。',
  '试换只覆盖两个午后，约八次换书，月均午后班次大约二十六个，样本好像还不够代表全体。',
  '漂流角旁消防通道年检时段还没对接物业，还不确定改预约会不会占疏散通道。',
  '有人只想换一本薄册，也有人更想一次换两三本；上个月群里有两条消息说若拆时段可能不再来，条数好像太少，还不代表全体意愿。',
  '登记小程序报价单已收到，但与社区活动通知小程序的联动好像还没试过，还不确定同一午后能不能拆开登记。',
];

const LESSON17_CONCLUSION =
  '本文要回答：在消防通道年检时段还没对接物业、试换感受与手写记录还没对照汇总清楚、登记小程序联动好像还没试过前，现在要不要立刻把旧书漂流换领全面改成分时段在线预约？总判断：不宜现在就宣布全面改成分时段在线预约；建议当班志愿者在两周内（提议期限，非已承诺上线日）书面核对消防通道年检与疏散是否冲突，并排汇总手写记录与试换感受；待核对清单到位后，再启动一次为期两周的限定范围预约试换，并保留工作日午后随到随换兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试换实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购新登记系统。';

const LESSON17_ONE_LINER =
  '拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。';

const LESSON17_CHECK_11 =
  '动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。';

const LESSON17_CHECK_8 =
  '用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。';

const LESSON17_CHECK_9 =
  '建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。';

const LESSON17_REASON_TITLES = [
  '问题界定：先把「现在要不要全面改预约换书」说清楚，不把「上新登记系统」误当成读者要问的问题。',
  'SCQ引读：用读者已接受的随到随换惯例，以及手写人数与试换感受仍不确定的变化，把读者带到这个问题前。',
  '可执行建议：把总判断写成当班志愿者能核对、能拍板的行动，保留不确定措辞，不宣称必须立刻全面改预约。',
];

/**
 * Lesson 17 semantics: apply chained lessons 11 → 8 → 9 to revise a flawed draft.
 */
export function validateLesson17Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第17课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON16_ONE_LINER)) {
    errors.push('上节回顾应与第16课 one_liner 一致（情景、问题与行动建议串联）');
  }

  if (!/今天只练一件事|改出一稿|改一稿/.test(text)) {
    errors.push('应写明本节只练一件事：把第16课串联应用到草稿上改稿');
  }

  if (/间隔复习/.test(text) && !/不是间隔复习|不重讲三项检查/.test(text)) {
    errors.push('应用课不宜把本节写成间隔复习');
  }

  if (!text.includes(LESSON17_CHECK_11)) {
    errors.push('三项要点第11课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON17_CHECK_8)) {
    errors.push('三项要点第8课表述应与已上线课文逐字一致（含 SCQ 与 Complication 说明）');
  }
  if (!text.includes(LESSON17_CHECK_9)) {
    errors.push('三项要点第9课表述应与已上线课文逐字一致');
  }

  if (!/第\s*11\s*课/.test(text) || !/第\s*8\s*课/.test(text) || !/第\s*9\s*课/.test(text)) {
    errors.push('正文应分别点出第11、8、9课');
  }

  if (!/identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述官网 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/how a problem arose/i.test(text) || !/how to resolve it/i.test(text)) {
    errors.push('应转述课程页 How to Define a Problem 中 how a problem arose / how to resolve it');
  }

  if (!/provoke action/i.test(text) || !/lead to change/i.test(text)) {
    errors.push('应转述课程页 How to Deal with Action Ideas 中 provoke action and lead to change');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/Define complex problems and set the objective/i.test(text)) {
    errors.push('应转述 Pearson Define complex problems and set the objective');
  }

  if (!/教学设计/.test(text)) {
    errors.push('应用步骤应标明为教学设计，不是原书固定流程');
  }

  if (!/先做第\s*11|第\s*11\s*课.*界定/.test(text) || !/第\s*8\s*课|SCQ|情景/.test(text) || !/第\s*9\s*课|行动|可执行/.test(text)) {
    errors.push('正文应写明教学设计推荐顺序：先第11课界定问题、再第8课 SCQ、再第9课行动建议');
  }

  if (!/第一步.*第\s*11|第一步（第\s*11/.test(text) || !/第二步.*第\s*8|第二步（第\s*8/.test(text) || !/第三步.*第\s*9|第三步（第\s*9/.test(text)) {
    errors.push('正文应示范三步改稿（第11课界定、第8课 SCQ、第9课可执行建议）');
  }

  if (!/改哪里|改稿/.test(text)) {
    errors.push('正文应让读者看见改稿过程（改哪里、为什么这样改）');
  }

  if (!/第\s*18\s*课|阶段复习：从问题引入到检查成稿/.test(text)) {
    errors.push('应预告第18课「阶段复习：从问题引入到检查成稿」');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/^sidebar_position:\s*18$/m.test(text)) {
    errors.push('sidebar_position 应为 18');
  }

  for (const snippet of LESSON17_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留旧书漂流角案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/scq=\{\{/.test(caseBlock)) {
    errors.push('CaseCompare 必须传入 scq（situation、complication、question）');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON17_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON17_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面|建议考虑一下|上新登记/.test(verbose)) {
    errors.push('啰嗦版宜示范未界定问题、题目式空话或过强命令');
  }

  const channelFactSnippet = LESSON17_FACT_SNIPPETS[5];
  if (verbose && !verbose.includes(channelFactSnippet)) {
    errors.push('啰嗦版通道事实应与结构版、图解逐字相同');
  }

  if (verbose && /街坊一般也熟悉午后随到随换/.test(verbose)) {
    const weekdayInsert =
      '社区旧书漂流角多年来靠桌面留言本登记，街坊一般也熟悉工作日午后随到随换';
    const reasonsSection = caseBlock.match(/reasons=\{[\s\S]*?\]\s*\}/)?.[0] ?? '';
    if (reasonsSection.includes(weekdayInsert)) {
      errors.push(
        '结构版首条事实不得在啰嗦版「午后随到随换」前插入啰嗦版没有的「工作日」',
      );
    }
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON17_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第\s*11|界定问题|问题界定/.test(compareNotesBlob) || !/第\s*8|SCQ|情景/.test(compareNotesBlob) || !/第\s*9|行动|可执行/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三步改稿（问题界定、SCQ、可执行建议）');
  }

  if (!/干燥剂|防潮/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如干燥剂包提醒）');
  }

  errors.push(...validateLesson17Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /旧书漂流|漂流角|四季布料角|边角布料|布料角|樟木丸|电子琴|节次预约|邮政自取|光伏电站|图书馆周末|两段对班|单车打气|打气角|工具屋|扫码柜|年会抽奖|捐步|消防演练|三楼会议室|工牌/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/界定|SCQ|情景|行动|可执行/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先界定问题、再 SCQ、再可执行建议');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须全面|考虑一下/.test(optionA)) {
      errors.push('MicroExercise A 宜示范把方案当问题或过强命令');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本文要回答|不宜现在就宣布/.test(optionB)) {
      errors.push('MicroExercise B 宜体现界定问题与减弱结论');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON17_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第17课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-03"/.test(text) || !/^date:\s*2026-12-03$/m.test(text)) {
    errors.push('日期应为 2026-12-03（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l17 = roadmap.lessons?.find((l) => l.lesson === 17);
      const l18 = roadmap.lessons?.find((l) => l.lesson === 18);
      if (l17?.status === '尚未发布') {
        errors.push('路线图第 17 课发布后应去掉 status: 尚未发布');
      }
      if (l17?.title !== '应用：用情景引出问题并写出可执行建议') {
        errors.push('路线图第 17 课标题应为「应用：用情景引出问题并写出可执行建议」');
      }
      if (!l18 || l18.title !== '阶段复习：从问题引入到检查成稿') {
        errors.push('路线图应追加第 18 课「阶段复习：从问题引入到检查成稿」');
      }
      const l19 = roadmap.lessons?.find((l) => l.lesson === 19);
      const l20 = roadmap.lessons?.find((l) => l.lesson === 20);
      if (l19?.status === '尚未发布') {
        errors.push('路线图第 19 课发布后应去掉 status: 尚未发布');
      }
      if (!l19 || l19.title !== '应用：从问题引入写到检查成稿') {
        errors.push('路线图应有第 19 课「应用：从问题引入写到检查成稿」');
      }
      if (l20?.status === '尚未发布') {
        errors.push('路线图第 20 课发布后应去掉 status: 尚未发布');
      }
      if (!l20 || l20.title !== '间隔复习：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 20 课标题应为「间隔复习：先说结论、一个总观点、从上往下讲」');
      }
      const l21 = roadmap.lessons?.find((l) => l.lesson === 21);
      const l22 = roadmap.lessons?.find((l) => l.lesson === 22);
      if (l21?.status === '尚未发布') {
        errors.push('路线图第 21 课发布后应去掉 status: 尚未发布');
      }
      if (!l21 || l21.title !== '应用：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 21 课标题应为「应用：先说结论、一个总观点、从上往下讲」');
      }
      if (!l22 || l22.title !== '间隔复习：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 22 课「间隔复习：归纳和演绎两种常见推理方式」');
      }
      if (l22?.status === '尚未发布') {
        errors.push('路线图第 22 课发布后应去掉 status: 尚未发布');
      }
      const l23 = roadmap.lessons?.find((l) => l.lesson === 23);
      if (!l23 || l23.title !== '应用：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 23 课「应用：归纳和演绎两种常见推理方式」');
      }
      if (l23?.status === '尚未发布') {
        errors.push('路线图第 23 课发布后应去掉 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /旧书漂流|漂流角/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课旧书漂流角场景');
  }

  const bannedMainScenes =
    /电子琴练习室|四季布料角|单车打气角|邮政便民|包裹自取|文化活动中心电子琴/;
  if (caseBlock && bannedMainScenes.test(caseBlock)) {
    errors.push('主案例不应复用第15/16课或更早课已用场景');
  }

  return errors;
}

/**
 * Lesson 17 diagram: revised draft after applying lessons 11, 8, 9.
 */
export function validateLesson17Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-17-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-17-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-17-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/第\s*11|第\s*8|第\s*9|11.*8.*9|教学设计|改稿/.test(diagram.caption ?? '')) {
    errors.push('图注应点明按教学设计把第11、8、9课用到改稿上的结构');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON17_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/问题|SCQ|行动|教学设计/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出问题 → SCQ → 行动的教学设计');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列支撑');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON17_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含旧书漂流角案例八条事实');
  }

  for (const snippet of LESSON17_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f7: 'r1',
    f8: 'r1',
    f4: 'r1',
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON17_ONE_LINER_RECAP =
  '拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。';

const LESSON18_FACT_SNIPPETS = [
  '社区邻里共享冷柜靠柜台手写登记，街坊一般也熟悉晚间随到随取。',
  '近月取用记录对不上，有人说要立刻上新扫码门禁，也有人只是抱怨登记本难翻，还不确定差错究竟怎样出现。',
  '过去一年晚间多是随到随取；大约八点到九点取用者好像更多，但只有十个晚间的手写人数，还不确定能不能代表所有晚间。',
  '上个月试了分时段开门两个晚间：有人说找货更清楚，也有人说要多等一次开门，还不确定哪种感受更常见。',
  '试开只覆盖两个晚间，约六次取用，月均晚间班次大约二十二个，样本好像还不够代表全体。',
  '冷柜夜间断电检修计划还没对接物业，温度异常自动记录也对不上，还不确定分时段开门会不会错过检修窗口。',
  '有人只想取一小份食材，也有人更想一次取够一周用量；上个月群里有两条消息说若拆时段可能不再来，条数好像太少，还不代表全体意愿。',
  '扫码门禁报价单已收到，但与楼栋门禁小程序的联动好像还没试过，还不确定同一晚间能不能拆开登记。',
];

const LESSON18_CONCLUSION =
  '本文要回答：在近月取用记录对不上、差错究竟怎样出现还不确定、冷柜夜间断电检修还没对接物业、温度异常记录也对不上、试开感受与手写人数还没对照汇总清楚、楼栋门禁联动好像还没试过前，现在要不要立刻把邻里共享冷柜夜间取用全面改成分时段扫码开门？总判断：不宜现在就宣布全面改成分时段扫码开门；建议当班志愿者在两周内（提议期限，非已承诺上线日）书面核对夜间断电检修窗口与温度记录是否允许分时段开门，并排汇总手写人数与试开感受；待核对清单到位后，再启动一次为期两周的限定范围分时段试开，并保留晚间随到随取兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试开实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购扫码门禁。';

const LESSON18_ONE_LINER =
  '动笔到交稿前，按本系列教学设计走完两条路径：先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿。事实与原有不确定性保持原样。';

const LESSON18_CHECK_7 =
  '并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。';

const LESSON18_CHECK_12 =
  '金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。';

const LESSON18_CHECK_13 =
  '并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。';

const LESSON18_REASON_TITLES = [
  '检修与温控：夜间断电检修还没对接物业，温度异常记录也对不上，应最先核对，以免尚未核对就安排改开门方式。',
  '试点与登记：两个晚间的试开样本好像还不够、感受不一，历史手写人数还不确定能不能代表所有晚间，还看不清能否支撑全面改版。',
  '意愿与联动：取用意愿不一、退出消息好像太少，楼栋门禁联动好像还没试过，应排在看清试点之后。',
];

const LESSON18_DIAGRAM_MIDDLE = [
  '问题引入（11→8→9）：界定本文要回答的问题，用 SCQ 把读者带到问题前，并把建议写成可执行行动。',
  '检查成稿（7→12→13）：先核分组与见解、再减弱结论到事实可支撑，最后按核对先后排理由（检修与温控 → 试点与登记 → 意愿与联动）。',
];

/**
 * Lesson 18 semantics: stage review — chain problem introduction (11,8,9) then draft checks (7,12,13).
 */
export function validateLesson18Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第18课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON17_ONE_LINER_RECAP)) {
    errors.push('上节回顾应与第17课 one_liner 逐字一致');
  }

  if (!/今天只练一件事|阶段复习/.test(text)) {
    errors.push('应写明本节是阶段复习：把两条路径串成从问题引入到检查成稿');
  }

  if (/改出一稿|改一稿/.test(text) && !/不是第\s*19|不重讲第\s*19|不是应用改稿/.test(text)) {
    errors.push('阶段复习课不宜把本节写成应用改稿课（第19课）');
  }

  if (!text.includes(LESSON17_CHECK_11)) {
    errors.push('路径一第11课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON17_CHECK_8)) {
    errors.push('路径一第8课表述应与已上线课文逐字一致（含 SCQ 与 Complication 说明）');
  }
  if (!text.includes(LESSON17_CHECK_9)) {
    errors.push('路径一第9课表述应与已上线课文逐字一致');
  }

  if (!text.includes(LESSON18_CHECK_7)) {
    errors.push('路径二第7课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON18_CHECK_12)) {
    errors.push('路径二第12课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON18_CHECK_13)) {
    errors.push('路径二第13课表述应与已上线课文逐字一致');
  }

  if (!/先走路径一|路径一.*11|11.*8.*9|问题引入/.test(text)) {
    errors.push('正文应写明教学设计先走路径一（问题引入 11→8→9）');
  }

  if (!/再走路径二|路径二.*7|7.*12.*13|检查成稿/.test(text)) {
    errors.push('正文应写明教学设计再走路径二（检查成稿 7→12→13）');
  }

  if (!/教学设计/.test(text)) {
    errors.push('端到端顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明串联顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/不重讲|不整篇重讲|不代替第\s*14|分项练习/.test(text)) {
    errors.push('应声明本课不重讲六课分项练习，也不代替第14–17课');
  }

  if (!/identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述官网 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/how a problem arose/i.test(text) || !/how to resolve it/i.test(text)) {
    errors.push('应转述课程页 How to Define a Problem 中 how a problem arose / how to resolve it');
  }

  if (!/provoke action/i.test(text) || !/lead to change/i.test(text)) {
    errors.push('应转述课程页 How to Deal with Action Ideas 中 provoke action and lead to change');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (!/There are three reasons/i.test(text) || !/not an appropriate insight/i.test(text)) {
    errors.push(
      '应引用课程页 How to Look Critically at the Groupings 中 "There are three reasons" is not an appropriate insight',
    );
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/Define complex problems and set the objective/i.test(text)) {
    errors.push('应转述 Pearson Define complex problems and set the objective');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push('应转述 Pearson When ideas are not arranged in a clear and logical order');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Questioning the order of a grouping/i.test(text)) {
    errors.push('宜标明 Pearson 公开目录 Questioning the order of a grouping 与本系列课序不同');
  }

  if (!/第\s*19\s*课|应用：从问题引入写到检查成稿/.test(text)) {
    errors.push('应预告第19课「应用：从问题引入写到检查成稿」');
  }

  if (!/检修与温控|试点与登记|意愿与联动/.test(text)) {
    errors.push('正文宜点明本课案例核对先后：检修 → 试点 → 意愿');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调两版使用原事实与不确定性，不得偷偷加码');
  }

  if (!/^sidebar_position:\s*19$/m.test(text)) {
    errors.push('sidebar_position 应为 19');
  }

  for (const snippet of LESSON18_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留共享冷柜案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/scq=\{\{/.test(caseBlock)) {
    errors.push('CaseCompare 必须传入 scq（路径一问题引入）');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON18_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON18_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面|建议考虑一下|有三个理由|上新扫码/.test(verbose)) {
    errors.push('啰嗦版宜同时暴露两条路径的典型毛病（方案当问题、有三个理由、考虑一下等）');
  }

  const constraintSnippet = LESSON18_FACT_SNIPPETS[5];
  if (verbose && !verbose.includes(constraintSnippet)) {
    errors.push('啰嗦版约束事实应与结构版、图解逐字相同');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON18_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与课文一致：「${title.slice(0, 20)}…」`);
    }
  }

  const structured = reasonTitles.filter((t) => LESSON18_REASON_TITLES.includes(t));
  if (structured.length === 3) {
    const idx = (t) => reasonTitles.indexOf(t);
    if (
      idx(LESSON18_REASON_TITLES[0]) > idx(LESSON18_REASON_TITLES[1])
      || idx(LESSON18_REASON_TITLES[1]) > idx(LESSON18_REASON_TITLES[2])
    ) {
      errors.push('结构版三条检查理由应按核对先后排列：检修与温控 → 试点与登记 → 意愿与联动');
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/路径一|问题引入|界定|SCQ|可执行/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明路径一（问题引入）');
  }
  if (!/路径二|检查成稿|分组|纵向|顺序|第\s*7|第\s*12|第\s*13/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明路径二（检查成稿）');
  }
  if (!/同一批事实|不确定/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/除味炭包|炭包/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如除味炭包提醒）');
  }

  errors.push(...validateLesson18Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && /邻里共享冷柜|共享冷柜/.test(microBlock)) {
    errors.push('微练习不宜复用本课共享冷柜场景');
  }
  if (microBlock && /旧书漂流|四季布料角|共享雨具架|单车打气角/.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/路径一|路径二|问题引入|检查成稿|界定|SCQ|分组|纵向/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先走路径一、再走路径二');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须全面|有三个理由|考虑一下/.test(optionA)) {
      errors.push('MicroExercise A 宜示范只走半条路径或结论仍过强');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本文要回答|不宜现在就宣布/.test(optionB)) {
      errors.push('MicroExercise B 宜体现问题引入与减弱结论');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON18_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第18课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-04"/.test(text) || !/^date:\s*2026-12-04$/m.test(text)) {
    errors.push('日期应为 2026-12-04（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l18 = roadmap.lessons?.find((l) => l.lesson === 18);
      const l19 = roadmap.lessons?.find((l) => l.lesson === 19);
      const l20 = roadmap.lessons?.find((l) => l.lesson === 20);
      if (l18?.status === '尚未发布') {
        errors.push('路线图第 18 课发布后应去掉 status: 尚未发布');
      }
      if (l18?.title !== '阶段复习：从问题引入到检查成稿') {
        errors.push('路线图第 18 课标题应为「阶段复习：从问题引入到检查成稿」');
      }
      if (l19?.status === '尚未发布') {
        errors.push('路线图第 19 课发布后应去掉 status: 尚未发布');
      }
      if (!l19 || l19.title !== '应用：从问题引入写到检查成稿') {
        errors.push('路线图应有第 19 课「应用：从问题引入写到检查成稿」');
      }
      if (l20?.status === '尚未发布') {
        errors.push('路线图第 20 课发布后应去掉 status: 尚未发布');
      }
      if (!l20 || l20.title !== '间隔复习：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 20 课标题应为「间隔复习：先说结论、一个总观点、从上往下讲」');
      }
      const l21 = roadmap.lessons?.find((l) => l.lesson === 21);
      const l22 = roadmap.lessons?.find((l) => l.lesson === 22);
      if (l21?.status === '尚未发布') {
        errors.push('路线图第 21 课发布后应去掉 status: 尚未发布');
      }
      if (!l21 || l21.title !== '应用：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 21 课标题应为「应用：先说结论、一个总观点、从上往下讲」');
      }
      if (!l22 || l22.title !== '间隔复习：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 22 课「间隔复习：归纳和演绎两种常见推理方式」');
      }
      if (l22?.status === '尚未发布') {
        errors.push('路线图第 22 课发布后应去掉 status: 尚未发布');
      }
      const l23 = roadmap.lessons?.find((l) => l.lesson === 23);
      if (!l23 || l23.title !== '应用：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 23 课「应用：归纳和演绎两种常见推理方式」');
      }
      if (l23?.status === '尚未发布') {
        errors.push('路线图第 23 课发布后应去掉 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /邻里共享冷柜/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课共享冷柜场景');
  }

  if (caseBlock && /旧书漂流|四季布料角|共享雨具/.test(caseBlock)) {
    errors.push('主案例不应复用前几课已用场景');
  }

  return errors;
}

/**
 * Lesson 18 diagram: two-path stage review structure.
 */
export function validateLesson18Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-18-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-18-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-18-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/11|8|9|问题引入|7|12|13|检查成稿|教学设计/.test(diagram.caption ?? '')) {
    errors.push('图注应点明问题引入与检查成稿两条路径的教学设计');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON18_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/问题引入|检查成稿|教学设计/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出两条路径的教学设计');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 2) {
    errors.push('图的中层应用 2 个并列块概括两条路径');
  }

  for (let i = 0; i < LESSON18_DIAGRAM_MIDDLE.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON18_DIAGRAM_MIDDLE[i]) {
      errors.push(`图解 r${i + 1} 应与教学设计概括块逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含共享冷柜案例八条事实');
  }

  for (const snippet of LESSON18_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f7: 'r1',
    f8: 'r1',
    f4: 'r2',
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f5: 'r2',
    f6: 'r2',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const expectedFactSupportsOrder = ['r1', 'r1', 'r2', 'r2', 'r2', 'r2', 'r2', 'r2'];
  if (facts.length === expectedFactSupportsOrder.length) {
    for (let i = 0; i < facts.length; i++) {
      if (facts[i].supports !== expectedFactSupportsOrder[i]) {
        errors.push('图底层事实应按路径排列：问题引入事实 → 检查成稿事实（核对先后）');
        break;
      }
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON19_FACT_SNIPPETS = [
  '社区非机动车棚慢充角靠墙上的纸质登记表，骑友一般也熟悉晚间插上就充、充满自停。',
  '近月充电登记与电表读数对不上，有人说要立刻上新预约占桩小程序，也有人只是抱怨登记表难翻，还不确定差错究竟怎样出现。',
  '过去一年晚间多是插上就充；大约七点到九点插电好像更多，但只有九个晚间的手写人次，还不确定能不能代表所有晚间。',
  '上个月试了分时段占桩两个晚间：有人说找桩更清楚，也有人说要多拔插一次，还不确定哪种感受更常见。',
  '试占只覆盖两个晚间，约七次充电，月均晚间班次大约二十四个，样本好像还不够代表全体。',
  '棚内配电间夜间计划检修还没对接物业，过载跳闸记录也对不上，还不确定分时段占桩会不会错过检修窗口。',
  '有人只想充一小时，也有人更想一次充满隔夜；上个月群里有两条消息说若拆时段可能不再来棚里充，条数好像太少，还不代表全体意愿。',
  '预约占桩小程序报价单已收到，但与车棚门禁闸机的联动好像还没试过，还不确定同一晚间能不能拆开登记。',
];

const LESSON19_CONCLUSION =
  '本文要回答：在近月充电登记与电表读数对不上、差错究竟怎样出现还不确定、棚内配电间夜间计划检修还没对接物业、过载跳闸记录也对不上、试占感受与手写人次还没对照汇总清楚、车棚门禁闸机联动好像还没试过前，现在要不要立刻把慢充角晚间使用全面改成分时段在线预约占桩？总判断：不宜现在就宣布全面改成分时段在线预约占桩；建议棚管志愿者在两周内（提议期限，非已承诺上线日）书面核对配电间检修窗口与跳闸记录是否允许分时段占桩，并排汇总手写人次与试占感受；待核对清单到位后，再启动一次为期两周的限定范围分时段试占，并保留晚间插上就充兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试占实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购预约占桩小程序。';

const LESSON19_ONE_LINER =
  '拿到一稿后，按第18课串好的端到端顺序去改写——先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。';

const LESSON19_REASON_TITLES = [
  '检修与配电：配电间夜间计划检修还没对接物业，过载跳闸记录也对不上，应最先核对，以免尚未核对就安排改占桩方式。',
  '试点与登记：两个晚间的试占样本好像还不够、感受不一，历史手写人次还不确定能不能代表所有晚间，还看不清能否支撑全面改版。',
  '意愿与联动：充电意愿不一、退出消息好像太少，车棚门禁闸机联动好像还没试过，应排在看清试点之后。',
];

/**
 * Lesson 19 semantics: application — apply lesson 18 end-to-end paths to a flawed draft.
 */
export function validateLesson19Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第19课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON18_ONE_LINER)) {
    errors.push('上节回顾应与第18课 one_liner 逐字一致');
  }

  if (!/今天只练一件事|改出一稿|改一稿/.test(text)) {
    errors.push('应写明本节只练一件事：把第18课端到端顺序应用到草稿上改稿');
  }

  if (/阶段复习/.test(text) && !/不是第\s*18|也不是第\s*18/.test(text)) {
    errors.push('应用课不宜把本节写成阶段复习（第18课）');
  }

  if (!text.includes(LESSON17_CHECK_11)) {
    errors.push('路径一第11课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON17_CHECK_8)) {
    errors.push('路径一第8课表述应与已上线课文逐字一致（含 SCQ 与 Complication 说明）');
  }
  if (!text.includes(LESSON17_CHECK_9)) {
    errors.push('路径一第9课表述应与已上线课文逐字一致');
  }

  if (!text.includes(LESSON18_CHECK_7)) {
    errors.push('路径二第7课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON18_CHECK_12)) {
    errors.push('路径二第12课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON18_CHECK_13)) {
    errors.push('路径二第13课表述应与已上线课文逐字一致');
  }

  if (!/先走路径一|路径一.*11|11.*8.*9|问题引入/.test(text)) {
    errors.push('正文应写明教学设计先走路径一（问题引入 11→8→9）');
  }

  if (!/再走路径二|路径二.*7|7.*12.*13|检查成稿/.test(text)) {
    errors.push('正文应写明教学设计再走路径二（检查成稿 7→12→13）');
  }

  if (!/第\s*18\s*课/.test(text)) {
    errors.push('正文应点明按第18课串好的端到端顺序改稿');
  }

  if (!/教学设计/.test(text)) {
    errors.push('应用步骤应标明为教学设计，不是原书固定流程');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明串联顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述官网 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/how a problem arose/i.test(text) || !/how to resolve it/i.test(text)) {
    errors.push('应转述课程页 How to Define a Problem 中 how a problem arose / how to resolve it');
  }

  if (!/provoke action/i.test(text) || !/lead to change/i.test(text)) {
    errors.push('应转述课程页 How to Deal with Action Ideas 中 provoke action and lead to change');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (!/There are three reasons/i.test(text) || !/not an appropriate insight/i.test(text)) {
    errors.push(
      '应引用课程页 How to Look Critically at the Groupings 中 "There are three reasons" is not an appropriate insight',
    );
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/Define complex problems and set the objective/i.test(text)) {
    errors.push('应转述 Pearson Define complex problems and set the objective');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push('应转述 Pearson When ideas are not arranged in a clear and logical order');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Questioning the order of a grouping/i.test(text)) {
    errors.push('宜标明 Pearson 公开目录 Questioning the order of a grouping 与本系列课序不同');
  }

  if (!/第\s*11\s*课.*界定|第\s*11\s*课：/.test(text) || !/第\s*8\s*课|SCQ/.test(text) || !/第\s*9\s*课/.test(text)) {
    errors.push('改稿示范应分别点出路径一第11、8、9课改哪里');
  }

  if (!/第\s*7\s*课/.test(text) || !/第\s*12\s*课/.test(text) || !/第\s*13\s*课/.test(text)) {
    errors.push('改稿示范应分别点出路径二第7、12、13课改哪里');
  }

  if (!/改哪里|改稿/.test(text)) {
    errors.push('正文应让读者看见改稿过程（改哪里、为什么这样改）');
  }

  if (!/第\s*20\s*课|间隔复习：先说结论、一个总观点、从上往下讲/.test(text)) {
    errors.push('应预告第20课「间隔复习：先说结论、一个总观点、从上往下讲」');
  }

  if (!/检修与配电|试点与登记|意愿与联动/.test(text)) {
    errors.push('正文宜点明本课案例核对先后：检修与配电 → 试点与登记 → 意愿与联动');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调两版使用原事实与不确定性，不得偷偷加码');
  }

  if (!/^sidebar_position:\s*20$/m.test(text)) {
    errors.push('sidebar_position 应为 20');
  }

  for (const snippet of LESSON19_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留慢充角案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/scq=\{\{/.test(caseBlock)) {
    errors.push('CaseCompare 必须传入 scq（路径一问题引入）');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON19_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON19_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面|建议考虑一下|有三个理由|上新预约/.test(verbose)) {
    errors.push('啰嗦版宜同时暴露两条路径的典型毛病（方案当问题、有三个理由、考虑一下等）');
  }

  const constraintSnippet = LESSON19_FACT_SNIPPETS[5];
  if (verbose && !verbose.includes(constraintSnippet)) {
    errors.push('啰嗦版约束事实应与结构版、图解逐字相同');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON19_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与课文一致：「${title.slice(0, 20)}…」`);
    }
  }

  const structured = reasonTitles.filter((t) => LESSON19_REASON_TITLES.includes(t));
  if (structured.length === 3) {
    const idx = (t) => reasonTitles.indexOf(t);
    if (
      idx(LESSON19_REASON_TITLES[0]) > idx(LESSON19_REASON_TITLES[1])
      || idx(LESSON19_REASON_TITLES[1]) > idx(LESSON19_REASON_TITLES[2])
    ) {
      errors.push('结构版三条检查理由应按核对先后排列：检修与配电 → 试点与登记 → 意愿与联动');
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/路径一|问题引入|界定|SCQ|可执行/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明路径一（问题引入）');
  }
  if (!/路径二|检查成稿|分组|纵向|顺序|第\s*7|第\s*12|第\s*13/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明路径二（检查成稿）');
  }
  if (!/同一批事实|不确定/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/灭火器|压力表/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如灭火器压力表提醒）');
  }

  errors.push(...validateLesson19Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && /慢充角|非机动车棚慢充/.test(microBlock)) {
    errors.push('微练习不宜复用本课慢充角场景');
  }
  if (microBlock && /邻里共享冷柜|旧书漂流|四季布料角|共享雨具架|针线缝补角/.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/路径一|路径二|问题引入|检查成稿|界定|SCQ|分组|纵向/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先走路径一、再走路径二');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须全面|有三个理由|考虑一下/.test(optionA)) {
      errors.push('MicroExercise A 宜示范只走半条路径或结论仍过强');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本文要回答|不宜现在就宣布/.test(optionB)) {
      errors.push('MicroExercise B 宜体现问题引入与减弱结论');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON19_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第19课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-05"/.test(text) || !/^date:\s*2026-12-05$/m.test(text)) {
    errors.push('日期应为 2026-12-05（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l19 = roadmap.lessons?.find((l) => l.lesson === 19);
      const l20 = roadmap.lessons?.find((l) => l.lesson === 20);
      if (l19?.status === '尚未发布') {
        errors.push('路线图第 19 课发布后应去掉 status: 尚未发布');
      }
      if (!l19 || l19.title !== '应用：从问题引入写到检查成稿') {
        errors.push('路线图第 19 课标题应为「应用：从问题引入写到检查成稿」');
      }
      if (l20?.status === '尚未发布') {
        errors.push('路线图第 20 课发布后应去掉 status: 尚未发布');
      }
      if (!l20 || l20.title !== '间隔复习：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 20 课标题应为「间隔复习：先说结论、一个总观点、从上往下讲」');
      }
      const l21 = roadmap.lessons?.find((l) => l.lesson === 21);
      const l22 = roadmap.lessons?.find((l) => l.lesson === 22);
      if (l21?.status === '尚未发布') {
        errors.push('路线图第 21 课发布后应去掉 status: 尚未发布');
      }
      if (!l21 || l21.title !== '应用：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 21 课标题应为「应用：先说结论、一个总观点、从上往下讲」');
      }
      if (!l22 || l22.title !== '间隔复习：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 22 课「间隔复习：归纳和演绎两种常见推理方式」');
      }
      if (l22?.status === '尚未发布') {
        errors.push('路线图第 22 课发布后应去掉 status: 尚未发布');
      }
      const l23 = roadmap.lessons?.find((l) => l.lesson === 23);
      if (!l23 || l23.title !== '应用：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 23 课「应用：归纳和演绎两种常见推理方式」');
      }
      if (l23?.status === '尚未发布') {
        errors.push('路线图第 23 课发布后应去掉 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /慢充角|非机动车棚/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课慢充角场景');
  }

  if (caseBlock && /邻里共享冷柜|旧书漂流|共享雨具|电子琴练习/.test(caseBlock)) {
    errors.push('主案例不应复用前几课已用场景');
  }

  return errors;
}

/**
 * Lesson 19 diagram: revised draft after applying lesson 18 end-to-end paths.
 */
export function validateLesson19Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-19-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-19-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-19-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/11|8|9|问题引入|7|12|13|检查成稿|第\s*18|教学设计/.test(diagram.caption ?? '')) {
    errors.push('图注应点明按第18课问题引入与检查成稿端到端教学设计');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON19_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/核对先后|教学设计/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出按核对先后排列的教学设计');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列支撑（检查成稿分组）');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON19_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含慢充角案例六条事实（三组检查理由下）');
  }

  const diagramFactSnippets = LESSON19_FACT_SNIPPETS.filter(
    (_, i) => i >= 2 && i <= 7,
  );
  for (const snippet of diagramFactSnippets) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f4: 'r1',
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON20_FACT_SNIPPETS = [
  '共享窗台三年来邻居习惯把多出来的小盆栽放上去互换，读者大概知道这一背景。',
  '物业通知下周起（仍在本月内）要对本栋外墙做局部粉刷，脚手架好像会占到窗台下沿，还不确定具体遮挡几天。',
  '上个月已有两盆多肉被粉刷粉尘盖住，据说已清理，还不确定会不会再次发生。',
  '有邻居希望暂停上架，也有人说只要包一下盆面就能继续，群里两条意见好像还代表不了全体。',
  '窗台防潮垫去年换过，但边缘胶带好像有点翘，还不确定要不要趁停工一起修。',
  '联络人本周还要出差两天，可能只有周末能当面收登记表。',
  '电梯检修通知是物业另一条群公告里的事，与「本月互换台要不要暂停」不是同一个总观点。',
];

const LESSON20_CONCLUSION =
  '建议先向物业核对脚手架是否占用窗台、以及还不确定的预计遮挡天数，再决定本月是否先暂停把新盆栽放上共享窗台互换；核对完成前，不把「本月暂停」写成已经拍板的承诺。若核对后决定暂停，可等外墙粉刷结束后，由联络人在群里通知再恢复互换。其中「本月」是提议的观察与决定窗口，「粉刷结束后再恢复」是原创教学建议的恢复条件，二者都不是已确认必须执行的承诺。';

const LESSON20_ONE_LINER =
  '表达时按本系列教学设计串成一条顺序：先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。';

const LESSON20_RECAP_LESSON19 =
  '拿到一稿后，按第18课串好的端到端顺序去改写——先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。';

const LESSON20_CHECK_1 = '先把结论说清楚，再给出支撑这个结论的理由。';

const LESSON20_CHECK_2 = '一篇表达只立一个总观点，其余句子都要为它服务。';

const LESSON20_CHECK_3 = '表达时从顶端出发，一层一层往下讲，不要让读者自己去爬金字塔。';

const LESSON20_REASON_TITLES = [
  '理由一：物业通知下周起（仍在本月内）要对本栋外墙做局部粉刷，脚手架好像会占到窗台下沿，还不确定具体遮挡几天。',
  '理由二：上个月已有两盆多肉被粉刷粉尘盖住，据说已清理，还不确定会不会再次发生。',
];

const LESSON20_NON_SUPPORT_TITLE =
  '未用来支撑结论（事实仍保留「好像」「还不确定」「可能」等原样措辞）';

const LESSON20_SIDE_TITLE =
  '旁支：电梯检修公告（与互换台暂停不是同一总观点，本篇不绑进来）';

/**
 * Lesson 20 semantics: interval review chaining lessons 1 → 2 → 3.
 */
export function validateLesson20Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第20课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON20_RECAP_LESSON19)) {
    errors.push('上节回顾应与第19课 one_liner 逐字一致');
  }

  if (!/今天只练一件事|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：把第1、2、3课要点串成一条顺序');
  }

  if (!text.includes(LESSON20_CHECK_1)) {
    errors.push('三项要点第1课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON20_CHECK_2)) {
    errors.push('三项要点第2课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON20_CHECK_3)) {
    errors.push('三项要点第3课表述应与已上线课文逐字一致');
  }

  if (!/第\s*1\s*课/.test(text) || !/第\s*2\s*课/.test(text) || !/第\s*3\s*课/.test(text)) {
    errors.push('正文应分别点出第1、2、3课');
  }

  if (/scq=\{\{/i.test(text)) {
    errors.push('本课间隔复习不宜使用 CaseCompare 的 scq 属性（非 SCQ 复习）');
  }

  if (!/under a single point/i.test(text)) {
    errors.push('应转述官网首页 pyramid under a single point');
  }

  if (!/guide the reader down the pyramid/i.test(text)) {
    errors.push('应转述概念页 guide the reader down the pyramid');
  }

  if (!/organizing your ideas into a pyramid structure/i.test(text)) {
    errors.push('应转述教材页 organizing your ideas into a pyramid structure');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/pyramid structure/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍中的 pyramid structure');
  }

  if (!/教学设计/.test(text)) {
    errors.push('推荐串联顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明串联顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先做第\s*1|第\s*1\s*课.*结论|先说结论/.test(text)) {
    errors.push('正文应写明教学设计推荐顺序：先第1课先说结论');
  }
  if (!/第\s*2\s*课|总观点/.test(text)) {
    errors.push('正文应写明教学设计：第2课一个总观点');
  }
  if (!/第\s*3\s*课|从上往下/.test(text)) {
    errors.push('正文应写明教学设计：第3课从上往下讲');
  }

  if (!/第\s*21\s*课|应用：先说结论、一个总观点、从上往下讲/.test(text)) {
    errors.push('应预告第21课「应用：先说结论、一个总观点、从上往下讲」');
  }

  if (/identifying the question in your reader's mind/i.test(text)) {
    errors.push('本课来源不宜以 SCQ identifying the question 为主依据');
  }

  if (!/^sidebar_position:\s*21$/m.test(text)) {
    errors.push('sidebar_position 应为 21');
  }

  for (const snippet of LESSON20_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留窗沿盆栽互换台案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON20_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON20_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/想到什么说什么|改不改都行|你如果愿意/.test(verbose)) {
    errors.push('啰嗦版宜示范判断埋在后面或含糊收束');
  }

  const elevatorFact = LESSON20_FACT_SNIPPETS[6];
  if (verbose && !verbose.includes(elevatorFact)) {
    errors.push('啰嗦版宜含电梯检修事实（与互换台不同总观点，与结构版逐字相同）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON20_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (!reasonTitles.includes(LESSON20_NON_SUPPORT_TITLE)) {
    errors.push('结构版应标明未用来支撑结论的事实块');
  }
  if (!reasonTitles.includes(LESSON20_SIDE_TITLE)) {
    errors.push('结构版应标明电梯检修旁支块（不绑进互换台说明）');
  }
  if (!/未用来支撑结论/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明哪些事实未用来支撑结论');
  }

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第\s*1|先说结论/.test(compareNotesBlob) || !/第\s*2|总观点/.test(compareNotesBlob) || !/第\s*3|从上往下/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三步串联（先说结论、一个总观点、从上往下）');
  }

  if (!/门铃换电池|门铃/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如门铃换电池提醒）');
  }

  errors.push(...validateLesson20Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /窗沿盆栽|互换台|四季布料角|边角布料|布料角|樟木丸|电子琴|节次预约|邮政自取|光伏电站|图书馆周末|两段对班|工具屋|扫码柜|年会抽奖|捐步|消防演练|三楼会议室|工牌|慢充角|单车打气|旧书漂流|共享雨具|乒乓球拍|邻里共享冷柜/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/先说结论|总观点|从上往下|分层/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先说结论、一个总观点、从上往下分层');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/看着办|要不|堆|旁支|灭鼠/.test(optionA)) {
      errors.push('MicroExercise A 宜示范堆细节或含糊收束');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本周先暂停|先暂停|建议先向物业核对|核对完成前/.test(optionB)) {
      errors.push('MicroExercise B 宜先给清楚结论');
    }
    if (microBlock && /三条意见|三条群意见/.test(microBlock)) {
      errors.push('MicroExercise 题干与选项应写「两条意见」，不要写三条');
    }
    if (microBlock && /\bbait\b/i.test(microBlock)) {
      errors.push('MicroExercise 学习者正文不宜留未解释的 bait，应写灭鼠饵');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/灭鼠|旁支/.test(optionC) && !/只有/.test(microBlock)) {
      // C should be side topic only
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON20_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第20课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-06"/.test(text) || !/^date:\s*2026-12-06$/m.test(text)) {
    errors.push('日期应为 2026-12-06（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l20 = roadmap.lessons?.find((l) => l.lesson === 20);
      const l21 = roadmap.lessons?.find((l) => l.lesson === 21);
      if (l20?.status === '尚未发布') {
        errors.push('路线图第 20 课发布后应去掉 status: 尚未发布');
      }
      if (l20?.title !== '间隔复习：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 20 课标题应为「间隔复习：先说结论、一个总观点、从上往下讲」');
      }
      if (l21?.status === '尚未发布') {
        errors.push('路线图第 21 课发布后应去掉 status: 尚未发布');
      }
      if (!l21 || l21.title !== '应用：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 21 课标题应为「应用：先说结论、一个总观点、从上往下讲」');
      }
      const l22 = roadmap.lessons?.find((l) => l.lesson === 22);
      if (!l22 || l22.title !== '间隔复习：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 22 课「间隔复习：归纳和演绎两种常见推理方式」');
      }
      if (l22?.status === '尚未发布') {
        errors.push('路线图第 22 课发布后应去掉 status: 尚未发布');
      }
      const l23 = roadmap.lessons?.find((l) => l.lesson === 23);
      if (!l23 || l23.title !== '应用：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 23 课「应用：归纳和演绎两种常见推理方式」');
      }
      if (l23?.status === '尚未发布') {
        errors.push('路线图第 23 课发布后应去掉 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /窗沿盆栽|互换台/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课窗沿盆栽互换台场景');
  }

  return errors;
}

/**
 * Lesson 20 diagram: chained 1 → 2 → 3 interval review.
 */
export function validateLesson20Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-20-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-20-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-20-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/第\s*1|第\s*2|第\s*3|1.*2.*3|教学设计/.test(diagram.caption ?? '')) {
    errors.push('图注应点明按教学设计把第1、2、3课串起来的结构');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON20_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/结论|总观点|从上往下|教学设计/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出结论 → 一个总观点 → 从上往下的教学设计');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 4) {
    errors.push('图的中层应含两条内容理由、未用来支撑块与电梯旁支块');
  }

  for (let i = 0; i < LESSON20_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON20_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }
  const r3 = reasonItems.find((r) => r.id === 'r3');
  if (r3 && r3.text !== LESSON20_NON_SUPPORT_TITLE) {
    errors.push('图解 r3 应与未用来支撑结论块标题逐字一致');
  }
  const r4 = reasonItems.find((r) => r.id === 'r4');
  if (r4 && r4.text !== LESSON20_SIDE_TITLE) {
    errors.push('图解 r4 应与电梯旁支块标题逐字一致');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 7) {
    errors.push('图底层应含窗沿盆栽互换台案例七条事实（三组理由下）');
  }

  for (const snippet of LESSON20_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f2: 'r1',
    f3: 'r2',
    f1: 'r3',
    f4: 'r3',
    f5: 'r3',
    f6: 'r3',
    f7: 'r4',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON21_FACT_SNIPPETS = [
  '三年来邻居习惯每月在楼道张贴处交灭火毯自查表，读者大概知道这一背景。',
  '物业安排本周四起对三层楼道墙面粉刷，移动脚手架好像会占到登记表张贴处，还不确定具体占几天。',
  '上个月有两份登记表边角被粉刷飞沫沾湿，据说已晾干，还不确定本周粉刷时会不会再沾湿。',
  '有住户希望暂停收表，也有人说只要把表装袋就能继续，群里两条意见好像还代表不了全体。',
  '备用灭火毯收纳袋去年补过一次，但拉链好像有点涩，还不确定要不要趁粉刷停工一起换。',
  '联络人本周还要出差两天，可能只有周末能当面收表。',
  '地下车库洗地机错峰运行通知是物业另一条群公告里的事，与「本周自查表要不要暂停收」不是同一个总观点。',
  '对了记得给公告栏磁条除尘，物业还没说具体时间。',
];

const LESSON21_CONCLUSION =
  '建议先向物业核对脚手架是否占用登记表张贴处、以及还不确定的预计占用天数，再决定本周是否先暂停收住户送来的灭火毯自查表；核对完成前，不把「本周暂停」写成已经拍板的承诺。若核对后决定暂停，可等楼道粉刷结束后，由联络人在群里通知再恢复收表。其中「本周」是提议的观察与决定窗口，「粉刷结束后再恢复」是原创教学建议的恢复条件，二者都不是已确认必须执行的承诺。';

const LESSON21_ONE_LINER =
  '拿到一稿后，按第20课串好的表达顺序去改写——先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。';

const LESSON21_RECAP_LESSON20 =
  '第20课把第1、2、3课要点按教学设计串成表达时可走的一条顺序：先说结论，全篇只服务一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。';

const LESSON21_REASON_TITLES = [
  '理由一：物业安排本周四起对三层楼道墙面粉刷，移动脚手架好像会占到登记表张贴处，还不确定具体占几天。',
  '理由二：上个月有两份登记表边角被粉刷飞沫沾湿，据说已晾干，还不确定本周粉刷时会不会再沾湿。',
];

const LESSON21_NON_SUPPORT_TITLE =
  '未用来支撑结论（事实仍保留「好像」「还不确定」「可能」等原样措辞）';

const LESSON21_SIDE_TITLE =
  '旁支：地下车库洗地机错峰公告与公告栏磁条除尘（与本周收表暂停不是同一总观点，本篇不绑进来）';

const LESSON21_MAGNET_SNIPPET = '对了记得给公告栏磁条除尘，物业还没说具体时间。';

/**
 * Lesson 21 semantics: apply chained lessons 1 → 2 → 3 to revise a flawed draft.
 */
export function validateLesson21Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第21课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON21_RECAP_LESSON20)) {
    errors.push('上节回顾应与规定的第20课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改出一稿|改一稿/.test(text)) {
    errors.push('应写明本节是应用练习：把第20课串联顺序应用到草稿上改稿');
  }

  if (!text.includes(LESSON20_CHECK_1)) {
    errors.push('三项要点第1课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON20_CHECK_2)) {
    errors.push('三项要点第2课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON20_CHECK_3)) {
    errors.push('三项要点第3课表述应与已上线课文逐字一致');
  }

  if (!/第\s*1\s*课/.test(text) || !/第\s*2\s*课/.test(text) || !/第\s*3\s*课/.test(text)) {
    errors.push('正文应分别点出第1、2、3课');
  }

  if (/scq=\{\{/i.test(text)) {
    errors.push('本课应用改稿不宜使用 CaseCompare 的 scq 属性');
  }

  if (!/under a single point/i.test(text)) {
    errors.push('应转述官网首页 pyramid under a single point');
  }

  if (!/guide the reader down the pyramid/i.test(text)) {
    errors.push('应转述概念页 guide the reader down the pyramid');
  }

  if (!/organizing your ideas into a pyramid structure/i.test(text)) {
    errors.push('应转述教材页 organizing your ideas into a pyramid structure');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/pyramid structure/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍中的 pyramid structure');
  }

  if (!/教学设计/.test(text)) {
    errors.push('应用步骤应标明为教学设计，不是原书固定流程');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明串联顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先做第\s*1|第\s*1\s*课.*结论|先说结论/.test(text)) {
    errors.push('正文应写明教学设计应用：先第1课先说结论');
  }
  if (!/第\s*2\s*课|总观点/.test(text)) {
    errors.push('正文应写明教学设计：第2课一个总观点');
  }
  if (!/第\s*3\s*课|从上往下/.test(text)) {
    errors.push('正文应写明教学设计：第3课从上往下讲');
  }

  if (!/改哪里|改稿/.test(text)) {
    errors.push('正文应让读者看见改稿过程（如改哪里、按三步改写）');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/第\s*22\s*课|间隔复习：归纳和演绎两种常见推理方式/.test(text)) {
    errors.push('应预告第22课「间隔复习：归纳和演绎两种常见推理方式」');
  }

  if (!/^sidebar_position:\s*22$/m.test(text)) {
    errors.push('sidebar_position 应为 22');
  }

  for (const snippet of LESSON21_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留灭火毯登记案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON21_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON21_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/想到什么说什么|改不改都行|全部停收/.test(verbose)) {
    errors.push('啰嗦版宜示范判断埋在后面、含糊收束或口气过强');
  }

  const washerFact = LESSON21_FACT_SNIPPETS[6];
  if (verbose && !verbose.includes(washerFact)) {
    errors.push('啰嗦版宜含洗地机错峰事实（与收表暂停不同总观点，与结构版逐字相同）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON21_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (!reasonTitles.includes(LESSON21_NON_SUPPORT_TITLE)) {
    errors.push('结构版应标明未用来支撑结论的事实块');
  }
  if (!reasonTitles.includes(LESSON21_SIDE_TITLE)) {
    errors.push('结构版应标明洗地机旁支块（不绑进收表说明）');
  }
  if (!/未用来支撑结论/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明哪些事实未用来支撑结论');
  }

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第\s*1|先说结论/.test(compareNotesBlob) || !/第\s*2|总观点/.test(compareNotesBlob) || !/第\s*3|从上往下/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三步串联改稿（先说结论、一个总观点、从上往下）');
  }

  if (verbose && !verbose.includes(LESSON21_MAGNET_SNIPPET)) {
    errors.push('啰嗦版宜含公告栏磁条除尘旁支（与结构版旁支事实逐字相同）');
  }
  const sideBlock = caseBlock.includes(LESSON21_SIDE_TITLE)
    ? caseBlock.slice(caseBlock.indexOf(LESSON21_SIDE_TITLE))
    : '';
  if (sideBlock && !sideBlock.includes(LESSON21_MAGNET_SNIPPET)) {
    errors.push('结构版旁支块应含磁条除尘事实（与啰嗦版逐字相同）');
  }

  if (/理由一：先说结论|理由二：一个总观点|理由三：从上往下/.test(text)) {
    errors.push('不宜把课名写成并列理由标题');
  }

  errors.push(...validateLesson21Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /窗沿盆栽|互换台|四季布料角|边角布料|布料角|樟木丸|电子琴|节次预约|邮政自取|光伏电站|图书馆周末|两段对班|工具屋|扫码柜|年会抽奖|捐步|消防演练|三楼会议室|工牌|慢充角|单车打气|旧书漂流|共享雨具|乒乓球拍|邻里共享冷柜|灭火毯抽查|灭火毯自查|信箱玻璃|单元门信箱/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/先说结论|总观点|从上往下|分层/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先说结论、一个总观点、从上往下分层');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/看着办|要不|堆|旁支|空调滤网/.test(optionA)) {
      errors.push('MicroExercise A 宜示范堆细节或含糊收束');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本周先暂停|先暂停|建议先向物业核对|核对完成前/.test(optionB)) {
      errors.push('MicroExercise B 宜先给清楚结论');
    }
    if (microBlock && /三条意见|三条群意见/.test(microBlock)) {
      errors.push('MicroExercise 题干与选项应写「两条意见」，不要写三条');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON21_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第21课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-07"/.test(text) || !/^date:\s*2026-12-07$/m.test(text)) {
    errors.push('日期应为 2026-12-07（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l21 = roadmap.lessons?.find((l) => l.lesson === 21);
      const l22 = roadmap.lessons?.find((l) => l.lesson === 22);
      if (l21?.status === '尚未发布') {
        errors.push('路线图第 21 课发布后应去掉 status: 尚未发布');
      }
      if (l21?.title !== '应用：先说结论、一个总观点、从上往下讲') {
        errors.push('路线图第 21 课标题应为「应用：先说结论、一个总观点、从上往下讲」');
      }
      if (!l22 || l22.title !== '间隔复习：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 22 课「间隔复习：归纳和演绎两种常见推理方式」');
      }
      if (l22?.status === '尚未发布') {
        errors.push('路线图第 22 课发布后应去掉 status: 尚未发布');
      }
      const l23 = roadmap.lessons?.find((l) => l.lesson === 23);
      if (!l23 || l23.title !== '应用：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 23 课「应用：归纳和演绎两种常见推理方式」');
      }
      if (l23?.status === '尚未发布') {
        errors.push('路线图第 23 课发布后应去掉 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /灭火毯抽查|灭火毯自查/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课灭火毯登记场景');
  }

  return errors;
}

/**
 * Lesson 21 diagram: revised draft after applying chained 1 → 2 → 3.
 */
export function validateLesson21Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-21-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-21-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-21-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/第\s*1|第\s*2|第\s*3|1.*2.*3|教学设计|改稿|三步/.test(diagram.caption ?? '')) {
    errors.push('图注应点明按教学设计把第1、2、3课三步串联改稿后的结构');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON21_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/结论|总观点|从上往下|教学设计/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出结论 → 一个总观点 → 从上往下的教学设计');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 4) {
    errors.push('图的中层应含两条内容理由、未用来支撑块与洗地机旁支块');
  }

  for (let i = 0; i < LESSON21_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON21_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }
  const r3 = reasonItems.find((r) => r.id === 'r3');
  if (r3 && r3.text !== LESSON21_NON_SUPPORT_TITLE) {
    errors.push('图解 r3 应与未用来支撑结论块标题逐字一致');
  }
  const r4 = reasonItems.find((r) => r.id === 'r4');
  if (r4 && r4.text !== LESSON21_SIDE_TITLE) {
    errors.push('图解 r4 应与洗地机旁支块标题逐字一致');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含灭火毯登记案例八条事实（三组理由下）');
  }

  for (const snippet of LESSON21_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f2: 'r1',
    f3: 'r2',
    f1: 'r3',
    f4: 'r3',
    f5: 'r3',
    f6: 'r3',
    f7: 'r4',
    f8: 'r4',
  };
  const r4Facts = facts.filter((f) => f.supports === 'r4');
  if (!r4Facts.some((f) => f.text === LESSON21_MAGNET_SNIPPET)) {
    errors.push('图底层旁支（r4）应含磁条除尘事实（与结构版旁支逐字相同）');
  }
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON22_RECAP_LESSON21 =
  '第21课把第20课串好的表达顺序（先说结论、一个总观点、从上往下讲）用到一篇毛病草稿上改稿；改完仍用原事实与原有不确定性。';

const LESSON22_ONE_LINER =
  '间隔回顾第10课：辨认你在用归纳（同类理由并列）还是演绎（前句引出后句成链），别把演绎链伪装成三条并列理由；事实与原有不确定性保持原样。';

const LESSON22_CHECK_1 =
  '**归纳**：若干同一类、回答同一问题的理由或事实，共同支撑一个总结观点；各点是**并列**关系，不是「因此」引出下一步。';

const LESSON22_CHECK_2 =
  '**演绎**：前一句引出后一句（因为 A，又因为 B，所以 C）；各点是**推演步骤**，不是同一类的并列项。';

const LESSON22_CHECK_3 =
  '两种都常见、都合法。本课帮读者辨认自己正在用哪一种，并避免把演绎链条伪装成三条并列「理由」。';

const LESSON22_CONCLUSION =
  '在门禁签到与内网借阅页联动好像还没打通、群里两条意见好像还代表不了全体、联络人本周出差可能只有周五下午能当面答疑前，不宜现在就宣布全面取消纸本、强制只走电子登记；应先向信息组核对内网借阅登记页面能否先并行试运行、与门禁签到好像还没打通的联动情况；可行后再开始并行试运行，并以两周（原创教学建议期限，自试点实际开始后计）采集漏登与答疑负荷数据，再拍板是否扩大电子登记范围。';

const LESSON22_REASON_TITLES = [
  '归纳·纸本惯例与系统联动：三年纸本签字惯例与内网借阅页、门禁签到联动好像还没打通并存，试点条件尚待核对。',
  '归纳·漏登记录与意见样本：上月漏登个案与两条群意见同属尚不足以宣布全面强制上线的依据。',
  '归纳·现场答疑与设备条件：出差日程、周五答疑窗口与扫描仪接口松动同属试点前尚待核对的现场条件。',
];

const LESSON22_SIDE_TITLE =
  '旁支：隔壁档案室温湿度巡检表与资料室门帘除尘（与本学期借阅登记试点不是同一总观点，本篇不绑进来）';

const LESSON22_CURTAIN_SNIPPET = '对了记得给资料室门帘轨道除尘，行政还没说具体时间。';

const LESSON22_FACT_SNIPPETS = [
  '三年来同事习惯在资料室门口纸本登记簿上签字借阅，读者大概知道这一惯例。',
  '本学期信息组提到可以试用部门内网上的借阅登记页面，但与门禁签到好像还没打通，还不确定能否自动记名。',
  '上个月有两本制度汇编借出后忘记在纸本上补登，据说已在月底盘点时发现，还不确定电子登记能否减少遗漏。',
  '有同事希望尽快全面改线上，也有人说纸本更顺手、先并行试运行就好，群里两条意见好像还代表不了全体。',
  '资料室扫描仪去年换过线材，但接口好像偶尔松动，还不确定扫描附件要不要绑进电子流程。',
  '联络人本周还要出差三天，可能只有周五下午能在资料室当面答疑。',
  '隔壁档案室的温湿度巡检表换新格式是另一条行政通知，与「本学期借阅登记要不要先上线电子登记」不是同一个总观点。',
  LESSON22_CURTAIN_SNIPPET,
];

/**
 * Lesson 22 semantics: interval review of lesson 10 induction vs deduction.
 */
export function validateLesson22Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第22课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON22_RECAP_LESSON21)) {
    errors.push('上节回顾应与规定的第21课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第10课辨认归纳与演绎');
  }

  if (!/间隔回顾第\s*10|回顾第\s*10\s*课/.test(text)) {
    errors.push('应点明间隔回顾第10课');
  }

  if (!text.includes(LESSON22_CHECK_1)) {
    errors.push('归纳要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON22_CHECK_2)) {
    errors.push('演绎要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON22_CHECK_3)) {
    errors.push('应写明两种推理都常见、都合法，并帮读者辨认');
  }

  if (!/第\s*10\s*课/.test(text)) {
    errors.push('正文应点出第10课');
  }

  if (/本课已(经)?讲完.*问题想清楚|今天教完.*回头检查|展开讲授.*界定问题/.test(text)) {
    errors.push('不要把第11–12课主题写成本课已教完或展开讲授');
  }

  if (!/deduction and induction|Deduction and induction/i.test(text)) {
    errors.push('应引用 Pearson 公开介绍或目录中 deduction and induction 表述');
  }

  if (!/explains the difference between deduction and induction/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍 explains the difference between deduction and induction');
  }

  if (!/相似的低层事实收成一组|相似低层事实|相似.*事实收成一组/.test(text)) {
    errors.push('应点明官网概念页与归纳思路的衔接');
  }

  if (!/课程页.*并未|未单独列出.*归纳/.test(text)) {
    errors.push('应说明课程页未单独列出归纳与演绎条目，不宜据课程页下定义');
  }

  if (!/教学设计/.test(text)) {
    errors.push('展开辨认说明时应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明间隔复习顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/第\s*23\s*课|应用：归纳和演绎两种常见推理方式/.test(text)) {
    errors.push('应预告第23课「应用：归纳和演绎两种常见推理方式」');
  }

  if (/改出一稿|改哪里.*改稿|三步串联改稿/.test(text) && !/不展开应用课|不写第\s*23\s*课步骤/.test(text)) {
    errors.push('间隔复习课不宜展开应用课改稿步骤');
  }

  if (!/^sidebar_position:\s*23$/m.test(text)) {
    errors.push('sidebar_position 应为 23');
  }

  for (const snippet of LESSON22_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留资料室登记案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON22_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON22_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/理由一|理由二|理由三/.test(verbose)) {
    errors.push('啰嗦版宜把演绎链伪装成理由一、二、三');
  }
  if (verbose && !/所以|因此/.test(verbose)) {
    errors.push('啰嗦版宜用所以/因此串联伪装并列的推演');
  }
  if (verbose && !/立即全面上线|必须全面上线/.test(verbose)) {
    errors.push('啰嗦版宜示范把尚未核实前提推成过强结论');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/推理关系|归纳.*演绎|演绎.*归纳/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 或正文应点明差别在推理关系（归纳并列 vs 演绎成链）');
  }

  if (!/伪装|推演步骤|理由一/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版把演绎步骤伪装成并列理由');
  }

  if (!/演绎链|若改写成.*演绎|改写成.*演绎/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明同一批事实可改写成演绎链的对照');
  }

  if (!/温湿度|巡检/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如温湿度巡检提醒）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON22_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (!reasonTitles.includes(LESSON22_SIDE_TITLE)) {
    errors.push('结构版应标明温湿度与门帘除尘旁支块');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const inductionReasons = reasonTitles.filter((t) => /^归纳·/.test(t));
  if (inductionReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条归纳式并列理由');
  }

  if (verbose && !verbose.includes(LESSON22_CURTAIN_SNIPPET)) {
    errors.push('啰嗦版宜含门帘除尘旁支（与结构版旁支事实逐字相同）');
  }

  if (
    structuredConclusion
    && /两周/.test(structuredConclusion)
    && !/原创教学|实际开始后/.test(structuredConclusion)
  ) {
    errors.push('顶端「两周」等试点期限应标明为原创教学建议（且宜说明自试点实际开始后计）');
  }

  if (/晨间短讯|六点半|灭火毯|窗沿盆栽|轮椅坡道/.test(text)) {
    errors.push('本课案例不宜重复第10课或近几课已用场景');
  }

  errors.push(...validateLesson22Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /资料室借阅|内网借阅登记|晨间短讯|六点半|灭火毯|窗沿盆栽|轮椅坡道|共享表格跟客户/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/归纳|演绎|并列/.test(optionB)) {
      errors.push('MicroExercise B 应辨认归纳并列或点出演绎对照');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/理由一|理由二|因此/.test(optionA)) {
      errors.push('MicroExercise A 宜体现假并列的演绎链');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/归纳|演绎|并列/.test(explanation)) {
      errors.push('MicroExercise 解析应点明归纳与演绎差别');
    }
    if (explanation && !/过强|写得过强|A/.test(explanation)) {
      errors.push('MicroExercise 解析应点明 A 把演绎链假装成并列且结论过强');
    }
    if (microBlock && /三条意见|三条群意见/.test(microBlock)) {
      errors.push('MicroExercise 题干与选项应写「两条意见」，不要写三条');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON22_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第22课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-08"/.test(text) || !/^date:\s*2026-12-08$/m.test(text)) {
    errors.push('日期应为 2026-12-08（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l22 = roadmap.lessons?.find((l) => l.lesson === 22);
      const l23 = roadmap.lessons?.find((l) => l.lesson === 23);
      if (l22?.status === '尚未发布') {
        errors.push('路线图第 22 课发布后应去掉 status: 尚未发布');
      }
      if (l22?.title !== '间隔复习：归纳和演绎两种常见推理方式') {
        errors.push('路线图第 22 课标题应为「间隔复习：归纳和演绎两种常见推理方式」');
      }
      if (!l23 || l23.title !== '应用：归纳和演绎两种常见推理方式') {
        errors.push('路线图应有第 23 课「应用：归纳和演绎两种常见推理方式」');
      }
      if (l23?.status === '尚未发布') {
        errors.push('路线图第 23 课发布后应去掉 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /资料室借阅登记|部门内部资料室/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课资料室登记场景');
  }

  if (!/第\s*11\s*课|不适用|不代替/.test(text)) {
    errors.push('适用边界应提及本课不代替第10课及第11课以后步骤');
  }

  return errors;
}

/**
 * Lesson 22 diagram: interval review — parallel induction reasons; facts align.
 */
export function validateLesson22Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-22-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-22-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-22-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/归纳|演绎|间隔复习/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔复习辨认归纳与演绎');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON22_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/归纳|并列/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点明归纳并列理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 4) {
    errors.push('图的中层应含三条归纳式并列理由与一条旁支块');
  }

  for (let i = 0; i < LESSON22_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON22_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }
  const r4 = reasonItems.find((r) => r.id === 'r4');
  if (r4 && r4.text !== LESSON22_SIDE_TITLE) {
    errors.push('图解 r4 应与旁支块标题逐字一致');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含资料室登记案例八条事实（含旁支两条）');
  }

  for (const snippet of LESSON22_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
    f7: 'r4',
    f8: 'r4',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  const r4Facts = facts.filter((f) => f.supports === 'r4');
  if (r1Facts.length !== 2 || r2Facts.length !== 2 || r3Facts.length !== 2) {
    errors.push('每组归纳理由下应各挂两条事实，且 facts 顺序与理由层一致');
  }
  if (r4Facts.length !== 2) {
    errors.push('旁支块 r4 下应挂两条旁支事实');
  }
  if (!r4Facts.some((f) => f.text === LESSON22_CURTAIN_SNIPPET)) {
    errors.push('图底层旁支（r4）应含门帘除尘事实（与结构版旁支逐字相同）');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON23_RECAP_LESSON22 =
  '第22课间隔回顾第10课，辨认归纳（同类理由并列）与演绎（前句引出后句成链），并避免把演绎链伪装成三条并列理由；事实与原有不确定性保持原样。';

const LESSON23_ONE_LINER =
  '拿到一稿后，先辨认草稿里的「理由一、二、三」是同类并列（归纳）还是前句引出后句的推演（演绎），再把伪装成并列的演绎链改成真正并列的归纳理由，并把过强结论减弱到与事实相称；改完仍用原事实与原有不确定性。';

const LESSON23_CHECK_1 =
  '**归纳**：若干同一类、回答同一问题的理由或事实，共同支撑一个总结观点；各点是**并列**关系，不是「因此」引出下一步。';

const LESSON23_CHECK_2 =
  '**演绎**：前一句引出后一句（因为 A，又因为 B，所以 C）；各点是**推演步骤**，不是同一类的并列项。';

const LESSON23_CHECK_3 =
  '两种都常见、都合法。本课帮读者辨认自己正在用哪一种，并避免把演绎链条伪装成三条并列「理由」。';

const LESSON23_CONCLUSION =
  '实验室门禁刷卡与耳机柜扫码登记联动好像还没打通、教研群里两条意见好像还代表不了全体、管理员下周外出培训可能只有周四下午能当面答疑；在这些情况核对清楚之前，不宜现在就宣布全面取消纸本签字、强制只走扫码登记；应先向设备组核对耳机柜门上的扫码登记能否先并行试用、与实验室门禁刷卡好像还没打通的联动情况；可行后再开始并行试用，并以两周（原创教学建议期限，自试用实际开始后计）采集漏记与答疑负荷数据，再拍板是否扩大扫码登记范围。';

const LESSON23_REASON_TITLES = [
  '归纳·纸本惯例与系统联动：三年纸质签字惯例与耳机柜扫码登记、实验室门禁刷卡联动好像还没打通并存，试用条件尚待核对。',
  '归纳·漏记与意见样本：上月漏记个案与两条群意见同属尚不足以宣布全面强制改扫码的依据。',
  '归纳·现场答疑与设备条件：外出培训、周四答疑窗口与锁舌弹不回去同属试用前尚待核对的现场条件。',
];

const LESSON23_SIDE_TITLE =
  '旁支：隔壁琴房温湿度记录本与耳机柜玻璃门擦灰（与耳机借还扫码试用不是同一总观点，本篇不绑进来）';

const LESSON23_GLASS_SNIPPET = '对了记得给耳机柜玻璃门擦灰，后勤还没说具体时间。';

const LESSON23_FACT_SNIPPETS = [
  '三年来师生习惯在耳机柜前的纸质签字本上登记借还，读者大概知道这一惯例。',
  '本学期设备组提到可以试用耳机柜门上的扫码登记，但与实验室门禁刷卡好像还没打通，还不确定能否自动对上借用人。',
  '上个月有两副耳机归还后忘记在纸本上划掉，据说已在周五盘点时发现，还不确定扫码登记能否减少漏记。',
  '有老师希望尽快全面改扫码，也有人说纸本更顺手、先并行试用就好，教研群里两条意见好像还代表不了全体。',
  '耳机柜锁芯去年换过一次，但锁舌好像偶尔弹不回去，还不确定扫码要不要绑进开锁流程。',
  '管理员下周有两天外出培训，可能只有周四下午能在实验室当面答疑。',
  '隔壁琴房的温湿度记录本换新封面是另一条教务通知，与「耳机借还要不要先并行试用柜门扫码登记」不是同一个总观点。',
  LESSON23_GLASS_SNIPPET,
];

/**
 * Lesson 23 semantics: apply induction vs deduction recognition to a flawed draft.
 */
export function validateLesson23Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第23课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON23_RECAP_LESSON22) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第22课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改出一稿|改一稿/.test(text)) {
    errors.push('应写明本节是应用练习：把第22课辨认归纳与演绎用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不整篇重讲第\s*10\s*课和第\s*22\s*课|不整篇重讲第10课和第22课/.test(text)) {
    errors.push('应写明不整篇重讲第10课和第22课');
  }

  if (!text.includes(LESSON23_CHECK_1)) {
    errors.push('归纳要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON23_CHECK_2)) {
    errors.push('演绎要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON23_CHECK_3)) {
    errors.push('应写明两种推理都常见、都合法，并帮读者辨认');
  }

  if (!/第\s*10\s*课/.test(text) || !/第\s*22\s*课/.test(text)) {
    errors.push('正文应点出第10课与第22课');
  }

  if (!/deduction and induction|Deduction and induction/i.test(text)) {
    errors.push('应引用 Pearson 公开介绍或目录中 deduction and induction 表述');
  }

  if (!/explains the difference between deduction and induction/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍 explains the difference between deduction and induction');
  }

  if (!/相似的低层事实收成一组|相似低层事实|相似.*事实收成一组|Grouping together low-level facts/i.test(text)) {
    errors.push('应点明官网概念页与归纳思路的衔接');
  }

  if (!/课程页.*并未|未单独列出.*归纳/.test(text)) {
    errors.push('应说明课程页未单独列出归纳与演绎条目，不宜据课程页下定义');
  }

  if (!/教学设计/.test(text)) {
    errors.push('应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用三步是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/第一步.*辨认|辨认.*理由一/.test(text)) {
    errors.push('正文应写明教学设计第一步：辨认演绎链被标成并列理由');
  }
  if (!/第二步.*改写|改写关系/.test(text)) {
    errors.push('正文应写明教学设计第二步：改写为真正并列的归纳理由');
  }
  if (!/第三步|核对结论|过强结论/.test(text)) {
    errors.push('正文应写明教学设计第三步：核对结论强度与旁支');
  }

  if (!/改哪里|改稿/.test(text)) {
    errors.push('正文应让读者看见改稿过程（如改哪里、按三步改写）');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (/第\s*24\s*课/.test(text)) {
    errors.push('本课衔接不宜点名第24课标题');
  }

  if (!/^sidebar_position:\s*24$/m.test(text)) {
    errors.push('sidebar_position 应为 24');
  }

  for (const snippet of LESSON23_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留耳机柜案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON23_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON23_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/理由一|理由二|理由三/.test(verbose)) {
    errors.push('啰嗦版宜把演绎链伪装成理由一、二、三');
  }
  if (verbose && !/所以|因此/.test(verbose)) {
    errors.push('啰嗦版宜用所以/因此串联伪装并列的推演');
  }
  if (verbose && !/必须全面改扫码|应该立即全面改扫码/.test(verbose)) {
    errors.push('啰嗦版宜示范把尚未核实前提推成过强结论');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第一步.*辨认|辨认/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第一步（辨认）改了什么');
  }
  if (!/第二步|改写关系|归纳/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第二步（改写关系）改了什么');
  }
  if (!/第三步|过强|旁支/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第三步（核对强度与旁支）改了什么');
  }

  if (!/伪装|推演步骤|理由一/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版把演绎步骤伪装成并列理由');
  }

  if (!/演绎链|若改写成.*演绎|改写成.*演绎|写成演绎/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明同一批事实可改写成演绎链的对照');
  }

  if (!/琴房|温湿度/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如琴房温湿度提醒）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON23_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (!reasonTitles.includes(LESSON23_SIDE_TITLE)) {
    errors.push('结构版应标明琴房温湿度与玻璃门擦灰旁支块');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const inductionReasons = reasonTitles.filter((t) => /^归纳·/.test(t));
  if (inductionReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条归纳式并列理由');
  }

  if (verbose && !verbose.includes(LESSON23_GLASS_SNIPPET)) {
    errors.push('啰嗦版宜含玻璃门擦灰旁支（与结构版旁支事实逐字相同）');
  }

  if (
    structuredConclusion
    && /两周/.test(structuredConclusion)
    && !/原创教学|实际开始后/.test(structuredConclusion)
  ) {
    errors.push('顶端「两周」等试用期限应标明为原创教学建议（且宜说明自试用实际开始后计）');
  }

  if (/资料室借阅|内网借阅|门禁签到与内网|晨间短讯|灭火毯|晾晒区|慢充角|旧书漂流|冷柜|窗沿盆栽|信箱玻璃|轮椅坡道/.test(text)) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson23Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /语音实验室耳机|耳机柜|资料室借阅|内网借阅|晨间短讯|灭火毯|晾晒区|慢充角|旧书漂流|冷柜|窗沿盆栽|信箱玻璃|轮椅坡道|共享表格跟客户/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/归纳|并列/.test(optionB)) {
      errors.push('MicroExercise B 应改成真正并列的归纳理由');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/理由一|理由二|因此/.test(optionA)) {
      errors.push('MicroExercise A 宜体现假并列的演绎链');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/归纳|演绎|并列/.test(explanation)) {
      errors.push('MicroExercise 解析应点明归纳与演绎差别');
    }
    if (explanation && !/过强|写得过强|A/.test(explanation)) {
      errors.push('MicroExercise 解析应点明 A 把演绎链假装成并列且结论过强');
    }
    if (microBlock && /三条意见|三条群意见/.test(microBlock)) {
      errors.push('MicroExercise 题干与选项应写「两条意见」，不要写三条');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON23_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第23课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-09"/.test(text) || !/^date:\s*2026-12-09$/m.test(text)) {
    errors.push('日期应为 2026-12-09（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l23 = roadmap.lessons?.find((l) => l.lesson === 23);
      if (l23?.status === '尚未发布') {
        errors.push('路线图第 23 课发布后应去掉 status: 尚未发布');
      }
      if (l23?.title !== '应用：归纳和演绎两种常见推理方式') {
        errors.push('路线图第 23 课标题应为「应用：归纳和演绎两种常见推理方式」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  const bannedMainInMicro = /语音实验室耳机柜|耳机柜借还/.test(microBlock);
  if (bannedMainInMicro) {
    errors.push('微练习不宜复用本课耳机柜场景');
  }

  if (!/不适用|不代替/.test(text)) {
    errors.push('适用边界应提及本课不代替第10课、第22课分项练习');
  }

  return errors;
}

/**
 * Lesson 23 diagram: apply recognition — parallel induction reasons; facts align.
 */
export function validateLesson23Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-23-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-23-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-23-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/归纳|演绎|应用/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用课辨认归纳与演绎并改稿');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON23_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/归纳|并列/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点明归纳并列理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 4) {
    errors.push('图的中层应含三条归纳式并列理由与一条旁支块');
  }

  for (let i = 0; i < LESSON23_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON23_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }
  const r4 = reasonItems.find((r) => r.id === 'r4');
  if (r4 && r4.text !== LESSON23_SIDE_TITLE) {
    errors.push('图解 r4 应与旁支块标题逐字一致');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含耳机柜案例八条事实（含旁支两条）');
  }

  for (const snippet of LESSON23_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
    f7: 'r4',
    f8: 'r4',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  const r4Facts = facts.filter((f) => f.supports === 'r4');
  if (r1Facts.length !== 2 || r2Facts.length !== 2 || r3Facts.length !== 2) {
    errors.push('每组归纳理由下应各挂两条事实，且 facts 顺序与理由层一致');
  }
  if (r4Facts.length !== 2) {
    errors.push('旁支块 r4 下应挂两条旁支事实');
  }
  if (!r4Facts.some((f) => f.text === LESSON23_GLASS_SNIPPET)) {
    errors.push('图底层旁支（r4）应含玻璃门擦灰事实（与结构版旁支逐字相同）');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON24_RECAP_LESSON23 =
  '第23课把第22课辨认归纳与演绎用到毛病草稿上，按辨认、改写关系、核对强度三步改稿；事实与不确定性措辞保持原样。';

const LESSON24_ONE_LINER =
  '间隔回顾第 5、6 课：先把相似的低层事实收成一组，再从每组抽出与事实强度相称的见解；别把组别或个数当成见解，事实与原有不确定性保持原样。';

const LESSON24_CHECK_5 = '先把同类的事实收在一起，不要把不同种类的事实混成一堆。';

const LESSON24_CHECK_6 =
  '看到一组事实的相似点之后，再抽出它们共同说明的见解；不要只把事实罗列完就停住，也不要把见解说得比事实更满。';

const LESSON24_CONCLUSION =
  '近两场雨天借还好像偏紧、单元门口空位与物业登记规则还不确定、群里两句意见好像还代表不了全体、管理员这周只有周三晚上能集中回复；在这些情况核对清楚之前，不宜现在就宣布必须在单元门口加共享雨伞补给点；可先向物业核对门口一角能否摆放补给设施并是否符合楼道物品登记要求，再观察一两个雨天（原创教学建议观察期）的借还情况后一起定是否增设。';

const LESSON24_INSIGHT_TITLES = [
  '使用与天气：近两场雨天借还好像偏紧，还不确定是否说明必须在门口增设补给点。',
  '门口空位与物业许可：空位与登记规则都还不确定，门口摆设条件尚待向物业核对。',
  '住户意见与回复窗口：两句群意见好像还代表不了全体，且本周集中回复窗口有限，尚不足以直接拍板门口增设。',
];

const LESSON24_SIDE_TITLE =
  '旁支：电梯保养通知与公摊电费提醒（与门口共享雨伞补给点不是同一判断，本篇不绑进来）';

const LESSON24_ELECTRIC_SNIPPET = '对了记得交本季度公摊电费，截止日期行政还没最终公布。';

const LESSON24_FACT_SNIPPETS = [
  '三年来大家在单元大堂的共享雨伞架上借还，邻居大概熟悉这一安排。',
  '上个雨天和再前一个雨天，雨伞好像借空得较快，还不确定是不是每次雨天都会这样。',
  '单元门口靠墙一角好像能放下一个小补给架，还不确定物业是否允许占用。',
  '物业上次说楼道物品摆放要登记，还不确定门口一角算不算楼道物品。',
  '有住户希望雨天在门口加补给，也有人说大堂够用、门口别占道，群里两句意见好像还代表不了全体。',
  '管理员这周只有周三晚上能在群里集中回复提问。',
  '物业发布了下周电梯例行保养时间通知，与「要不要在单元门口加共享雨伞补给点」不是同一判断。',
  LESSON24_ELECTRIC_SNIPPET,
];

/**
 * Lesson 24 semantics: interval review chaining lessons 5 → 6 (group then insight).
 */
export function validateLesson24Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第24课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON24_RECAP_LESSON23) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第23课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：把第5、6课要点串成一条顺序');
  }

  if (!text.includes(LESSON24_CHECK_5)) {
    errors.push('两项要点第5课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON24_CHECK_6)) {
    errors.push('两项要点第6课表述应与已上线课文逐字一致');
  }

  if (!/第\s*5\s*课/.test(text) || !/第\s*6\s*课/.test(text)) {
    errors.push('正文应分别点出第5、6课');
  }

  if (!/Grouping together low-level facts they see as similar/i.test(text)) {
    errors.push('应短引概念页 Grouping together low-level facts they see as similar');
  }

  if (!/Drawing an insight from having seen the similarity/i.test(text)) {
    errors.push('应短引概念页 Drawing an insight from having seen the similarity');
  }

  if (!/There are three reasons/i.test(text)) {
    errors.push('应提醒课程页 “There are three reasons” 不宜当作恰当见解（不重讲第7课）');
  }

  if (/pearson\.com.*pyramid-principle/i.test(text)) {
    errors.push('本课不应把 Pearson 书目页当作本轮已核实来源引用');
  }

  if (!/教学设计/.test(text)) {
    errors.push('串联顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明间隔复习顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先.*第\s*5|第\s*5\s*课.*收成一组|收成一组/.test(text)) {
    errors.push('正文应写明教学设计推荐顺序：先第5课收成一组');
  }
  if (!/第\s*6\s*课|抽出见解/.test(text)) {
    errors.push('正文应写明教学设计：第6课从每组抽出见解');
  }

  if (/应用：把相似的事实收成一组，再抽出见解/.test(text)) {
    errors.push('正文不得提前写出第25课的标题「应用：把相似的事实收成一组，再抽出见解」');
  }

  if (/status:\s*尚未发布/.test(text) && /第\s*25\s*课/.test(text)) {
    errors.push('不宜在路线图里给第25课加尚未发布占位');
  }

  if (/不整篇重讲第\s*7\s*课|不重讲第\s*7\s*课|系统检查留在第\s*7\s*课/.test(text) === false) {
    errors.push('应写明不把第7课批判性检查整篇重讲');
  }

  if (!/^sidebar_position:\s*25$/m.test(text)) {
    errors.push('sidebar_position 应为 25');
  }

  for (const snippet of LESSON24_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留共享雨伞案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON24_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON24_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须立刻|必须在单元门口|有三个|三个理由|There are three/i.test(verbose)) {
    errors.push('啰嗦版宜示范报个数或过强命令（如必须立刻加补给点）');
  }
  if (verbose && !/混|顺便|别忘/.test(verbose)) {
    errors.push('啰嗦版宜把不同种类事实与旁支混在一起');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON24_INSIGHT_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版见解标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (!reasonTitles.includes(LESSON24_SIDE_TITLE)) {
    errors.push('结构版应标明电梯保养与公摊电费旁支块');
  }
  if (reasonTitles.some((t) => /^组别\s*\d/.test(t.trim()))) {
    errors.push('间隔复习结构版应为每组写出见解，不宜只贴组别标签');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/分组|收成一组/.test(compareNotesBlob) || !/见解|抽出/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明差别在是否分组并抽出与事实相称的见解');
  }

  if (!/电梯|保养/.test(text)) {
    errors.push('啰嗦版宜含不参与成见解的旁支（如电梯保养通知）');
  }

  if (verbose && !verbose.includes(LESSON24_ELECTRIC_SNIPPET)) {
    errors.push('啰嗦版宜含公摊电费旁支（与结构版旁支事实逐字相同）');
  }

  if (/资料室借阅|耳机柜|语音实验室|茶水间微波炉|野餐垫|季度复盘|老家房子出租|轮椅坡道|灭火毯|晾晒区绳索/.test(text)) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson24Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /共享雨伞|单元大堂雨伞|资料室借阅|耳机柜|语音实验室|茶水间微波炉|野餐|季度复盘|灭火毯|晾晒区|轮椅坡道|老家房子出租/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock && !/护目镜|消毒柜/.test(microBlock)) {
    errors.push('MicroExercise 宜用实验室护目镜消毒柜场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/见解|收成一组|分组/.test(optionB)) {
      errors.push('MicroExercise B 应同时分组并写出与不确定词相称的见解');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/组别|和.*有关：/.test(optionA)) {
      errors.push('MicroExercise A 宜只分组却未抽出见解');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/三条|三个|必须/.test(optionC)) {
      errors.push('MicroExercise C 宜报个数并给出过强决定');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/见解|分组|收成一组/.test(explanation)) {
      errors.push('MicroExercise 解析应点明分组与抽见解');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON24_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第24课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-10"/.test(text) || !/^date:\s*2026-12-10$/m.test(text)) {
    errors.push('日期应为 2026-12-10（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l24 = roadmap.lessons?.find((l) => l.lesson === 24);
      if (!l24 || l24.title !== '间隔复习：把相似的事实收成一组，再抽出见解') {
        errors.push('路线图应有第 24 课「间隔复习：把相似的事实收成一组，再抽出见解」');
      }
      if (l24?.status === '尚未发布') {
        errors.push('路线图第 24 课不应带 status: 尚未发布');
      }
      const l25 = roadmap.lessons?.find((l) => l.lesson === 25);
      if (l25 && l25.title !== '应用：把相似的事实收成一组，再抽出见解') {
        errors.push('路线图第 25 课标题应为「应用：把相似的事实收成一组，再抽出见解」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/不代替第\s*5\s*课|不代替第\s*6\s*课|不整篇重讲/.test(text)) {
    errors.push('适用边界应提及本课不代替第5、6课分项练习');
  }

  return errors;
}

/**
 * Lesson 24 diagram: interval review — insights per group; facts align.
 */
export function validateLesson24Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-24-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-24-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-24-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/间隔复习|第\s*5|分组|见解/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔复习分组与抽见解');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON24_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/见解/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点明从相似中抽出的见解');
  }

  const insightItems = middle.items ?? [];
  const insightIds = new Set(insightItems.map((i) => i.id));
  if (insightItems.length !== 4) {
    errors.push('图的中层应含三组见解与一条旁支块');
  }

  for (let i = 0; i < LESSON24_INSIGHT_TITLES.length; i++) {
    const item = insightItems.find((r) => r.id === `i${i + 1}`);
    if (item && item.text !== LESSON24_INSIGHT_TITLES[i]) {
      errors.push(`图解 i${i + 1} 应与见解标题逐字一致`);
    }
  }
  const i4 = insightItems.find((r) => r.id === 'i4');
  if (i4 && i4.text !== LESSON24_SIDE_TITLE) {
    errors.push('图解 i4 应与旁支块标题逐字一致');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含共享雨伞案例八条事实（含旁支两条）');
  }

  for (const snippet of LESSON24_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'i1',
    f2: 'i1',
    f3: 'i2',
    f4: 'i2',
    f5: 'i3',
    f6: 'i3',
    f7: 'i4',
    f8: 'i4',
  };
  for (const f of facts) {
    if (!f.supports || !insightIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效见解 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他见解下`);
    }
  }

  const i1Facts = facts.filter((f) => f.supports === 'i1');
  const i2Facts = facts.filter((f) => f.supports === 'i2');
  const i3Facts = facts.filter((f) => f.supports === 'i3');
  const i4Facts = facts.filter((f) => f.supports === 'i4');
  if (i1Facts.length !== 2 || i2Facts.length !== 2 || i3Facts.length !== 2) {
    errors.push('每组见解下应各挂两条事实，且 facts 顺序与见解层一致');
  }
  if (i4Facts.length !== 2) {
    errors.push('旁支块 i4 下应挂两条旁支事实');
  }
  if (!i4Facts.some((f) => f.text === LESSON24_ELECTRIC_SNIPPET)) {
    errors.push('图底层旁支（i4）应含公摊电费事实（与结构版旁支逐字相同）');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON25_RECAP_LESSON24 =
  '第24课间隔回顾第5、6课，先把相似的低层事实收成一组，再从每组抽出与事实强度相称的见解；别把组别或个数当成见解，事实与原有不确定性保持原样。';

const LESSON25_ONE_LINER =
  '拿到一稿后，先辨认草稿里混在一起的不同种类事实、把个数或组别当成见解的写法、以及被升格的旁支；再按相似点重新分组并为每组写出与事实强度相称的见解；最后把过强的顶端判断减弱到与事实相称；改完仍用原事实与原有不确定性。';

const LESSON25_CHECK_5 = '先把同类的事实收在一起，不要把不同种类的事实混成一堆。';

const LESSON25_CHECK_6 =
  '看到一组事实的相似点之后，再抽出它们共同说明的见解；不要只把事实罗列完就停住，也不要把见解说得比事实更满。';

const LESSON25_CONCLUSION =
  '近两次课墨条申领好像偏紧、台账摆放与工会签领规章还不确定、班里两句留言好像还代表不了全体、管理员本周只有周三晚上能集中回复；在这些情况核对清楚之前，不宜现在就宣布全面改成台账逐件登记、取消口头报数；可先向工会核对共享办公用品是否必须留签领记录、抽屉能否放下台账本而不挡备纸，再观察两三次课外课（原创教学建议观察期）的申领与补货情况，再一起定是否改用台账登记。';

const LESSON25_INSIGHT_TITLES = [
  '使用与消耗：近两次课墨条领得好像偏快，还不确定是否说明必须改成台账登记。',
  '台账摆放与签领规章：抽屉空间与工会签领要求都还不确定，改成台账的条件尚待核对。',
  '学员意见与回复窗口：两句群留言好像还代表不了全体，且本周集中回复窗口有限，尚不足以直接拍板全面改台账。',
];

const LESSON25_SIDE_TITLE =
  '旁支：空调滤网清洗通知与自带改字垫板提醒（与笔墨台账登记不是同一判断，本篇不绑进来）';

const LESSON25_PAD_SNIPPET = '对了记得自带改字垫板，后勤还没说是否统一配发。';

const LESSON25_FACT_SNIPPETS = [
  '三年来课外活动都在申领台口头报数领笔墨，学员大概熟悉这一方式。',
  '上上次课和上次课结束前，松烟墨条好像领得较快，还不确定是不是每次课外课都会这样。',
  '申领台抽屉里好像能塞进一本台账本，还不确定簿本会不会挡到备纸。',
  '工会上次说共享办公用品领用要留签领记录，据说包括笔墨申领，还不确定口头报数算不算留痕。',
  '有学员希望改成台账登记，也有人说口头报数更快、先维持现状，班级群里两句留言好像还代表不了全体。',
  '管理员本周只有周三晚上能在群里集中回复提问。',
  '物业发布了二楼空调滤网清洗时间通知，与「课外活动要不要把笔墨申领改成台账登记」不是同一判断。',
  LESSON25_PAD_SNIPPET,
];

/**
 * Lesson 25 semantics: apply grouping + insight extraction to a flawed draft.
 */
export function validateLesson25Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第25课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON25_RECAP_LESSON24) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第24课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改出一稿|改一稿/.test(text)) {
    errors.push('应写明本节是应用练习：把第24课分组与抽见解用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不整篇重讲第\s*5、6\s*课和第\s*24\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第5、6课和第24课');
  }

  if (!text.includes(LESSON25_CHECK_5)) {
    errors.push('两项要点第5课表述应与已上线课文逐字一致');
  }
  if (!text.includes(LESSON25_CHECK_6)) {
    errors.push('两项要点第6课表述应与已上线课文逐字一致');
  }

  if (!/第\s*5\s*课/.test(text) || !/第\s*6\s*课/.test(text) || !/第\s*24\s*课/.test(text)) {
    errors.push('正文应点出第5、6课与第24课');
  }

  if (!/Grouping together low-level facts they see as similar/i.test(text)) {
    errors.push('应短引概念页 Grouping together low-level facts they see as similar');
  }

  if (!/Drawing an insight from having seen the similarity/i.test(text)) {
    errors.push('应短引概念页 Drawing an insight from having seen the similarity');
  }

  if (!/There are three reasons/i.test(text)) {
    errors.push('应提醒课程页 “There are three reasons” 不宜当作恰当见解（不重讲第7课）');
  }

  if (/pearson\.com.*pyramid-principle/i.test(text)) {
    errors.push('本课不应把 Pearson 书目页当作本轮已核实来源引用');
  }

  if (!/教学设计/.test(text)) {
    errors.push('应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用三步是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/第一步.*辨认|辨认.*混/.test(text)) {
    errors.push('正文应写明教学设计第一步：辨认混种事实与假见解');
  }
  if (!/第二步|重新分组|抽见解/.test(text)) {
    errors.push('正文应写明教学设计第二步：重新分组并为每组写出见解');
  }
  if (!/第三步|核对见解|顶端强度|过强/.test(text)) {
    errors.push('正文应写明教学设计第三步：核对见解与顶端强度');
  }

  if (!/逐句改稿对照/.test(text)) {
    errors.push('应有「逐句改稿对照（啰嗦版 → 结构版）」折叠块');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/^sidebar_position:\s*26$/m.test(text)) {
    errors.push('sidebar_position 应为 26');
  }

  for (const snippet of LESSON25_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留书法班笔墨案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON25_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON25_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须立刻|全面改成台账|有三个|三个理由/i.test(verbose)) {
    errors.push('啰嗦版宜示范报个数或过强命令（如必须立刻全面改台账）');
  }
  if (verbose && !/混|别忘|顺便/.test(verbose)) {
    errors.push('啰嗦版宜把不同种类事实与旁支混在一起');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第一步.*辨认|辨认/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第一步（辨认）改了什么');
  }
  if (!/第二步|分组|抽见解|见解/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第二步（重新分组并抽见解）改了什么');
  }
  if (!/第三步|过强|旁支/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第三步（核对见解与顶端强度）改了什么');
  }

  if (!/滤网|空调/.test(text)) {
    errors.push('啰嗦版宜含不参与成见解的旁支（如空调滤网通知）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON25_INSIGHT_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版见解标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (!reasonTitles.includes(LESSON25_SIDE_TITLE)) {
    errors.push('结构版应标明空调滤网与垫板旁支块');
  }
  if (reasonTitles.some((t) => /^组别\s*\d/.test(t.trim()))) {
    errors.push('结构版应为每组写出见解，不宜只贴组别标签');
  }

  if (verbose && !verbose.includes(LESSON25_PAD_SNIPPET)) {
    errors.push('啰嗦版宜含垫板旁支（与结构版旁支事实逐字相同）');
  }

  if (
    structuredConclusion
    && /观察/.test(structuredConclusion)
    && !/原创教学/.test(structuredConclusion)
  ) {
    errors.push('顶端观察期应标明为原创教学建议');
  }

  if (
    /共享雨伞|耳机柜|语音实验室|茶水间微波炉|野餐垫|季度复盘|灭火毯|晾晒区|轮椅坡道|老家房子出租|资料室借阅/.test(
      text,
    )
  ) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson25Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /职工书法班|笔墨申领台|共享雨伞|耳机柜|语音实验室|茶水间微波炉|护目镜消毒柜|野餐|季度复盘|灭火毯|晾晒区|轮椅坡道|老家房子出租|资料室借阅/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock && !/手作集市|用电分线|用电时段/.test(microBlock)) {
    errors.push('MicroExercise 宜用周末手作集市用电分线场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/见解|收成|分组|辨认/.test(optionB)) {
      errors.push('MicroExercise B 应辨认混种事实并分组写出相称见解');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/和.*有关|综上|必须/.test(optionA)) {
      errors.push('MicroExercise A 宜只贴组别标签却给出过强结论');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/检修|断电/.test(optionC)) {
      errors.push('MicroExercise C 宜只有旁支提醒');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/见解|分组|辨认/.test(explanation)) {
      errors.push('MicroExercise 解析应点明分组、抽见解与辨认');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON25_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第25课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-11"/.test(text) || !/^date:\s*2026-12-11$/m.test(text)) {
    errors.push('日期应为 2026-12-11（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l25 = roadmap.lessons?.find((l) => l.lesson === 25);
      if (!l25 || l25.title !== '应用：把相似的事实收成一组，再抽出见解') {
        errors.push('路线图应有第 25 课「应用：把相似的事实收成一组，再抽出见解」');
      }
      if (l25?.status === '尚未发布') {
        errors.push('路线图第 25 课不应带 status: 尚未发布');
      }
      const l24 = roadmap.lessons?.find((l) => l.lesson === 24);
      if (l24?.status === '尚未发布') {
        errors.push('路线图第 24 课发布后应去掉 status: 尚未发布');
      }
      const l26 = roadmap.lessons?.find((l) => l.lesson === 26);
      if (l26 && l26.title !== '间隔复习：检查并列的理由是否真正站得住') {
        errors.push('路线图第 26 课标题应为「间隔复习：检查并列的理由是否真正站得住」');
      }
      if (l26?.status === '尚未发布') {
        errors.push('路线图第 26 课不应带 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/不代替第\s*5\s*课|不代替第\s*6\s*课|不整篇重讲/.test(text)) {
    errors.push('适用边界应提及本课不代替第5、6课分项练习');
  }

  return errors;
}

/**
 * Lesson 25 diagram: apply grouping + insights; facts align.
 */
export function validateLesson25Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-25-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-25-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-25-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/应用|分组|见解/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用课分组与抽见解');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON25_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/见解/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点明从相似中抽出的见解');
  }

  const insightItems = middle.items ?? [];
  const insightIds = new Set(insightItems.map((i) => i.id));
  if (insightItems.length !== 4) {
    errors.push('图的中层应含三组见解与一条旁支块');
  }

  for (let i = 0; i < LESSON25_INSIGHT_TITLES.length; i++) {
    const item = insightItems.find((r) => r.id === `i${i + 1}`);
    if (item && item.text !== LESSON25_INSIGHT_TITLES[i]) {
      errors.push(`图解 i${i + 1} 应与见解标题逐字一致`);
    }
  }
  const i4 = insightItems.find((r) => r.id === 'i4');
  if (i4 && i4.text !== LESSON25_SIDE_TITLE) {
    errors.push('图解 i4 应与旁支块标题逐字一致');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 8) {
    errors.push('图底层应含书法班笔墨案例八条事实（含旁支两条）');
  }

  for (const snippet of LESSON25_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'i1',
    f2: 'i1',
    f3: 'i2',
    f4: 'i2',
    f5: 'i3',
    f6: 'i3',
    f7: 'i4',
    f8: 'i4',
  };
  for (const f of facts) {
    if (!f.supports || !insightIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效见解 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他见解下`);
    }
  }

  const i1Facts = facts.filter((f) => f.supports === 'i1');
  const i2Facts = facts.filter((f) => f.supports === 'i2');
  const i3Facts = facts.filter((f) => f.supports === 'i3');
  const i4Facts = facts.filter((f) => f.supports === 'i4');
  if (i1Facts.length !== 2 || i2Facts.length !== 2 || i3Facts.length !== 2) {
    errors.push('每组见解下应各挂两条事实，且 facts 顺序与见解层一致');
  }
  if (i4Facts.length !== 2) {
    errors.push('旁支块 i4 下应挂两条旁支事实');
  }
  if (!i4Facts.some((f) => f.text === LESSON25_PAD_SNIPPET)) {
    errors.push('图底层旁支（i4）应含垫板事实（与结构版旁支逐字相同）');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON26_RECAP_LESSON25 =
  '第25课把第24课复习过的分组与抽见解用到毛病草稿上，按辨认、重新分组并写见解、核对强度三步改稿；事实与不确定性措辞保持原样。';

const LESSON26_ONE_LINER =
  '间隔回顾第 7 课：并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解；检查后仍用原事实与原有不确定性。';

const LESSON26_CHECK_7_1 =
  '你说「有三条理由」时，是不是正好三条？有没有把两条并成一条、把一条拆成两条，或漏掉本该单独算的一条？';

const LESSON26_CHECK_7_2 =
  '这几条是不是按真正的相似点分开的「对的」理由？有没有把不同种类塞进同一条，或把同一类重复算成两条？';

const LESSON26_CHECK_7_3 =
  '认出这些理由之后，有没有写出与事实强度相符的见解？仅仅说「有三个理由」或 “There are three reasons” **不是**恰当见解。';

const LESSON26_CONCLUSION =
  '接龙满员、平板摆放与物业登记规则、论坛两句留言与回复窗口都还不明朗，还不能把「下周全员改平板预约」说成已由三条并列理由撑住。';

const LESSON26_REASON_TITLES = [
  '预约与使用：周三周五中午接龙好像偏紧，还不确定是否说明必须改平板预约。',
  '设备摆放与登记：平板空间与物业登记规则都还不确定，改成平板的条件尚待核对。',
  '同事意见与回复窗口：两句论坛留言好像还代表不了全体，且本周集中回复窗口有限，尚不足以直接拍板全面改平板。',
];

const LESSON26_COFFEE_SNIPPET =
  '一楼茶水间咖啡机滤棉更换别忘看。';

const LESSON26_FACE_SNIPPET = '对了记得在门禁 App 更新人脸照片，IT 还没说全员截止日。';

const LESSON26_FACT_SNIPPETS = [
  '近半年午休静音舱多半是微信群接龙占位，同事大概熟悉这一方式。',
  '近两周周三和周五中午，接龙好像总在十一点前就满员，还不确定是不是每个工作日都会这样。',
  '静音舱门口墙角好像能斜靠一台预约平板，还不确定会不会挡消防指示牌。',
  '物业上次说公共空间新增设备要登记，据说包括预约平板，还不确定接龙算不算留痕。',
  '有同事希望改平板预约，也有人说接龙更灵活、先维持现状，论坛里两句留言好像还代表不了全体。',
  '行政同事这周可能只有周二下午能在论坛集中回复提问。',
];

/**
 * Lesson 26 semantics: interval review — critical check on parallel reasons (lesson 7).
 */
export function validateLesson26Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第26课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON26_RECAP_LESSON25) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第25课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔复习|间隔回顾第\s*7\s*课/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第7课三项批判性检查');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿课/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/不整篇重讲第\s*7\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第7课');
  }

  if (!/不把第\s*14、15\s*课|不把第\s*14\s*、\s*15\s*课/.test(text)) {
    errors.push('应写明不把第14、15课三项检查串起来整篇重讲');
  }

  if (!/不展开第\s*5、6\s*课|不展开第\s*5\s*、\s*6\s*课/.test(text)) {
    errors.push('应写明不展开第5、6课分项练习');
  }

  if (!/How to Look Critically at the Groupings/.test(text)) {
    errors.push('应引用课程页 How to Look Critically at the Groupings');
  }

  if (!/There are three reasons/i.test(text) || !/不是.*恰当见解|not an appropriate insight/i.test(text)) {
    errors.push('应点明 “There are three reasons” 不是恰当见解');
  }

  if (!text.includes(LESSON26_CHECK_7_1)) {
    errors.push('三项检查第1条应与第7课逐字一致（个数对不对）');
  }
  if (!text.includes(LESSON26_CHECK_7_2)) {
    errors.push('三项检查第2条应与第7课逐字一致（分组找得对不对）');
  }
  if (!text.includes(LESSON26_CHECK_7_3)) {
    errors.push('三项检查第3条应与第7课逐字一致（见解是否恰当）');
  }

  if (!/个数对不对|分组找得对不对|见解是否恰当/.test(text)) {
    errors.push('应列出三项检查标题（个数、分组、见解）');
  }

  if (/pearson\.com.*pyramid-principle/i.test(text)) {
    errors.push('本课不应把 Pearson 书目页当作本轮已核实来源引用');
  }

  if (!/教学设计/.test(text)) {
    errors.push('串联顺序应标明为教学设计');
  }

  if (!/先核对个数|个数.*分组.*见解/.test(text)) {
    errors.push('正文应写明教学设计推荐顺序：先个数、再分组、再见解');
  }

  if (/status:\s*尚未发布/.test(text) && /第\s*27\s*课/.test(text)) {
    errors.push('不宜在路线图里给第27课加尚未发布占位');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/第\s*27\s*课：|第27课：/.test(text)) {
    errors.push('不宜提前写出第27课标题');
  }

  if (!/^sidebar_position:\s*27$/m.test(text)) {
    errors.push('sidebar_position 应为 27');
  }

  for (const snippet of LESSON26_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留静音舱案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON26_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON26_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/有三个理由|三个理由|下周就全员|全员改平板/.test(verbose)) {
    errors.push('啰嗦版宜示范报个数或过强命令（如下周全员改平板）');
  }
  if (verbose && !/算一条|搁一起|数来数去/.test(verbose)) {
    errors.push('啰嗦版宜示范未经检查的个数或分组混乱');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON26_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版经检查后应正好三条并列理由');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/个数|分组|见解|检查/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明差别在三项检查（个数/分组/见解）');
  }

  if (!/咖啡机|滤棉/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如咖啡机滤棉提醒）');
  }

  if (verbose && !verbose.includes(LESSON26_FACE_SNIPPET)) {
    errors.push('啰嗦版宜含人脸照片旁支（与结构版提及一致）');
  }
  if (caseBlock && /title:\s*'[^']*咖啡机|title:\s*'[^']*人脸/.test(text)) {
    errors.push('结构版不得把旁支升格为一条理由');
  }

  if (
    /共享雨伞|职工书法班|笔墨申领|手作集市|用电分线|耳机柜|语音实验室|茶水间微波炉|护目镜消毒柜|野餐|季度复盘|灭火毯|晾晒区|轮椅坡道|老家房子出租|资料室借阅|任务看板|报销单据/.test(
      text,
    )
  ) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson26Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /职工书法班|笔墨申领|共享雨伞|耳机柜|语音实验室|茶水间微波炉|护目镜消毒柜|野餐|季度复盘|灭火毯|晾晒区|轮椅坡道|老家房子出租|资料室借阅|午休静音舱|静音舱预约/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock && !/童乐坊|软垫日晒|消毒架/.test(microBlock)) {
    errors.push('MicroExercise 宜用童乐坊软垫日晒消毒架场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/个数|分组|见解|三条|并列/.test(optionB)) {
      errors.push('MicroExercise B 应体现三项检查后的并列理由与相称见解');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/一共有三条|三条|必须全面/.test(optionA)) {
      errors.push('MicroExercise A 宜报个数并给出过强决定');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/抽湿机|保养/.test(optionC)) {
      errors.push('MicroExercise C 宜只有抽湿机保养旁支');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/个数|分组|见解|恰当/.test(explanation)) {
      errors.push('MicroExercise 解析应点明三项检查');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON26_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第26课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-12"/.test(text) || !/^date:\s*2026-12-12$/m.test(text)) {
    errors.push('日期应为 2026-12-12（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l26 = roadmap.lessons?.find((l) => l.lesson === 26);
      if (!l26 || l26.title !== '间隔复习：检查并列的理由是否真正站得住') {
        errors.push('路线图应有第 26 课「间隔复习：检查并列的理由是否真正站得住」');
      }
      if (l26?.status === '尚未发布') {
        errors.push('路线图第 26 课不应带 status: 尚未发布');
      }
      const l25 = roadmap.lessons?.find((l) => l.lesson === 25);
      if (l25?.status === '尚未发布') {
        errors.push('路线图第 25 课发布后应去掉 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/不代替第\s*5\s*课|不代替第\s*6\s*课|不代替第\s*7\s*课/.test(text)) {
    errors.push('适用边界应提及本课不代替第5、6、7课分项练习');
  }

  if (!/不代替第\s*25\s*课|应用改稿/.test(text)) {
    errors.push('适用边界应提及不代替第25课应用改稿');
  }

  return errors;
}

/**
 * Lesson 26 diagram: interval review — checked parallel reasons; facts align.
 */
export function validateLesson26Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-26-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-26-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-26-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/间隔复习|第\s*7|检查|个数|分组|见解/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔复习第7课批判性检查');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON26_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/经检查|并列理由/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点明经检查站得住的并列理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < LESSON26_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON26_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含静音舱案例六条事实');
  }

  for (const snippet of LESSON26_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (r1Facts.length !== 2 || r2Facts.length !== 2 || r3Facts.length !== 2) {
    errors.push('每条理由下应各挂两条事实');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON27_RECAP_LESSON26 =
  '第26课间隔回顾第 7 课：并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。';

const LESSON27_ONE_LINER =
  '拿到一稿后，先辨认草稿里个数对不上、分组混类、用「有三个理由」代替见解、过强结论与被升格的旁支；再按第 7 课三项检查重排并列理由并为每条写出相称见解；最后把过强的顶端判断减弱到与不确定事实相称；旁支不升格；改完仍用原事实与原有不确定性。';

const LESSON27_CHECK_7_1 =
  '你说「有三条理由」时，是不是正好三条？有没有把两条并成一条、把一条拆成两条，或漏掉本该单独算的一条？';

const LESSON27_CHECK_7_2 =
  '这几条是不是按真正的相似点分开的「对的」理由？有没有把不同种类塞进同一条，或把同一类重复算成两条？';

const LESSON27_CHECK_7_3 =
  '认出这些理由之后，有没有写出与事实强度相符的见解？仅仅说「有三个理由」或 “There are three reasons” **不是**恰当见解。';

const LESSON27_CONCLUSION =
  '排队等炉、预约屏摆放与物业留痕规章、群里两句留言与回复窗口都还不明朗，还不能把「下月起全面改成屏预约」说成已由三条并列理由撑住。';

const LESSON27_REASON_TITLES = [
  '使用与排队：周六傍晚等炉好像偏紧，还不确定是否说明必须改屏预约。',
  '屏摆放与留痕规章：侧墙空间与物业登记规则都还不确定，改成屏预约的条件尚待核对。',
  '邻居意见与回复窗口：两句群留言好像还代表不了全体，且本周集中回复窗口有限，尚不足以直接拍板全面改屏预约。',
];

const LESSON27_HOOD_SNIPPET = '二层楼梯间吸油烟机滤网清洗别忘看。';

const LESSON27_PARKING_SNIPPET = '对了记得在物业 App 填车牌，停车证还没说是否统一续办。';

const LESSON27_FACT_SNIPPETS = [
  '近一年周末烹饪多半是现场口头报几号炉，邻居大概熟悉这一方式。',
  '近三个周六傍晚，好像总在六点前就排满三户等炉，还不确定是不是每个周末都这样。',
  '厨房入口侧墙好像能挂一块小预约屏，还不确定会不会挡灭火器指引。',
  '物业上次说公共区域新增电子设备要登记，据说包括预约屏，还不确定口头报炉算不算留痕。',
  '有邻居希望改屏预约，也有人说先到先得更灵活、先维持现状，群里两句留言好像还代表不了全体业主。',
  '管理员这周可能只有周五晚上能在群里集中回复提问。',
];

/**
 * Lesson 27 semantics: apply lesson 7 / 26 three checks to a flawed draft.
 */
export function validateLesson27Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第27课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON27_RECAP_LESSON26) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第26课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改出一稿|改稿/.test(text)) {
    errors.push('应写明本节是应用练习：把第7课/第26课三项检查用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不整篇重讲第\s*7\s*课|不整篇重讲第7课/.test(text)) {
    errors.push('应写明不整篇重讲第7课');
  }

  if (!/不整篇重讲第\s*26\s*课|第\s*26\s*课复习/.test(text)) {
    errors.push('应点出第26课或写明不整篇重讲第26课');
  }

  if (!/不把第\s*14、15\s*课|不把第\s*14\s*、\s*15\s*课/.test(text)) {
    errors.push('应写明不把第14、15课三项检查串起来整篇重讲');
  }

  if (!/How to Look Critically at the Groupings/.test(text)) {
    errors.push('应引用课程页 How to Look Critically at the Groupings');
  }

  if (!/There are three reasons/i.test(text) || !/不是.*恰当见解|not an appropriate insight/i.test(text)) {
    errors.push('应点明 “There are three reasons” 不是恰当见解');
  }

  if (!text.includes(LESSON27_CHECK_7_1)) {
    errors.push('三项检查第1条应与第7课逐字一致（个数对不对）');
  }
  if (!text.includes(LESSON27_CHECK_7_2)) {
    errors.push('三项检查第2条应与第7课逐字一致（分组找得对不对）');
  }
  if (!text.includes(LESSON27_CHECK_7_3)) {
    errors.push('三项检查第3条应与第7课逐字一致（见解是否恰当）');
  }

  if (/pearson\.com.*pyramid-principle/i.test(text)) {
    errors.push('本课不应把 Pearson 书目页当作本轮已核实来源引用');
  }

  if (!/教学设计/.test(text)) {
    errors.push('应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用三步是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/第一步.*辨认|辨认毛病/.test(text)) {
    errors.push('正文应写明教学设计第一步：辨认毛病');
  }
  if (!/第二步|三项检查|重排并列理由/.test(text)) {
    errors.push('正文应写明教学设计第二步：按三项检查重排并列理由');
  }
  if (!/第三步|核对顶端|旁支/.test(text)) {
    errors.push('正文应写明教学设计第三步：核对顶端判断与旁支');
  }

  if (!/逐句改稿对照/.test(text)) {
    errors.push('应有「逐句改稿对照（啰嗦版 → 结构版）」折叠块');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/^sidebar_position:\s*28$/m.test(text)) {
    errors.push('sidebar_position 应为 28');
  }

  for (const snippet of LESSON27_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留共享厨房案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON27_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON27_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/有三个理由|三个理由|全面改成屏预约|下月起/.test(verbose)) {
    errors.push('啰嗦版宜示范报个数或过强命令（如下月起全面改成屏预约）');
  }
  if (verbose && !/算一条|搁一起|数来数去/.test(verbose)) {
    errors.push('啰嗦版宜示范未经检查的个数或分组混乱');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON27_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版经检查后应正好三条并列理由');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/辨认毛病|三项检查|个数|分组|见解/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三步改稿与三项检查');
  }

  if (!/吸油烟机|滤网/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如吸油烟机滤网提醒）');
  }

  if (verbose && !verbose.includes(LESSON27_PARKING_SNIPPET)) {
    errors.push('啰嗦版宜含停车证旁支');
  }
  if (caseBlock && /title:\s*'[^']*滤网|title:\s*'[^']*停车/.test(text)) {
    errors.push('结构版不得把旁支升格为一条理由');
  }

  if (
    /共享雨伞|职工书法班|笔墨申领|手作集市|用电分线|耳机柜|语音实验室|茶水间微波炉|护目镜消毒柜|野餐|季度复盘|灭火毯|晾晒区|轮椅坡道|老家房子出租|资料室借阅|任务看板|报销单据|午休静音舱|静音舱预约|童乐坊|软垫日晒/.test(
      text,
    )
  ) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson27Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /职工书法班|笔墨申领|共享雨伞|耳机柜|语音实验室|茶水间微波炉|午休静音舱|静音舱|共享厨房|炉灶分时|屏预约/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock && !/合唱团|谱架借用|领用牌/.test(microBlock)) {
    errors.push('MicroExercise 宜用社区合唱团谱架借用场景');
  }

  if (microBlock) {
    const promptLine = microBlock.match(/prompt="([^"]+)"/)?.[1] ?? '';
    if (promptLine && !/按本课三步|辨认毛病/.test(promptLine)) {
      errors.push('MicroExercise 题干应点明本课三步改稿');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/辨认|个数|分组|见解|三条|并列|三项检查|核对顶端/.test(optionB)) {
      errors.push('MicroExercise B 应按三步展示辨认、三项检查后并列理由与核对顶端');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/一共有三条|三条|必须全面/.test(optionA)) {
      errors.push('MicroExercise A 宜报个数并给出过强决定');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/调律|钢琴/.test(optionC)) {
      errors.push('MicroExercise C 宜只有钢琴调律旁支');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/个数|分组|见解|恰当|三项|辨认|三步/.test(explanation)) {
      errors.push('MicroExercise 解析应点明辨认、三项检查或三步改稿');
    }
  }

  if (text.includes('改屏预约炉灶')) {
    errors.push('逐句改稿对照旁支句不宜使用不通顺的「改屏预约炉灶」表述');
  }
  if (
    text.includes('逐句改稿对照') &&
    !/与「周末要不要把炉灶使用改成屏预约」不是同一判断/.test(text)
  ) {
    errors.push('逐句改稿对照末条改后句应使用「周末要不要把炉灶使用改成屏预约」');
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON27_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第27课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-13"/.test(text) || !/^date:\s*2026-12-13$/m.test(text)) {
    errors.push('日期应为 2026-12-13（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l27 = roadmap.lessons?.find((l) => l.lesson === 27);
      if (!l27 || l27.title !== '应用：检查并列的理由是否真正站得住') {
        errors.push('路线图应有第 27 课「应用：检查并列的理由是否真正站得住」');
      }
      if (l27?.status === '尚未发布') {
        errors.push('路线图第 27 课不应带 status: 尚未发布');
      }
      const l26 = roadmap.lessons?.find((l) => l.lesson === 26);
      if (l26?.status === '尚未发布') {
        errors.push('路线图第 26 课不应带 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  if (/撰写本节前已打开/.test(text)) {
    errors.push('可靠来源不宜写编辑过程备注');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/第\s*28\s*课：|第28课：/.test(text)) {
    errors.push('不宜在课文正文中提前写出第28课标题');
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/不代替第\s*5\s*课|不代替第\s*6\s*课|不代替第\s*7\s*课/.test(text)) {
    errors.push('适用边界应提及本课不代替第5、6、7课分项练习');
  }

  if (!/不代替第\s*25\s*课/.test(text)) {
    errors.push('适用边界应提及不代替第25课应用改稿');
  }

  return errors;
}

/**
 * Lesson 27 diagram: apply three checks; facts align.
 */
export function validateLesson27Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-27-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-27-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-27-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/应用|第\s*7|检查|个数|分组|见解/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用课三项检查改稿');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON27_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/检查|并列理由/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点明经检查后的并列理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < LESSON27_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON27_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含共享厨房案例六条事实');
  }

  for (const snippet of LESSON27_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (r1Facts.length !== 2 || r2Facts.length !== 2 || r3Facts.length !== 2) {
    errors.push('每条理由下应各挂两条事实');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON28_RECAP_LESSON27 =
  '第27课把第7课、第26课复习过的三项检查用到并列理由草稿上，按辨认、重排并列理由、核对顶端与旁支三步改稿；事实与不确定性措辞保持原样。';

const LESSON28_ONE_LINER =
  '间隔回顾第 12 课：金字塔外形搭好后，要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留外形；检查后仍用原事实与原有不确定性。';

const LESSON28_VERTICAL_1 =
  '搭出金字塔外形之后，必须回头检查纵向关系：下面的理由是否真的在回答「为什么是这个结论」。';

const LESSON28_VERTICAL_2 =
  '顶端结论必须是理由能够诚实承受的概括，不能比理由更满、更肯定，也不能偷塞理由里没有的新主张（例如未出现的人手安排、流程名称、已获批准、全线立即执行）。';

const LESSON28_VERTICAL_3 =
  '事实里的「可能」「好像」「还不确定」等不确定性必须原词保留；它们不能撑住「必须 / 肯定 / 全面立即执行」这类升格结论。';

const LESSON28_VERTICAL_4 =
  '只是看起来有「结论 + 三条理由」的外形还不够。若删掉或减弱某条理由后结论不再成立，或某条理由并不回答该结论，这块就是装饰，不是支撑。';

const LESSON28_VERTICAL_5 =
  '撑不住时：减弱结论、补齐核对步骤，或改结构；不要硬圆。期限或试点窗口若出现，必须标明是原创教学建议，不是事实推出的唯一方案，也不是已确认可立即开工的承诺。';

const LESSON28_CONCLUSION =
  '总判断：不宜现在就宣布从下周一高峰起全面改成取号机两段排队；应先核对取号机摆放是否挡消防箱门、导办人手能否与信访转办换班，再看清试排感受与错印记录是否支撑「大家都省事」「错印归零」；再考虑一次限定范围的取号试排。「两周」为限定试排实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺，也不等于已批准长期改登记方式。';

const LESSON28_REASON_TITLES = [
  '试排感受与样本：感受不一、样本小，撑不住「大家都说省事」或立刻全线改。',
  '错印与纸张记录：退纸张数波动大、连续记录缺失，撑不住「错印不会再有」。',
  '设备摆放与导办人手：取号机空间与导办换班都未核对，撑不住「完全够用」或立即全面执行。',
];

const LESSON28_SCREEN_SNIPPET = '二楼公告屏亮度调节别忘看。';

const LESSON28_BOARD_SNIPPET = '记得在政务留言板更新午休时段，值班表还没说是否换班。';

const LESSON28_FACT_SNIPPETS = [
  '过去一年高峰多为现场口头报先后，大约七成办事群众会在十点前赶到，但各周人数好像有起伏，还没有按周统计。',
  '上个月做了一次「门口取号机再按号复印」试排：有人说少插队更方便，也有人说等叫号比口头报更慢，还不确定哪一种感受更常见。',
  '那次试排收回了二十多份口头反馈，服务站大厅平常高峰大约八十人次，样本还不代表全体。',
  '有群众希望保留口头协调，也有人说取号可能少争执；上周错印退纸张数好像在五到十二张之间波动，还没有连续四周的记录。',
  '现有复印机旁好像只能斜靠一台小型取号机，还不确定会不会挡消防箱门。',
  '高峰引导要占用一名导办同事大约五十分钟；这人上午本来还要接信访窗口转办，是否能换班还没核对。',
];

/**
 * Lesson 28 semantics: interval review — vertical support for top conclusion (lesson 12).
 */
export function validateLesson28Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第28课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON28_RECAP_LESSON27) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第27课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔回顾第\s*12\s*课|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第12课纵向回头检查');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿课/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/不整篇重讲第\s*12\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第12课');
  }

  if (!/不把第\s*14、15\s*课|不把第\s*14\s*、\s*15\s*课/.test(text)) {
    errors.push('应写明不把第14、15课三项检查串起来整篇重讲');
  }

  if (!/第\s*7\s*课/.test(text) || !/横向|个数|分组/.test(text)) {
    errors.push('应说明第7课已做横向并列理由检查，本课不把横向检查当核心');
  }

  if (/本课重点是检查并列理由的个数|今天再教.*How to Look Critically at the Groupings/i.test(text)) {
    errors.push('不要把第7课个数/分组检查写成本课核心（本课聚焦纵向撑住顶端结论）');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally，并点明本课聚焦纵向');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Review your ideas and understand/i.test(text)) {
    errors.push('应转述 Pearson Review your ideas and understand which ones are most important');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push('应转述 Pearson When ideas are not arranged in a clear and logical order');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement 并落实为检查顶端概括');
  }

  if (!text.includes(LESSON28_VERTICAL_1)) {
    errors.push('纵向检查说明第1条应与第12课逐字一致');
  }
  if (!text.includes(LESSON28_VERTICAL_2)) {
    errors.push('纵向检查说明第2条应与第12课逐字一致');
  }
  if (!text.includes(LESSON28_VERTICAL_3)) {
    errors.push('纵向检查说明第3条应与第12课逐字一致');
  }
  if (!text.includes(LESSON28_VERTICAL_4)) {
    errors.push('纵向检查说明第4条应与第12课逐字一致');
  }
  if (!text.includes(LESSON28_VERTICAL_5)) {
    errors.push('纵向检查说明第5条应与第12课逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('纵向检查与串联顺序应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明间隔复习串联顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先问理由是否答结论|理由是否答结论/.test(text)) {
    errors.push('正文应写明教学设计第一步：先问理由是否答结论');
  }
  if (!/再核对措辞强度|措辞强度/.test(text)) {
    errors.push('正文应写明教学设计第二步：再核对措辞强度');
  }
  if (!/试删|减弱一条理由/.test(text)) {
    errors.push('正文应写明教学设计第三步：试删或减弱一条理由');
  }

  if (!/纵向|撑住|顶端结论/.test(text)) {
    errors.push('应强调回头检查纵向关系：顶端结论是否被下层理由撑住');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*29\s*课[：:]|应用：回头检查：结论有没有被理由撑住/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题（勿写「下一课拟练」或「第N课：」式标题）');
  }

  if (!/^sidebar_position:\s*29$/m.test(text)) {
    errors.push('sidebar_position 应为 29');
  }

  for (const snippet of LESSON28_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留复印高峰案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON28_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON28_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/全面|大家都说|完全够用|不会再错印/.test(verbose)) {
    errors.push('啰嗦版宜体现只有金字塔外形却纵向撑不住（如全面改、大家都说省事）');
  }
  if (verbose && !/理由一|理由二|理由三/.test(verbose)) {
    errors.push('啰嗦版宜用「理由一、二、三」式错例外形');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON28_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/纵向|撑住|外形/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版只有外形、纵向并不撑住，结构版减弱结论');
  }

  if (!/公告屏|亮度/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如公告屏亮度提醒）');
  }

  if (verbose && !verbose.includes(LESSON28_BOARD_SNIPPET)) {
    errors.push('啰嗦版宜含留言板午休旁支');
  }
  if (caseBlock && /title:\s*'[^']*公告屏|title:\s*'[^']*留言板/.test(text)) {
    errors.push('结构版不得把旁支升格为一条理由');
  }

  if (
    /共享厨房|炉灶分时|屏预约|午休静音舱|静音舱|童乐坊|软垫日晒|合唱团|谱架借用|下午茶|点单配送|现场自取|员工书屋|扫码借阅/.test(
      text,
    )
  ) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson28Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /复印|取号机|便民服务站|共享厨房|炉灶|屏预约|静音舱|童乐坊|软垫|合唱团|谱架|理疗仪分时借用/;
  if (microBlock && /复印机|服务站高峰/.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课主案例场景');
  }
  if (microBlock && !/理疗仪|职工驿站|扫码/.test(microBlock)) {
    errors.push('MicroExercise 宜用职工驿站理疗仪分时借用场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/不宜|先核对|回头|撑住|还不能|减弱/.test(optionB)) {
      errors.push('MicroExercise B 宜体现回头检查后减弱结论');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须|全面|理由一|肯定|大家都说/.test(optionA)) {
      errors.push('MicroExercise A 宜体现外形像金字塔但结论过强');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/灭鼠|饵/.test(optionC)) {
      errors.push('MicroExercise C 宜只有灭鼠饵旁支');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/撑住|纵向|升格|过强/.test(explanation)) {
      errors.push('MicroExercise 解析应点明纵向撑住与升格问题');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON28_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第28课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-14"/.test(text) || !/^date:\s*2026-12-14$/m.test(text)) {
    errors.push('日期应为 2026-12-14（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l28 = roadmap.lessons?.find((l) => l.lesson === 28);
      if (!l28 || l28.title !== '间隔复习：回头检查：结论有没有被理由撑住') {
        errors.push('路线图应有第 28 课「间隔复习：回头检查：结论有没有被理由撑住」');
      }
      if (l28?.status === '尚未发布') {
        errors.push('路线图第 28 课不应带 status: 尚未发布');
      }
      const l27 = roadmap.lessons?.find((l) => l.lesson === 27);
      if (l27?.status === '尚未发布') {
        errors.push('路线图第 27 课不应带 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  if (/撰写本节前已打开/.test(text)) {
    errors.push('可靠来源不宜写编辑过程备注');
  }

  if (!/不代替第\s*7\s*课|不代替第\s*27\s*课/.test(text)) {
    errors.push('适用边界应提及本课不代替第7课横向检查或第27课应用改稿');
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 28 diagram: interval review — vertical support; bad vs good top side by side.
 */
export function validateLesson28Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-28-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-28-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-28-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/间隔复习|第\s*12|纵向|回头检查|并排/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔复习第12课纵向回头检查及并排对照');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topItems = top.items ?? [];
  if (topItems.length < 2) {
    errors.push('图顶层应并排两条：外形过强与回头检查后相称');
  }
  const sOver = topItems.find((i) => i.id === 's_over');
  if (!sOver || !/外形|撑不住|全面/.test(sOver.text ?? '')) {
    errors.push('图顶层 s_over 应示范外形过强、纵向撑不住');
  }
  const sGood = topItems.find((i) => i.id === 's1');
  const topText = sGood?.text ?? '';
  if (topText !== LESSON28_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }
  if (/两周|限定范围|观察窗口/.test(topText) && !/原创教学/.test(topText)) {
    errors.push('图顶层期限或试点窗口应标明原创教学建议');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/理由|纵向|撑住/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出纵向支撑顶端结论的理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < LESSON28_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON28_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含复印高峰案例六条事实');
  }

  for (const snippet of LESSON28_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r1',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (r1Facts.length !== 3 || r2Facts.length !== 1 || r3Facts.length !== 2) {
    errors.push('理由下事实挂载应与课文分组一致（试排三条、错印一条、设备人手两条）');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON29_RECAP_LESSON28 =
  '第28课间隔回顾第 12 课，金字塔外形搭好后要回头检查顶端结论是否被下层理由纵向撑住；撑不住就减弱结论或改结构。';

const LESSON29_ONE_LINER =
  '拿到一稿后，先辨认草稿外形像金字塔但顶端结论比理由更满或被升格；再逐条纵向核对每条理由是否在答「为什么是这个顶端判断」、下方事实是否撑住理由；最后把过强结论减弱到与不确定事实相称、旁支不升格；改完仍用原事实与原有不确定性。';

const LESSON29_VERTICAL_1 =
  '搭出金字塔外形之后，必须回头检查纵向关系：下面的理由是否真的在回答「为什么是这个结论」。';

const LESSON29_VERTICAL_2 =
  '顶端结论必须是理由能够诚实承受的概括，不能比理由更满、更肯定，也不能偷塞理由里没有的新主张（例如未出现的人手安排、流程名称、已获批准、全线立即执行）。';

const LESSON29_VERTICAL_3 =
  '事实里的「可能」「好像」「还不确定」等不确定性必须原词保留；它们不能撑住「必须 / 肯定 / 全面立即执行」这类升格结论。';

const LESSON29_VERTICAL_4 =
  '只是看起来有「结论 + 三条理由」的外形还不够。若删掉或减弱某条理由后结论不再成立，或某条理由并不回答该结论，这块就是装饰，不是支撑。';

const LESSON29_VERTICAL_5 =
  '撑不住时：减弱结论、补齐核对步骤，或改结构；不要硬圆。期限或试点窗口若出现，必须标明是原创教学建议，不是事实推出的唯一方案，也不是已确认可立即开工的承诺。';

const LESSON29_CONCLUSION =
  '总判断：不宜现在就宣布从下周末起全面改成门口自助称重台按预约格领取；应先核对称重台摆放是否挡消防器材指引、管理员能否与窑炉开关时段换班，再看清试排感受与错领记录是否支撑「大家都更方便」「错领归零」；再考虑一次限定范围的称重试领取。「两周」为限定试领实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺，也不等于已批准长期改领取方式。';

const LESSON29_REASON_TITLES = [
  '试排感受与样本：感受不一、样本小，撑不住「大家都更方便」或立刻全线改。',
  '错领与退料记录：退料波动大、连续记录缺失，撑不住「错领不会再有」。',
  '称重台摆放与管理员人手：摆放空间与换班都未核对，撑不住「完全够用」或立即全面执行。',
];

const LESSON29_SCHEDULE_SNIPPET = '记得在家长群更新寒假排课草稿，值班表还没说是否换班。';

const LESSON29_FACT_SNIPPETS = [
  '近一年周末课多半是课前口头报人数后统一发泥料，学员大概熟悉这一方式。',
  '上个月做了一次「门口自助称重台按预约格领取」试排：有人说少排队更方便，也有人说自己称重比等人统一发更慢，还不确定哪一种感受更常见。',
  '那次试排收回了二十多份口头反馈，周末一班大约二十五名学员、一天两班，样本还不代表全体。',
  '有家长希望保留口头报数统发，也有人说自助称重可能少争执；上周错领退回泥料好像在三到八公斤之间波动，还没有连续四周的记录。',
  '走廊门口侧墙好像能再放一台小型称重台，还不确定会不会挡消防器材指引。',
  '试排引导要占用管理员大约四十分钟；这人周六上午本来还要对接窑炉开关时段，是否能换班还没核对。',
];

/**
 * Lesson 29 semantics: apply lesson 12 / 28 vertical support check to a flawed draft.
 */
export function validateLesson29Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第29课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON29_RECAP_LESSON28) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第28课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改出一稿|改稿/.test(text)) {
    errors.push('应写明本节是应用练习：把第12课/第28课纵向回头检查用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不是间隔复习/.test(text)) {
    errors.push('应点出本课不是间隔复习课（间隔复习在第28课）');
  }

  if (!/不整篇重讲第\s*12\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第12课');
  }

  if (!/不整篇重讲第\s*28\s*课|第\s*28\s*课复习/.test(text)) {
    errors.push('应点出第28课或写明不整篇重讲第28课');
  }

  if (!/不把第\s*7\s*课横向|不把第\s*14、15\s*课|不把第\s*14\s*、\s*15\s*课/.test(text)) {
    errors.push('应写明不把第7课横向检查当核心，也不把第14、15课串起来整篇重讲');
  }

  if (/本课重点是检查并列理由的个数|How to Look Critically at the Groupings/i.test(text)) {
    errors.push('不要把第7课个数/分组检查写成本课核心（本课聚焦纵向回头检查改稿）');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally，并点明本课聚焦纵向');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Review your ideas and understand/i.test(text)) {
    errors.push('应转述 Pearson Review your ideas and understand which ones are most important');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push('应转述 Pearson When ideas are not arranged in a clear and logical order');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement 并落实为检查顶端概括');
  }

  if (!text.includes(LESSON29_VERTICAL_1)) {
    errors.push('纵向检查说明第1条应与第12课逐字一致');
  }
  if (!text.includes(LESSON29_VERTICAL_2)) {
    errors.push('纵向检查说明第2条应与第12课逐字一致');
  }
  if (!text.includes(LESSON29_VERTICAL_3)) {
    errors.push('纵向检查说明第3条应与第12课逐字一致');
  }
  if (!text.includes(LESSON29_VERTICAL_4)) {
    errors.push('纵向检查说明第4条应与第12课逐字一致');
  }
  if (!text.includes(LESSON29_VERTICAL_5)) {
    errors.push('纵向检查说明第5条应与第12课逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('纵向检查与应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用三步是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/第一步.*辨认|辨认毛病/.test(text)) {
    errors.push('正文应写明教学设计第一步：辨认毛病');
  }
  if (!/第二步|逐条纵向核对|纵向核对/.test(text)) {
    errors.push('正文应写明教学设计第二步：逐条纵向核对');
  }
  if (!/第三步|减弱顶端|改结构/.test(text)) {
    errors.push('正文应写明教学设计第三步：减弱顶端或改结构');
  }

  if (!/纵向|撑住|顶端结论/.test(text)) {
    errors.push('应强调回头检查纵向关系：顶端结论是否被下层理由撑住');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/逐句改稿对照/.test(text)) {
    errors.push('应有「逐句改稿对照（啰嗦版 → 结构版）」折叠块');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*30\s*课[：:]|间隔复习：回头检查：结论有没有被理由撑住/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题（勿写「下一课拟练」或「第N课：」式标题）');
  }

  if (!/^sidebar_position:\s*30$/m.test(text)) {
    errors.push('sidebar_position 应为 30');
  }

  for (const snippet of LESSON29_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留陶艺工作室案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON29_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON29_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/全面|大家都更方便|完全够用|不会再有/.test(verbose)) {
    errors.push('啰嗦版宜体现只有金字塔外形却纵向撑不住（如全面改、大家都更方便）');
  }
  if (verbose && !/理由一|理由二|理由三/.test(verbose)) {
    errors.push('啰嗦版宜用「理由一、二、三」式错例外形');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON29_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/纵向|撑住|辨认毛病|逐条纵向|减弱顶端/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三步纵向回头检查改稿');
  }

  if (!/画廊|挂画/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如画廊挂画提醒）');
  }

  if (verbose && !verbose.includes(LESSON29_SCHEDULE_SNIPPET)) {
    errors.push('啰嗦版宜含寒假排课旁支');
  }
  if (caseBlock && /title:\s*'[^']*画廊|title:\s*'[^']*排课/.test(text)) {
    errors.push('结构版不得把旁支升格为一条理由');
  }

  if (
    /复印|取号机|便民服务站|共享厨房|炉灶分时|屏预约|合唱团|谱架|理疗仪|职工驿站|下午茶|点单配送/.test(
      text,
    )
  ) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson29Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /陶艺|泥料|称重台|少年宫|复印|取号机|理疗仪|共享厨房|炉灶|谱架借用/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课主案例场景');
  }
  if (microBlock && !/投影幕布|活动室|领用牌/.test(microBlock)) {
    errors.push('MicroExercise 宜用高校社团活动室投影幕布借用场景');
  }

  if (/等同幕布/.test(text.replace(/^import[^\n]+\n/gm, ''))) {
    errors.push('读者可见正文不宜使用不通顺的「等同幕布」缩写（宜用「等同一块幕布」等与题干一致的表述）');
  }

  if (microBlock) {
    const promptLine = microBlock.match(/prompt="([^"]+)"/)?.[1] ?? '';
    if (promptLine && !/按本课三步|辨认毛病/.test(promptLine)) {
      errors.push('MicroExercise 题干应点明本课三步改稿');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/辨认|纵向核对|减弱顶端|不宜|先核对/.test(optionB)) {
      errors.push('MicroExercise B 应按三步展示辨认、纵向核对与减弱顶端');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/全面|理由一|肯定不会|大家都说/.test(optionA)) {
      errors.push('MicroExercise A 宜体现外形像金字塔但结论过强');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/消防演练|集合点/.test(optionC)) {
      errors.push('MicroExercise C 宜只有消防演练旁支');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/撑住|纵向|升格|过强|三步/.test(explanation)) {
      errors.push('MicroExercise 解析应点明纵向撑住、升格或三步改稿');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON29_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第29课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-15"/.test(text) || !/^date:\s*2026-12-15$/m.test(text)) {
    errors.push('日期应为 2026-12-15（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l29 = roadmap.lessons?.find((l) => l.lesson === 29);
      if (!l29 || l29.title !== '应用：回头检查：结论有没有被理由撑住') {
        errors.push('路线图应有第 29 课「应用：回头检查：结论有没有被理由撑住」');
      }
      if (l29?.status === '尚未发布') {
        errors.push('路线图第 29 课不应带 status: 尚未发布');
      }
      const l28 = roadmap.lessons?.find((l) => l.lesson === 28);
      if (l28?.status === '尚未发布') {
        errors.push('路线图第 28 课不应带 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  if (/撰写本节前已打开/.test(text)) {
    errors.push('可靠来源不宜写编辑过程备注');
  }

  if (!/不代替第\s*12\s*课|不代替第\s*28\s*课/.test(text)) {
    errors.push('适用边界应提及本课不代替第12课或第28课分项练习');
  }

  if (!/不代替第\s*27\s*课/.test(text)) {
    errors.push('适用边界应提及不代替第27课横向三项检查应用改稿');
  }

  if (
    text.includes('逐句改稿对照') &&
    !/与「周末课要不要把泥料领取改成自助称重台按预约格领取」不是同一判断/.test(text)
  ) {
    errors.push('逐句改稿对照末条改后句应使用「周末课要不要把泥料领取改成自助称重台按预约格领取」');
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 29 diagram: apply vertical support check; facts align.
 */
export function validateLesson29Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-29-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-29-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-29-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/应用|第\s*12|纵向|回头检查/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用课纵向回头检查改稿');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON29_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }
  if (/两周|限定范围|观察窗口/.test(topText) && !/原创教学/.test(topText)) {
    errors.push('图顶层期限或试点窗口应标明原创教学建议');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/理由|纵向|撑住/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出纵向支撑顶端结论的理由');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < LESSON29_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON29_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含陶艺工作室案例六条事实');
  }

  for (const snippet of LESSON29_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r1',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (r1Facts.length !== 3 || r2Facts.length !== 1 || r3Facts.length !== 2) {
    errors.push('理由下事实挂载应与课文分组一致（试排三条、错领一条、设备人手两条）');
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON30_RECAP_LESSON29 =
  '回顾第 29 课——把纵向回头检查用到草稿上，按辨认、逐条纵向核对、减弱顶端或改结构三步改稿，事实与不确定性措辞保持原样。';

const LESSON30_ONE_LINER =
  '间隔回顾第 13 课：并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路；检查后仍用原事实与原有不确定性。';

const LESSON30_ORDER_1 =
  '并列理由可以讨论同一判断时，仍要先选定一条**排列原则**，并在这一段里贯彻到底。';

const LESSON30_ORDER_2_HEAD =
  '**常见教学设计示例**（须在本段自声明原则，勿写成全书标准分类）：';

const LESSON30_ORDER_3 =
  '没有原则时，常见症状是：重要约束埋在段尾、试点结论插在班表后面、或「理由一、二、三」只是占位编号——读者不知道你下一站要讲什么。';

const LESSON30_ORDER_4 =
  '排序不能用来**升格**事实：「好像」「可能」「还不确定」在理由里怎么出现，与第 12 课一样，不能借换顺序变成「必须」「肯定」。';

const LESSON30_CONCLUSION =
  '总判断：不宜现在就宣布工作日上午全面改成墙挂领用牌两个固定时段借用血压计；应先核对墙挂位置是否挡应急药箱指引，再看清试挂样本与口头反馈记录，然后才核对志愿者能否在固定时段兼顾送餐名单对接；其后可再考虑一次限定范围的试挂。「两周」为限定试挂实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON30_REASON_TITLES = [
  '合规与指引空间：侧墙挂牌是否挡应急药箱指引还不确定，应最先核对，以免尚未核对就安排试挂。',
  '试挂与反馈记录：两周试挂样本好像还不够、感受不一，口头反馈还不确定能否支撑改全线。',
  '志愿者人手与时段：固定时段引导要占用志愿者时间，周二上午还要对接送餐名单，是否能换班还不确定，应排在看清试挂之后。',
];

const LESSON30_POT_SNIPPET = '门口花盆该补肥了，别挡轮椅坡道。';

const LESSON30_FACT_SNIPPETS = [
  '过去两年工作日上午多半是随到随借手写登记血压计，老年朋友大概熟悉这一方式。',
  '分段试挂两周：有人说排队更清楚，也有人抱怨要等第二时段才能测上，还不确定哪种声音更多。',
  '试挂只覆盖八个工作日上午，驿站登记常用血压计的大约四十位老年朋友，样本好像还不够代表全体。',
  '有人希望保留随到随借，也有人说固定时段可能减少争执；上周口头抱怨条数好像在一到三条之间波动，还没有连续六周的记录。',
  '驿站侧墙好像能挂一块领用时段牌，还不确定会不会挡应急药箱指引。',
  '固定时段引导要占用志愿者大约三十分钟；这人周二上午本来还要对接送餐名单，是否能换班还没核对。',
];

/**
 * Lesson 30 semantics: interval review — order of parallel reasons (lesson 13).
 */
export function validateLesson30Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第30课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON30_RECAP_LESSON29) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第29课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔回顾第\s*13\s*课|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第13课排列顺序检查');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿课/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/不整篇重讲第\s*13\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第13课');
  }

  if (!/不把第\s*14、15\s*课|不把第\s*14\s*、\s*15\s*课/.test(text)) {
    errors.push('应写明不把第14、15课三项检查串起来整篇重讲');
  }

  if (!/第\s*7\s*课/.test(text) || !/个数|分组/.test(text)) {
    errors.push('应说明第7课已做横向并列理由检查，本课不把个数分组当核心');
  }

  if (!/第\s*12\s*课|纵向/.test(text)) {
    errors.push('应说明第12课纵向回头检查已练过，本课不把纵向当核心');
  }

  if (/本课重点是检查并列理由的个数|How to Look Critically at the Groupings/i.test(text)) {
    errors.push('不要把第7课个数/分组检查写成本课核心（本课聚焦并列理由排列顺序）');
  }

  if (/Questioning the summary statement/i.test(text)) {
    errors.push('本课间隔复习顺序，宜用 Questioning the order of a grouping，不宜主打 summary statement');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally，并点明本课聚焦横向排列顺序');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push(
      '应转述 Pearson When ideas are not arranged in a clear and logical order, it may confuse the readers',
    );
  }

  if (!/Organise your reasoning into a clear and logical structure/i.test(text)) {
    errors.push('应转述 Pearson Organise your reasoning into a clear and logical structure');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Questioning the order of a grouping/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the order of a grouping');
  }

  if (!text.includes(LESSON30_ORDER_1)) {
    errors.push('排列顺序说明第1条应与第13课逐字一致');
  }
  if (!text.includes(LESSON30_ORDER_2_HEAD) || !/核对先后|时间先后|重要性/.test(text)) {
    errors.push('排列顺序说明第2条应含教学设计示例（核对先后、时间先后或重要性）');
  }
  if (!text.includes(LESSON30_ORDER_3)) {
    errors.push('排列顺序说明第3条应与第13课逐字一致');
  }
  if (!text.includes(LESSON30_ORDER_4)) {
    errors.push('排列顺序说明第4条应与第13课逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('排列原则与串联顺序应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明间隔复习串联顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先问有没有自声明的原则|自声明的原则/.test(text)) {
    errors.push('正文应写明教学设计第一步：先问有没有自声明的原则');
  }
  if (!/再按原则重排|核对先后/.test(text)) {
    errors.push('正文应写明教学设计第二步：再按原则重排队列');
  }
  if (!/最后核对换序有没有升格|换序有没有升格/.test(text)) {
    errors.push('正文应写明教学设计第三步：最后核对换序有没有升格');
  }

  if (!/排列顺序|顺序原则|排队/.test(text)) {
    errors.push('应强调检查并列理由的排列顺序是否有清楚原则');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*31\s*课[：:]|应用：检查一组理由的排列顺序/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*31$/m.test(text)) {
    errors.push('sidebar_position 应为 31');
  }

  for (const snippet of LESSON30_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留养老驿站血压计案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON30_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON30_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/理由\s*[一二三123]/.test(verbose)) {
    errors.push('啰嗦版宜用无原则的「理由一、二、三」式占位或乱序');
  }
  if (verbose && !/段尾|掠过|合规/.test(verbose)) {
    errors.push('啰嗦版宜把合规或指引约束压在段尾作乱序症状');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON30_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/顺序|排列|核对先后|原则/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版乱序、结构版按顺序原则排列');
  }

  if (!/花盆|补肥/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如花盆补肥提醒）');
  }

  if (verbose && !verbose.includes(LESSON30_POT_SNIPPET)) {
    errors.push('啰嗦版宜含花盆旁支（与结构版提及一致）');
  }
  if (caseBlock && /title:\s*'[^']*花盆/.test(text)) {
    errors.push('结构版不得把花盆旁支升格为一条理由');
  }

  if (
    /复印|取号机|便民服务站|理疗仪|职工驿站|泥料|称重台|少年宫|投影幕布|活动室|幕布|慢跑道|洒水|东区环形|停车场|临停证|岗亭午间/.test(
      text,
    )
  ) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson30Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /血压计|养老驿站|滨江社区|墙挂领用牌|送餐名单|复印|取号机|理疗仪|泥料|称重|幕布借用|慢跑道|洒水/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课主案例场景');
  }
  if (microBlock && !/轮椅|候诊区|诊所/.test(microBlock)) {
    errors.push('MicroExercise 宜用社区诊所候诊区轮椅借用场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/核对|顺序|先后|不宜|试挂|固定时段/.test(optionB)) {
      errors.push('MicroExercise B 宜体现按清楚原则重排并列理由');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/理由\s*[一二三123]|理由三|理由一/.test(optionA)) {
      errors.push('MicroExercise A 宜体现理由能并列但排列无原则（如编号乱跳）');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/紫外线|消毒灯|灯管/.test(optionC)) {
      errors.push('MicroExercise C 宜只有紫外线消毒灯更换旁支');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/顺序|排列|原则|先后|乱跳/.test(explanation)) {
      errors.push('MicroExercise 解析应点明顺序原则，而不是重讲纵向撑住');
    }
    if (explanation && /纵向撑住|辨认毛病.*改稿/.test(explanation)) {
      errors.push('MicroExercise 解析不宜把本课重心写成纵向回头检查改稿');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON30_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第30课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-16"/.test(text) || !/^date:\s*2026-12-16$/m.test(text)) {
    errors.push('日期应为 2026-12-16（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l30 = roadmap.lessons?.find((l) => l.lesson === 30);
      if (!l30 || l30.title !== '间隔复习：检查一组理由的排列顺序') {
        errors.push('路线图应有第 30 课「间隔复习：检查一组理由的排列顺序」');
      }
      if (l30?.status === '尚未发布') {
        errors.push('路线图第 30 课不应带 status: 尚未发布');
      }
      const l29 = roadmap.lessons?.find((l) => l.lesson === 29);
      if (l29?.status === '尚未发布') {
        errors.push('路线图第 29 课不应带 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  if (/撰写本节前已打开/.test(text)) {
    errors.push('可靠来源不宜写编辑过程备注');
  }

  if (!/不代替第\s*7\s*课|不代替第\s*12\s*课/.test(text)) {
    errors.push('适用边界应提及本课不代替第7课或第12课分项练习');
  }

  if (!/不代替第\s*29\s*课|纵向回头检查的应用改稿/.test(text)) {
    errors.push('适用边界应提及不代替第29课纵向回头检查应用改稿');
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 30 diagram: interval review — parallel reasons ordered by 核对先后.
 */
export function validateLesson30Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-30-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-30-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-30-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/间隔复习|第\s*13|排列|顺序|核对/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔复习第13课并列理由排列顺序');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON30_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }
  if (/两周|限定范围|观察窗口/.test(topText) && !/原创教学/.test(topText)) {
    errors.push('图顶层期限或试点窗口应标明原创教学建议');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/并列|核对先后|顺序/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出并列理由的排列原则');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < LESSON30_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON30_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const r1 = reasonItems.find((i) => i.id === 'r1');
  const r2 = reasonItems.find((i) => i.id === 'r2');
  const r3 = reasonItems.find((i) => i.id === 'r3');
  if (r1 && !/合规|药箱|指引/.test(r1.text ?? '')) {
    errors.push('核对先后原则下 r1 宜为合规指引类理由');
  }
  if (r2 && !/试挂|样本|反馈/.test(r2.text ?? '')) {
    errors.push('核对先后原则下 r2 宜为试挂与反馈记录类理由');
  }
  if (r3 && !/志愿者|送餐|人手/.test(r3.text ?? '')) {
    errors.push('核对先后原则下 r3 宜为志愿者人手类理由');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含养老驿站血压计案例六条事实');
  }

  for (const snippet of LESSON30_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f4: 'r3',
    f5: 'r1',
    f6: 'r2',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON31_RECAP_LESSON30 =
  '回顾第 30 课——间隔回顾第 13 课，并列理由列出来后，检查排列顺序是否有清楚原则，避免读者在并列块里迷路；检查后仍用原事实与原有不确定性。';

const LESSON31_ONE_LINER =
  '拿到一稿后，先辨认并列理由都成立但排列顺序没有清楚原则的毛病（如「理由一、二、三」占位、重要约束埋在段尾）；再按自声明的原则重排队列；最后核对换序有没有升格事实；改完仍用原事实与原有不确定性。';

const LESSON31_CONCLUSION =
  '总判断：不宜现在就宣布工作日上午全面改成墙挂领用牌两个固定时段借用打气筒；应先核对墙挂位置是否挡应急疏散示意图，再看清试挂样本与口头反馈记录，然后才核对窗口人员能否在固定时段兼顾党建材料复印预约对接；其后可再考虑一次限定范围的试挂。「两周」为限定试挂实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON31_REASON_TITLES = [
  '合规与指引空间：外侧墙挂牌是否挡应急疏散示意图还不确定，应最先核对，以免尚未核对就安排试挂。',
  '试挂与反馈记录：两周试挂样本好像还不够、感受不一，口头反馈还不确定能否支撑改全线。',
  '窗口人手与时段：固定时段引导要占用窗口人员时间，周二上午还要对接党建材料复印预约，是否能换班还不确定，应排在看清试挂之后。',
];

const LESSON31_POSTER_SNIPPET =
  '门口宣传栏季度海报角落里好像翘边了，顺路看看要不要压胶带。';

const LESSON31_FACT_SNIPPETS = [
  '过去两年工作日上午多半是随到随借手写登记打气筒，居民大概熟悉这一方式。',
  '分段试挂两周：有人说排队更清楚，也有人抱怨要等第二时段才能借到，还不确定哪种声音更多。',
  '试挂只覆盖八个工作日上午，登记常用打气筒的大约三十五位居民，样本好像还不够代表全体。',
  '有人希望保留随到随借，也有人说固定时段可能减少争执；上周口头抱怨条数好像在一到两条之间波动，还没有连续六周的记录。',
  '服务窗外侧墙好像能挂一块领用时段牌，还不确定会不会挡应急疏散示意图。',
  '固定时段引导要占用窗口工作人员大约二十五分钟；这人周二上午本来还要接待党建材料复印预约，是否能换班还没核对。',
];

/**
 * Lesson 31 semantics: apply — order of parallel reasons (lessons 13 & 30).
 */
export function validateLesson31Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第31课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON31_RECAP_LESSON30) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第30课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改出一稿|改稿/.test(text)) {
    errors.push('应写明本节是应用练习：把第13课/第30课排列顺序检查用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不是间隔复习/.test(text)) {
    errors.push('应点出本课不是间隔复习课（间隔复习在第30课）');
  }

  if (!/不整篇重讲第\s*13\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第13课');
  }

  if (!/不整篇重讲第\s*30\s*课|第\s*30\s*课复习|第\s*30\s*课间隔/.test(text)) {
    errors.push('应点出第30课或写明不整篇重讲第30课');
  }

  if (!/不把第\s*7\s*课横向|不把第\s*14、15\s*课|不把第\s*14\s*、\s*15\s*课/.test(text)) {
    errors.push('应写明不把第7课横向检查当核心，也不把第14、15课串起来整篇重讲');
  }

  if (!/不把第\s*12\s*课|纵向回头检查/.test(text)) {
    errors.push('应写明不把第12课纵向回头检查当作本课核心');
  }

  if (/本课重点是检查并列理由的个数|How to Look Critically at the Groupings/i.test(text)) {
    errors.push('不要把第7课个数/分组检查写成本课核心（本课聚焦并列理由排列顺序改稿）');
  }

  if (/Questioning the summary statement/i.test(text)) {
    errors.push('本课应用排列顺序，宜用 Questioning the order of a grouping，不宜主打 summary statement');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally，并点明本课聚焦横向排列顺序');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push(
      '应转述 Pearson When ideas are not arranged in a clear and logical order, it may confuse the readers',
    );
  }

  if (!/Organise your reasoning into a clear and logical structure/i.test(text)) {
    errors.push('应转述 Pearson Organise your reasoning into a clear and logical structure');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Questioning the order of a grouping/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the order of a grouping');
  }

  if (!text.includes(LESSON30_ORDER_1)) {
    errors.push('排列顺序说明第1条应与第13课逐字一致');
  }
  if (!text.includes(LESSON30_ORDER_2_HEAD) || !/核对先后|时间先后|重要性/.test(text)) {
    errors.push('排列顺序说明第2条应含教学设计示例（核对先后、时间先后或重要性）');
  }
  if (!text.includes(LESSON30_ORDER_3)) {
    errors.push('排列顺序说明第3条应与第13课逐字一致');
  }
  if (!text.includes(LESSON30_ORDER_4)) {
    errors.push('排列顺序说明第4条应与第13课逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('排列原则与应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用三步是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/第一步.*辨认|辨认毛病|辨认顺序/.test(text)) {
    errors.push('正文应写明教学设计第一步：辨认顺序毛病');
  }
  if (!/第二步|按原则重排|重排队列/.test(text)) {
    errors.push('正文应写明教学设计第二步：按原则重排队列');
  }
  if (!/第三步|核对换序有没有升格|换序有没有升格/.test(text)) {
    errors.push('正文应写明教学设计第三步：核对换序有没有升格');
  }

  if (!/排列顺序|顺序原则|排队/.test(text)) {
    errors.push('应强调并列理由排列顺序是否有清楚原则');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/逐句改稿对照/.test(text)) {
    errors.push('应有「逐句改稿对照（啰嗦版 → 结构版）」折叠块');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*32\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*32$/m.test(text)) {
    errors.push('sidebar_position 应为 32');
  }

  for (const snippet of LESSON31_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留党群服务中心打气筒案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON31_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON31_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/理由\s*[一二三123]/.test(verbose)) {
    errors.push('啰嗦版宜用无原则的「理由一、二、三」式占位或乱序');
  }
  if (verbose && !/段尾|掠过|合规|疏散示意图/.test(verbose)) {
    errors.push('啰嗦版宜把合规或指引约束压在段尾作乱序症状');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON31_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }
  if (reasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/顺序|排列|核对先后|原则|重排/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明三步排列顺序改稿');
  }

  if (!/海报|翘边|压胶带/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如宣传栏海报翘边提醒）');
  }

  if (verbose && !verbose.includes(LESSON31_POSTER_SNIPPET)) {
    errors.push('啰嗦版宜含海报旁支（与结构版提及一致）');
  }
  if (caseBlock && /title:\s*'[^']*海报|title:\s*'[^']*翘边/.test(text)) {
    errors.push('结构版不得把海报旁支升格为一条理由');
  }

  if (
    /血压计|养老驿站|滨江社区|墙挂领用牌.*血压|送餐名单|泥料|称重台|少年宫陶艺|投影幕布|活动室.*幕布|慢跑道|洒水|东区环形|临停证|岗亭午间|复印.*取号机/.test(
      text,
    )
  ) {
    errors.push('本课案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson31Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /打气筒|党群|河滨|疏散示意图|党建材料复印|血压计|养老驿站|泥料|称重|陶艺/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课主案例场景');
  }
  if (microBlock && !/图书馆|台灯|延长线/.test(microBlock)) {
    errors.push('MicroExercise 宜使用区立图书馆自习区台灯延长线借用场景');
  }

  if (microBlock) {
    const promptLine = microBlock.match(/prompt="([^"]+)"/)?.[1] ?? '';
    if (promptLine && !/按本课三步|辨认/.test(promptLine)) {
      errors.push('MicroExercise 题干应点明本课三步改稿');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/核对|顺序|先后|不宜|试挂|固定时段|重排/.test(optionB)) {
      errors.push('MicroExercise B 宜体现按清楚原则重排并列理由');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/理由\s*[一二三123]|理由三|理由一/.test(optionA)) {
      errors.push('MicroExercise A 宜体现理由能并列但排列无原则（如编号乱跳）');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/饮水机|滤芯/.test(optionC)) {
      errors.push('MicroExercise C 宜只有饮水机滤芯更换旁支');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/顺序|排列|原则|先后|乱跳/.test(explanation)) {
      errors.push('MicroExercise 解析应点明顺序原则，而不是重讲纵向撑住');
    }
    if (explanation && /纵向撑住|辨认毛病.*减弱顶端/.test(explanation)) {
      errors.push('MicroExercise 解析不宜把本课重心写成纵向回头检查改稿');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON31_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第31课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-17"/.test(text) || !/^date:\s*2026-12-17$/m.test(text)) {
    errors.push('日期应为 2026-12-17（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l31 = roadmap.lessons?.find((l) => l.lesson === 31);
      if (!l31 || l31.title !== '应用：检查一组理由的排列顺序') {
        errors.push('路线图应有第 31 课「应用：检查一组理由的排列顺序」');
      }
      if (l31?.status === '尚未发布') {
        errors.push('路线图第 31 课不应带 status: 尚未发布');
      }
      const l30 = roadmap.lessons?.find((l) => l.lesson === 30);
      if (l30?.status === '尚未发布') {
        errors.push('路线图第 30 课不应带 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  if (/撰写本节前已打开/.test(text)) {
    errors.push('可靠来源不宜写编辑过程备注');
  }

  if (!/不代替第\s*13\s*课|不代替第\s*30\s*课/.test(text)) {
    errors.push('适用边界应提及本课不代替第13课或第30课分项练习');
  }

  if (!/不代替第\s*29\s*课|纵向回头检查的应用改稿/.test(text)) {
    errors.push('适用边界应提及不代替第29课纵向回头检查应用改稿');
  }

  if (
    text.includes('逐句改稿对照') &&
    !/与「工作日上午要不要把打气筒借用改成墙挂领用牌两个固定时段」不是同一判断/.test(text)
  ) {
    errors.push(
      '逐句改稿对照末条改后句应使用「工作日上午要不要把打气筒借用改成墙挂领用牌两个固定时段」',
    );
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 31 diagram: apply order check — parallel reasons ordered by 核对先后.
 */
export function validateLesson31Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-31-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-31-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-31-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/应用|第\s*13|排列|顺序|核对/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用课并列理由排列顺序改稿');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON31_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }
  if (/两周|限定范围|观察窗口/.test(topText) && !/原创教学/.test(topText)) {
    errors.push('图顶层期限或试点窗口应标明原创教学建议');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/并列|核对先后|顺序/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出并列理由的排列原则');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < LESSON31_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON31_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const r1 = reasonItems.find((i) => i.id === 'r1');
  const r2 = reasonItems.find((i) => i.id === 'r2');
  const r3 = reasonItems.find((i) => i.id === 'r3');
  if (r1 && !/合规|疏散示意图|指引/.test(r1.text ?? '')) {
    errors.push('核对先后原则下 r1 宜为合规指引类理由');
  }
  if (r2 && !/试挂|样本|反馈/.test(r2.text ?? '')) {
    errors.push('核对先后原则下 r2 宜为试挂与反馈记录类理由');
  }
  if (r3 && !/窗口|复印预约|人手/.test(r3.text ?? '')) {
    errors.push('核对先后原则下 r3 宜为窗口人手类理由');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含党群服务中心打气筒案例六条事实');
  }

  for (const snippet of LESSON31_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f4: 'r3',
    f5: 'r1',
    f6: 'r2',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON32_RECAP_LESSON31 =
  '回顾第 31 课——把第 13 课、第 30 课复习过的排列顺序检查用到一篇毛病草稿上，按辨认顺序毛病、按原则重排队列、核对换序有没有升格三步改稿；改完仍用原事实与原有不确定性。';

const LESSON32_ONE_LINER =
  '间隔回顾第 14 课：搭好金字塔后，把三项检查按顺序串起来：先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚。';

const LESSON32_CONCLUSION =
  '总判断：不宜现在就宣布工作日上午全面改成墙挂领用牌两个固定时段借用一米二折叠梯；应先核对墙挂位置是否挡应急消防示意贴，再看清试挂样本与口头反馈记录，然后才核对志愿者能否在固定时段兼顾社区食堂助餐名单电话对接；其后可再考虑一次限定范围的试挂。「两周」为限定试挂实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON32_MICRO_B =
  '不宜现在就宣布周末上午全面改成柜面两个固定时段发放望远镜；应先核对侧柜时段说明与应急联络电话图示是否冲突，再对照试发样本与口头抱怨记录（样本好像还不够，还不确定抱怨能否代表全体），最后看一名值班员上午能否同时兼顾检票答疑与固定时段讲解，以及大家对随到随借和分段发放的不同想法；其后可再考虑一次为期四周的限定范围试发。「四周」为原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON32_REASON_TITLES = [
  '合规与指引空间：外墙挂牌是否挡应急消防示意贴还不确定，应最先核对，以免尚未核对就安排试挂。',
  '试挂与反馈记录：两周试挂样本好像还不够、感受不一，口头反馈还不确定能否支撑改全线。',
  '志愿者人手与时段：固定时段引导要占用志愿者时间，周二上午还要对接食堂助餐名单电话，是否能换班还不确定，应排在看清试挂之后。',
];

const LESSON32_FACT_SNIPPETS = [
  '过去两年工作日上午多半是随到随借手写登记一米二折叠梯，居民大概熟悉这一方式。',
  '近十个工作日上午，借用登记好像总在十点前就满页，还不确定是不是每个工作日都会这样。',
  '分段试挂两周：有人说排队更清楚，也有人抱怨要等第二时段才能借到，还不确定哪种声音更多。',
  '试挂只覆盖八个工作日上午，登记常用折叠梯的大约三十八位居民，样本好像还不够代表全体。',
  '生活舱外墙转角好像能挂一块领用时段牌，还不确定会不会挡应急消防示意贴。',
  '有人只能借九十分钟，也有人更想一次借满上午；上个月邻里群有两条消息说若拆时段可能退出，条数好像太少，还不代表全体意愿。',
  '领用牌平板也许能拆成两个时段，但班表模板还没试过，还不确定同一上午能不能拆开登记。',
  '固定时段引导要占用志愿者大约三十分钟；这人周二上午本来还要对接社区食堂助餐名单电话，是否能换班还没核对。',
  '有人希望保留随到随借，也有人说固定时段可能减少争执；上周口头抱怨条数好像在一到两条之间波动，还没有连续六周的记录。',
];

/**
 * Lesson 32 semantics: spaced review — chain lesson 7, 12, 13 checks (interval review of lesson 14).
 */
export function validateLesson32Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第32课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON32_RECAP_LESSON31) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第31课一句话回顾逐字一致');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿|不把第\s*31\s*课.*改稿当作本课核心|不把第\s*31\s*课排列顺序改稿当作本课核心/.test(text)) {
    errors.push('应写明本课不是应用改稿课，不把第31课排列顺序改稿当作核心');
  }

  if (!/间隔回顾第\s*14\s*课/.test(text)) {
    errors.push('应写明间隔回顾第14课');
  }

  if (!/第\s*26/.test(text) || !/第\s*31/.test(text)) {
    errors.push('应点出第26–31课已对三项检查分项间隔复习');
  }

  if (!/第\s*7\s*课/.test(text) || !/个数|分组|见解/.test(text)) {
    errors.push('应回叙第 7 课：并列理由的个数、分组与见解是否相称');
  }

  if (!/There are three reasons/i.test(text) || !/not an appropriate insight/i.test(text)) {
    errors.push(
      '应引用课程页 How to Look Critically at the Groupings 中 "There are three reasons" is not an appropriate insight',
    );
  }

  if (!/第\s*12\s*课/.test(text) || !/撑住|纵向/.test(text)) {
    errors.push('应回叙第 12 课：顶端结论是否被下层理由撑住');
  }

  if (!/第\s*13\s*课/.test(text) || !/排列顺序|核对先后/.test(text)) {
    errors.push('应回叙第 13 课：并列理由排列顺序是否有清楚原则');
  }

  if (!/教学设计/.test(text)) {
    errors.push('推荐检查顺序应标明为教学设计，不是原书固定流程');
  }

  if (/原书目录.*(先|规定).*(第\s*7|7).*12.*13|作者规定.*检查顺序|书中规定.*先.*分组.*纵向.*顺序/i.test(text)) {
    errors.push('勿把「先第 7 课再第 12 课再第 13 课」写成原书目录或作者规定的官方检查顺序');
  }

  if (!/Questioning the order of a grouping/i.test(text) || !/Questioning the problem-solving process/i.test(text)) {
    errors.push('宜标明 Pearson 公开目录 Part 2 三项 questioning 顺序与本系列课序不同');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement（对应第 12 课纵向检查）');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (!/When ideas are not arranged in a clear and logical order/i.test(text)) {
    errors.push('应转述 Pearson When ideas are not arranged in a clear and logical order');
  }

  if (!/Organise your reasoning into a clear and logical structure/i.test(text)) {
    errors.push('应转述 Pearson Organise your reasoning into a clear and logical structure');
  }

  if (!/Check your ideas carefully/i.test(text)) {
    errors.push('应转述 Pearson Check your ideas carefully to make sure they are effective before you present them');
  }

  if (!/Review your ideas and understand/i.test(text)) {
    errors.push('应转述 Pearson Review your ideas and understand which ones are most important');
  }

  if (/第\s*15\s*课拟为|下一课拟练|第\s*33\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (/第\s*15\s*课|按检查步骤改一稿/.test(text)) {
    errors.push('间隔复习第32课不宜预告第15课应用改稿（第14课阶段复习才预告）');
  }

  if (!/先.*第\s*7|先做.*分组|分组检查/.test(text) || !/第\s*12|纵向|撑住/.test(text) || !/第\s*13|顺序/.test(text)) {
    errors.push('正文应写明教学设计推荐顺序：先分组（第 7 课）、再纵向（第 12 课）、再顺序（第 13 课）');
  }

  if (/逐句改稿对照/.test(text)) {
    errors.push('本课是串联复习，不宜出现逐句改稿对照折叠块');
  }

  if (!/^sidebar_position:\s*33$/m.test(text)) {
    errors.push('sidebar_position 应为 33');
  }

  for (const snippet of LESSON32_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留生活舱折叠梯案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON32_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON32_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面|下月起必须|有三个理由/.test(verbose)) {
    errors.push('啰嗦版宜示范分组乱、纵向过强、顺序乱（如「有三个理由」或「下月起必须全面改」）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (let i = 0; i < LESSON32_REASON_TITLES.length; i++) {
    if (!reasonTitles.includes(LESSON32_REASON_TITLES[i])) {
      errors.push(`结构版理由标题应与图解一致：「${LESSON32_REASON_TITLES[i].slice(0, 20)}…」`);
    }
  }

  if (reasonTitles.length >= 3) {
    const structured = reasonTitles.filter((t) => LESSON32_REASON_TITLES.includes(t));
    if (structured.length === 3) {
      const idx = (title) => reasonTitles.indexOf(title);
      if (
        idx(LESSON32_REASON_TITLES[0]) > idx(LESSON32_REASON_TITLES[1])
        || idx(LESSON32_REASON_TITLES[1]) > idx(LESSON32_REASON_TITLES[2])
      ) {
        errors.push('结构版理由应按核对先后：合规与指引空间 → 试挂与反馈记录 → 志愿者人手与时段');
      }
    }
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/分组|纵向|顺序|三项检查|串/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版在三项检查上的问题及结构版如何串联三项检查');
  }

  if (!/微波炉|内胆/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如休息区微波炉擦洗提醒）');
  }

  if (
    /图书馆周末服务台|两段对班|血压计|养老驿站|打气筒|党群|延长线|泥料|称重|陶艺|投影幕布/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复前几课已用场景');
  }

  errors.push(...validateLesson32Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /折叠梯|便民生活舱|锦程街道|消防示意贴|一米二|图书馆|台灯延长线|打气筒|血压计|野餐|光伏电站/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }

  if (microBlock && !/湿地公园|观鸟望远镜/.test(microBlock)) {
    errors.push('MicroExercise 宜使用湿地公园游客服务站观鸟望远镜借用场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/分组|纵向|顺序|先后|撑住/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先分组、再纵向、再顺序');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && optionB !== LESSON32_MICRO_B) {
      errors.push('MicroExercise B 应与教学设计规定的正确项全文逐字一致（见 LESSON32_MICRO_B）');
    }
    if (optionB && !/为期四周的限定范围试发/.test(optionB)) {
      errors.push('MicroExercise B 宜在行动句中写明「为期四周的限定范围试发」');
    }
    if (optionB && !/好像|还不确定/.test(optionB)) {
      errors.push('MicroExercise B 应保留题干里的不确定措辞');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/有三个理由|理由\s*[一二三123]/.test(optionA)) {
      errors.push('MicroExercise A 宜体现只查一项或分组乱（如「有三个理由」占位编号）');
    }
    if (optionA && /correct|全部正确/.test(optionA)) {
      errors.push('MicroExercise A 不宜写成正确答案');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/蚊虫喷雾|喷雾投放/.test(optionC)) {
      errors.push('MicroExercise C 宜只有蚊虫喷雾投放旁支');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON32_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第32课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-18"/.test(text) || !/^date:\s*2026-12-18$/m.test(text)) {
    errors.push('日期应为 2026-12-18（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l32 = roadmap.lessons?.find((l) => l.lesson === 32);
      if (!l32 || l32.title !== '间隔复习：把检查步骤串起来') {
        errors.push('路线图应有第 32 课「间隔复习：把检查步骤串起来」');
      }
      if (l32?.status === '尚未发布') {
        errors.push('路线图第 32 课不应带 status: 尚未发布');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  if (/撰写本节前已打开/.test(text)) {
    errors.push('可靠来源不宜写编辑过程备注');
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 32 diagram: chained checks result — community life cabin folding ladder case.
 */
export function validateLesson32Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-32-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-32-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-32-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/三项检查|串起来|间隔回顾第\s*14/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔回顾第14课并按教学设计串联三项检查');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON32_CONCLUSION) {
    errors.push('图顶层 s1 应与 CaseCompare conclusion 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (!/并列|核对先后|顺序/.test(middle.label ?? '')) {
    errors.push('图的中层标签应点出并列理由按核对先后排列');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条并列理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON32_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 9) {
    errors.push('图底层应含生活舱折叠梯案例九条事实');
  }

  for (const snippet of LESSON32_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r2',
    f2: 'r2',
    f3: 'r2',
    f4: 'r2',
    f5: 'r2',
    f6: 'r1',
    f7: 'r3',
    f8: 'r3',
    f9: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (lessonText && structuredConclusionMismatch(lessonText, topText)) {
    errors.push('课文 conclusion 与图解 s1 应逐字一致');
  }

  return errors;
}

const LESSON34_RECAP_LESSON33 =
  '回顾第 33 课，把串好的三项检查用到一篇草稿上，按分组、纵向、顺序依次改出一稿，事实与不确定性保持原样。';

const LESSON34_ONE_LINER =
  '拿到一篇草稿后，先判断它主要缺分组、纵向、顺序中的哪一项检查；只缺一项就先做那一项；三项都缺则按「分组 → 纵向 → 顺序」依次改稿；事实与原有不确定性保持原样。';

const LESSON34_CONCLUSION =
  '总判断：不宜现在就宣布周末上午全面改成两个固定时段取出轮换消毒后再上架；应先核对走廊转角消毒操作会不会挡住应急疏散示意贴，再看清试轮换样本与口头反馈记录，然后才核对值班保育员能否在固定时段兼顾家长咨询台答疑交接；其后可再考虑一次限定范围的试轮换。「两周」为限定试轮换实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON34_REASON_TITLES = [
  '消毒与疏散指引：走廊转角消毒操作会不会挡应急疏散示意贴还不确定，应最先核对，以免尚未核对就安排试轮换。',
  '试轮换与反馈记录：两周试轮换样本好像还不够、感受不一，口头反馈还不确定能否支撑改全线。',
  '值班人手与轮换表：固定时段引导要占用保育员时间，周六上午还要对接家长咨询台答疑交接，是否能换班还不确定，应排在看清试轮换之后。',
];

const LESSON34_FACT_SNIPPETS = [
  '走廊转角消毒操作好像与固定取出时段重叠，还不确定会不会挡住应急疏散示意贴。',
  '过去一年半周末上午多半是随取随还手写登记玩具，家长大概熟悉这一方式。',
  '近九个周末上午，取用登记好像总在十点前就满页，还不确定是不是每个周末都会这样。',
  '分段试轮换两周：有人说排队更清楚，也有人抱怨要等第二时段才能拿到消过毒的玩具，还不确定哪种声音更多。',
  '试轮换只覆盖七个周末上午，登记常用玩具柜的大约三十六户家庭，样本好像还不够代表全体。',
  '有人希望保留随取随还，也有人说固定时段可能减少争执；上周口头抱怨条数好像在一到两条之间波动，还没有连续六周的记录。',
  '有人只想取两件小玩具，也有人更想一次借满一篮轮换消毒；上个月家长群有两条消息说若拆时段可能减少来柜边次数，条数好像太少，还不代表全体意愿。',
  '轮换登记表平板也许能拆成两个时段，但班表模板还没在周末高峰试过，还不确定同一上午能不能拆开登记。',
  '固定时段引导要占用值班保育员大约三十五分钟；这人周六上午本来还要对接家长咨询台答疑交接，是否能换班还没核对。',
];

export function validateLesson34Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第34课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON34_RECAP_LESSON33) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第33课一句话回顾逐字一致');
  }

  if (!/阶段复习|不是新概念课/.test(text)) {
    errors.push('应写明本课是阶段复习，不是新概念课');
  }

  if (!/不是应用改稿|也不是应用改稿/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/先判断/.test(text) || !/缺哪一项|缺哪一项检查/.test(text)) {
    errors.push('应写明先判断草稿缺哪一项检查');
  }

  if (!/第\s*25/.test(text) || !/第\s*33/.test(text)) {
    errors.push('应回看第25–33课间隔复习与应用，每项只回一句要点');
  }

  if (!/第\s*7\s*课/.test(text) || !/个数|分组|见解/.test(text)) {
    errors.push('应回叙第 7 课：并列理由的个数、分组与见解是否相称');
  }

  if (!/There are three reasons/i.test(text) || !/not an appropriate insight/i.test(text)) {
    errors.push(
      '应引用课程页 How to Look Critically at the Groupings 中 "There are three reasons" is not an appropriate insight',
    );
  }

  if (!/第\s*12\s*课/.test(text) || !/撑住|纵向/.test(text)) {
    errors.push('应回叙第 12 课：顶端结论是否被下层理由撑住');
  }

  if (!/第\s*13\s*课/.test(text) || !/排列顺序|核对先后/.test(text)) {
    errors.push('应回叙第 13 课：并列理由排列顺序是否有清楚原则');
  }

  if (!/第\s*32|第\s*33/.test(text) || !/分组.*纵向.*顺序|分组 → 纵向 → 顺序/.test(text)) {
    errors.push('应写明三项都缺时回到第32、33课的分组→纵向→顺序');
  }

  if (!/教学设计/.test(text)) {
    errors.push('串联顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/Questioning the order of a grouping/i.test(text) || !/Questioning the problem-solving process/i.test(text)) {
    errors.push('宜标明 Pearson 公开目录 Part 2 三项 questioning 顺序与本系列课序不同');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement（对应第 12 课纵向检查）');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (/第\s*35\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的第35课标题');
  }

  if (!/主要缺.*顺序|主要缺第\s*13\s*课顺序/.test(text)) {
    errors.push('主案例应判为主要缺第13课顺序（分组与纵向已合格）');
  }

  if (!/^sidebar_position:\s*35$/m.test(text)) {
    errors.push('sidebar_position 应为 35');
  }

  for (const snippet of LESSON34_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留玩具柜案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON34_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON34_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && /有三个理由/.test(verbose)) {
    errors.push('主案例啰嗦版分组应已合格，不宜仍用「有三个理由」占位');
  }

  if (verbose && !/段尾再补|理由三：段尾/.test(verbose)) {
    errors.push('啰嗦版宜示范顺序乱（约束或核对事实压在段尾）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON34_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与课文一致：「${title.slice(0, 20)}…」`);
    }
  }

  if (
    /清源科技|预发|支付回调沙箱|便民生活舱|一米二折叠梯|打气筒|血压计|陶艺|泥料|投影幕布/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复前几课已用场景');
  }

  if (!/云岭社区|育儿玩具柜|玩具柜/.test(caseBlock)) {
    errors.push('主案例宜使用云岭社区共享育儿玩具柜场景');
  }

  if (!/母婴室|洗手台肥皂/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如母婴室洗手台肥皂）');
  }

  if (!/同一批事实|不确定/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/先判断|第\s*13\s*课顺序/.test(text)) {
    errors.push('compareNotes 应点明先判断缺哪一项及本课主案例判定');
  }

  errors.push(...validateLesson34Diagram(root, text));

  if (!/correctId="C"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 C');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && !/晨曦路|雨具架|共享雨具/.test(microBlock)) {
    errors.push('MicroExercise 宜使用晨曦路社区共享雨具架场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/分组|第\s*7\s*课|有三个理由/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先判断缺分组');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON34_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第34课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-20"/.test(text) || !/^date:\s*2026-12-20$/m.test(text)) {
    errors.push('日期应为 2026-12-20（front matter 与 LessonChrome）');
  }

  return errors;
}

export function validateLesson34Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-34-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-34-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-34-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/先判断|缺哪一项/.test(diagram.caption ?? '')) {
    errors.push('图注应点明先判断缺哪一项检查');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!top) {
    errors.push('图缺少顶层');
  }
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }

  const topItems = top?.items ?? [];
  const topIds = new Set(topItems.map((i) => i.id));
  for (const id of ['s1', 'd1', 'd2', 'd3', 'd4']) {
    if (!topIds.has(id)) {
      errors.push(`图顶层应含判断方法 s1 与诊断症状 ${id}`);
    }
  }
  const dOnMiddle = (middle.items ?? []).filter((i) => /^d\d$/.test(i.id ?? ''));
  if (dOnMiddle.length > 0) {
    errors.push('图中间层不得混入诊断症状 d1–d4（应放在顶层）');
  }

  const middleIds = (middle.items ?? []).map((i) => i.id);
  const reasonIds = new Set(middleIds);
  const gItems = (middle.items ?? []).filter((i) => i.id?.startsWith('g'));
  if (gItems.length !== 3 || middleIds.length !== 3) {
    errors.push('图中间层应正好三条重排后的理由 g1–g3');
  }

  for (let i = 0; i < 3; i++) {
    const item = middle.items?.find((r) => r.id === `g${i + 1}`);
    if (item && item.text !== LESSON34_REASON_TITLES[i]) {
      errors.push(`图解 g${i + 1} 应与理由标题逐字一致`);
    }
  }

  if (!/并列理由/.test(middle.label ?? '')) {
    errors.push('图中间层标签应标明并列理由（不宜再用「症状」）');
  }

  if (!/d3|顺序/.test(JSON.stringify(topItems))) {
    errors.push('图顶层应点出主要缺顺序的症状条目（d3）');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 9) {
    errors.push('图底层应含玩具柜案例九条事实');
  }

  for (const snippet of LESSON34_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f5: 'g1',
    f1: 'g2',
    f2: 'g2',
    f3: 'g2',
    f4: 'g2',
    f8: 'g2',
    f6: 'g3',
    f7: 'g3',
    f9: 'g3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON34_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON34_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON35_RECAP_LESSON34 =
  '回顾第 34 课——先判断草稿主要缺哪一项检查；只缺一项就先做那一项；三项都缺则按第 32、33 课的「分组 → 纵向 → 顺序」改稿；事实与不确定性保持原样。';

const LESSON35_ONE_LINER =
  '拿到一篇毛病草稿后，先对照症状判断主要缺分组、纵向还是顺序中的哪一项；只缺一项就只做那一项检查并改稿；三项都缺则按「分组 → 纵向 → 顺序」依次改；改完仍用原事实与原有不确定性。';

const LESSON35_CONCLUSION =
  '总判断：不宜现在就宣布周末上午全面改成两个固定时段开箱消毒轮换后再上架绘本；应先核对活动室侧墙开箱消毒操作会不会挡住安全出口示意贴，再看清试轮换样本与口头反馈记录，然后才核对值班图书志愿者能否在固定时段兼顾读者问询台答疑交接；其后可再考虑一次限定范围的试轮换。「两周」为限定试轮换实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';

const LESSON35_REASON_TITLES = [
  '合规与疏散指引：侧墙开箱消毒操作会不会挡安全出口示意贴还不确定，应最先核对，以免尚未核对就安排试轮换。',
  '试轮换与反馈记录：两周试轮换样本好像还不够、感受不一，口头反馈还不确定能否支撑改全线。',
  '值班人手与轮换表：固定时段引导要占用志愿者时间，周六上午还要对接读者问询台答疑交接，是否能换班还不确定，应排在看清试轮换之后。',
];

const LESSON35_FACT_SNIPPETS = [
  '活动室侧墙开箱消毒操作好像与固定时段重叠，还不确定会不会挡住安全出口示意贴。',
  '过去一年半周末上午多半是随取随还手写登记绘本，读者大概熟悉这一方式。',
  '近九个周末上午，取用登记好像总在十点前就满页，还不确定是不是每个周末都会这样。',
  '分段试轮换两周：有人说排队更清楚，也有人抱怨要等第二时段才能拿到消过毒的绘本，还不确定哪种声音更多。',
  '试轮换只覆盖七个周末上午，登记常用漂流箱的大约三十二户家庭，样本好像还不够代表全体。',
  '有人希望保留随取随还，也有人说固定时段可能减少争执；上周口头抱怨条数好像在一到两条之间波动，还没有连续六周的记录。',
  '有人只想取两本薄绘本，也有人更想一次借满一整袋轮换消毒；上个月读者群有两条消息说若拆时段可能减少来角边次数，条数好像太少，还不代表全体意愿。',
  '轮换登记表平板也许能拆成两个时段，但班表模板还没在周末高峰试过，还不确定同一上午能不能拆开登记。',
  '固定时段引导要占用值班图书志愿者大约三十五分钟；这人周六上午本来还要对接读者问询台答疑交接，是否能换班还没核对。',
];

export function validateLesson35Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第35课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON35_RECAP_LESSON34) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第34课一句话回顾逐字一致');
  }

  if (!/应用练习/.test(text) || !/不是阶段复习/.test(text)) {
    errors.push('应写明本课是应用练习，不是阶段复习');
  }

  if (!/先判断|缺哪一项|对症/.test(text)) {
    errors.push('应写明先判断缺哪一项并只做对症检查');
  }

  if (!/第\s*34/.test(text)) {
    errors.push('应回指第 34 课判断方法');
  }

  if (!/第\s*7\s*课/.test(text) || !/第\s*12\s*课/.test(text) || !/第\s*13\s*课/.test(text)) {
    errors.push('应回叙三项检查要点');
  }

  if (!/There are three reasons/i.test(text) || !/not an appropriate insight/i.test(text)) {
    errors.push(
      '应引用课程页 How to Look Critically at the Groupings 中 "There are three reasons" is not an appropriate insight',
    );
  }

  if (!/第\s*32|第\s*33/.test(text) || !/分组.*纵向.*顺序|分组 → 纵向 → 顺序/.test(text)) {
    errors.push('应写明三项都缺时回到第32、33课的分组→纵向→顺序');
  }

  if (!/教学设计/.test(text)) {
    errors.push('串联顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/Questioning the order of a grouping/i.test(text) || !/Questioning the problem-solving process/i.test(text)) {
    errors.push('宜标明 Pearson 公开目录 Part 2 三项 questioning 顺序与本系列课序不同');
  }

  if (!/Questioning the summary statement/i.test(text)) {
    errors.push('应引用 Pearson 公开目录 Questioning the summary statement（对应第 12 课纵向检查）');
  }

  if (!/relate vertically and horizontally/i.test(text)) {
    errors.push('应转述课程页 relate vertically and horizontally');
  }

  if (/第\s*36\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的第36课标题');
  }

  if (!/主要缺.*纵向|主要缺第\s*12\s*课纵向/.test(text)) {
    errors.push('主案例应判为主要缺第12课纵向（分组与顺序已合格）');
  }

  if (!/^sidebar_position:\s*36$/m.test(text)) {
    errors.push('sidebar_position 应为 36');
  }

  for (const snippet of LESSON35_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留绘本漂流箱案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON35_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON35_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/下月起必须全面/.test(verbose)) {
    errors.push('主案例啰嗦版宜示范结论过强（下月起必须全面改）');
  }

  if (verbose && /有三个理由/.test(verbose)) {
    errors.push('主案例啰嗦版分组应已合格，不宜仍用「有三个理由」占位');
  }

  if (verbose && !/合规与疏散指引/.test(verbose)) {
    errors.push('啰嗦版宜已有相称分组标题且合规块在最前（顺序已合格）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON35_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与课文一致：「${title.slice(0, 20)}…」`);
    }
  }

  if (
    /云岭社区|育儿玩具柜|晨曦路|雨具架|清源科技|预发|打气筒|便民生活舱/.test(caseBlock)
  ) {
    errors.push('本课主案例不宜重复前几课已用场景');
  }

  if (!/青梧里|绘本漂流箱|图书角/.test(caseBlock)) {
    errors.push('主案例宜使用青梧里社区图书角绘本漂流箱场景');
  }

  if (!/饮水处|滤芯/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（如饮水处滤芯提醒）');
  }

  if (!/同一批事实|不确定/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/先判断|第\s*12\s*课纵向|只做.*纵向/.test(text)) {
    errors.push('compareNotes 应点明先判断缺哪一项及本课主案例判定');
  }

  errors.push(...validateLesson35Diagram(root, text));

  if (!/correctId="C"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 C');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && !/溪声里|坐垫|爱心驿站/.test(microBlock)) {
    errors.push('MicroExercise 宜使用溪声里社区爱心驿站共享坐垫借用架场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/顺序|第\s*13\s*课|段尾/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先判断缺顺序');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON35_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第35课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-21"/.test(text) || !/^date:\s*2026-12-21$/m.test(text)) {
    errors.push('日期应为 2026-12-21（front matter 与 LessonChrome）');
  }

  return errors;
}

export function validateLesson35Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-35-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-35-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-35-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/先判断|缺哪一项|纵向/.test(diagram.caption ?? '')) {
    errors.push('图注应点明先判断缺哪一项检查或本课只做纵向');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!top) {
    errors.push('图缺少顶层');
  }
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }

  const topItems = top?.items ?? [];
  const topIds = new Set(topItems.map((i) => i.id));
  for (const id of ['s1', 'd1', 'd2', 'd3', 'd4']) {
    if (!topIds.has(id)) {
      errors.push(`图顶层应含判断方法 s1 与诊断症状 ${id}`);
    }
  }
  const dOnMiddle = (middle.items ?? []).filter((i) => /^d\d$/.test(i.id ?? ''));
  if (dOnMiddle.length > 0) {
    errors.push('图中间层不得混入诊断症状 d1–d4（应放在顶层）');
  }

  const middleIds = (middle.items ?? []).map((i) => i.id);
  const reasonIds = new Set(middleIds);
  const gItems = (middle.items ?? []).filter((i) => i.id?.startsWith('g'));
  if (gItems.length !== 3 || middleIds.length !== 3) {
    errors.push('图中间层应正好三条理由 g1–g3');
  }

  for (let i = 0; i < 3; i++) {
    const item = middle.items?.find((r) => r.id === `g${i + 1}`);
    if (item && item.text !== LESSON35_REASON_TITLES[i]) {
      errors.push(`图解 g${i + 1} 应与理由标题逐字一致`);
    }
  }

  if (!/并列理由/.test(middle.label ?? '')) {
    errors.push('图中间层标签应标明并列理由');
  }

  if (!/d2|纵向|绘本/.test(JSON.stringify(topItems))) {
    errors.push('图顶层应点出主要缺纵向的症状条目（d2）');
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 9) {
    errors.push('图底层应含绘本漂流箱案例九条事实');
  }

  for (const snippet of LESSON35_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'g1',
    f2: 'g2',
    f3: 'g2',
    f4: 'g2',
    f5: 'g2',
    f6: 'g2',
    f7: 'g3',
    f8: 'g3',
    f9: 'g3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON35_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON35_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON36_RECAP_LESSON35 =
  '回顾第 35 课——拿到一篇毛病草稿后，先对照症状判断主要缺分组、纵向还是顺序中的哪一项；只缺一项就只做那一项检查并改稿；三项都缺则按「分组 → 纵向 → 顺序」依次改；事实与不确定性措辞保持原样。';

const LESSON36_ONE_LINER =
  '间隔回顾第 4 课：先想清楚读者此刻心里的问题，总观点要先回答这个问题，而不是你随手想到的另一个话题。';

const LESSON36_POINT_1 =
  '读者收到你的消息时，心里往往已经有一个**具体问题**（例如「今晚改签还是明早留人配合」），不是抽象话题（例如「检修值不值得」）。';

const LESSON36_POINT_2 =
  '**顶端总观点**要先接住这个具体问题，再往下展开理由；不是先写作者更想聊的评价或背景。';

const LESSON36_POINT_3 =
  '**图解与正文**：读者心里的问题可以写在图注或情景里；**顶端一层只放回答该问题的总判断**，不要把「读者的问题」和并列理由放在同一层，造成混层。';

const LESSON36_POINT_4 =
  '事实与不确定性：答对问题之后，仍只使用与啰嗦版**同一批**事实；「好像」「有人说」「还不确定」保持原样，不能借「对准问题」偷偷加码。';

const LESSON36_CONCLUSION =
  '我建议你今晚先尝试改签到晚上那班城际快线；若改签不成，再请房东确认能否把检修改到周日。两路都走不通时，明早由我留在租房配合九点到十一点的排污阀检修，你再出门赶邻市答辩。';

const LESSON36_CONCLUSION_BANNED = ['明晚', '周日下午'];

function lesson36ConclusionBannedErrors(conclusionText, contextLabel) {
  const errors = [];
  for (const banned of LESSON36_CONCLUSION_BANNED) {
    if (conclusionText.includes(banned)) {
      errors.push(`${contextLabel}不得出现「${banned}」`);
    }
  }
  return errors;
}

const LESSON36_REASON_TITLES = [
  '行程冲突：明早八点半要坐城际快线出发，与九点到十一点检修窗直接撞上。',
  '检修需在场：排污阀上门检修一般要有人配合开门并留守到结束。',
  '改签与改期余地：晚上那班好像还有票、周日房东好像还能再约，还不确定哪条路更省事。',
];

const LESSON36_PARCEL_SNIPPET = '门口快递柜取件码明天中午失效，记得取。';

const LESSON36_FACT_SNIPPETS = [
  '明早八点半你要坐城际快线去邻市答辩。',
  '房东通知明早九点到十一点上门检修热水器排污阀。',
  '检修排污阀一般要有人配合开门并在场。',
  '晚上那班城际快线好像还有票，还不确定改签费多少。',
  '房东周日好像也能再约检修，还不确定。',
];

/**
 * Lesson 36 semantics: interval review — reader's question (lesson 4).
 */
export function validateLesson36Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第36课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON36_RECAP_LESSON35) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第35课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔回顾第\s*4\s*课|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第4课读者心里的问题');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿课/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/不整篇重讲第\s*4\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第4课');
  }

  if (!/第\s*8\s*课/.test(text) || !/第\s*11\s*课/.test(text)) {
    errors.push('应区分第8课情景、第11课复杂情境界定，不把二者当作本课核心');
  }

  if (!/不把第\s*7、12、13\s*课|不把第\s*7\s*、\s*12\s*、\s*13\s*课/.test(text)) {
    errors.push('应写明不把第7、12、13课三项检查串起来整篇重讲');
  }

  if (!/第\s*34|第\s*35/.test(text)) {
    errors.push('应点明第34、35课刚完成判断缺哪一项检查');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/answer that question/i.test(text)) {
    errors.push('应转述课程页 organize points needed to answer that question');
  }

  if (!/identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述首页 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/不展开 SCQ|SCQ 的完整步骤/.test(text)) {
    errors.push('应写明不展开 SCQ 完整步骤');
  }

  if (!/guide the reader down the pyramid/i.test(text)) {
    errors.push('应转述概念页 guide the reader down the pyramid');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/pyramid structure/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍中的 pyramid structure');
  }

  if (!text.includes(LESSON36_POINT_1)) {
    errors.push('教学设计第1条应与课文逐字一致');
  }
  if (!text.includes(LESSON36_POINT_2)) {
    errors.push('教学设计第2条应与课文逐字一致');
  }
  if (!text.includes(LESSON36_POINT_3)) {
    errors.push('教学设计第3条应与课文逐字一致（含混层警示）');
  }
  if (!text.includes(LESSON36_POINT_4)) {
    errors.push('教学设计第4条应与课文逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('四条说明与串联顺序应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明串联顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先口头复述读者心里的问题/.test(text)) {
    errors.push('正文应写明教学设计第一步：先口头复述读者心里的问题');
  }
  if (!/再写顶端总判断/.test(text)) {
    errors.push('正文应写明教学设计第二步：再写顶端总判断');
  }
  if (!/最后才选理由与事实/.test(text)) {
    errors.push('正文应写明教学设计第三步：最后才选理由与事实');
  }

  if (!/读者心里的问题|答非所问/.test(text)) {
    errors.push('应强调顶端须对准读者心里的问题');
  }

  if (!/混层/.test(text)) {
    errors.push('应警示不要把读者问题与并列理由放在同一层');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*37\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*37$/m.test(text)) {
    errors.push('sidebar_position 应为 37');
  }

  for (const snippet of LESSON36_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留合租房检修案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '有人说', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON36_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON36_CONCLUSION）');
  }
  errors.push(
    ...lesson36ConclusionBannedErrors(structuredConclusion, '第36课读者可见结论（CaseCompare）'),
  );

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/值得配合|照顾好/.test(verbose)) {
    errors.push('啰嗦版宜示范答非所问（评价检修值不值得配合）');
  }

  if (verbose && !/能效|论坛里口碑/.test(verbose)) {
    errors.push('啰嗦版宜含与读者问题无关的旁支评价（如能效、论坛口碑）');
  }

  if (verbose && !verbose.includes(LESSON36_PARCEL_SNIPPET)) {
    errors.push('啰嗦版宜含快递柜取件码旁支');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/啰嗦版主要在|答非所问|值不值得/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版在答另一个问题');
  }

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON36_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }

  if (caseBlock && /title:\s*'[^']*快递柜/.test(text)) {
    errors.push('结构版不得把快递柜旁支升格为一条理由');
  }

  if (
    /周四.*培训|方案初稿|协调会|绘本漂流箱|图书角|青梧里|溪声里|血压计|养老驿站|静音舱|滨江社区/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复第4课或前几课已用场景');
  }

  if (!/合租房|热水器|城际快线|排污阀/.test(caseBlock)) {
    errors.push('主案例宜使用合租房热水器检修与城际快线答辩场景');
  }

  if (/周五中午前要交方案|周四公司可选培训/.test(text)) {
    errors.push('不宜重复第4课培训交稿案例');
  }

  errors.push(...validateLesson36Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /合租房|热水器|城际快线|排污阀|绘本|血压计|静音舱|溪声里|青梧里|协调会|方案初稿|培训/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或第4课主案例场景');
  }
  if (microBlock && !/合唱|试听带|礼堂彩排/.test(microBlock)) {
    errors.push('MicroExercise 宜用小区合唱队试听带与彩排场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/读者|周四|彩排/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先回答读者问题');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/混响|挺有帮助|提高水平/.test(optionA)) {
      errors.push('MicroExercise A 宜体现答非所问（评价彩排好不好）');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/我建议/.test(optionB)) {
      errors.push('MicroExercise B 应先回答读者问题（含明确建议）');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON36_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第36课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-22"/.test(text) || !/^date:\s*2026-12-22$/m.test(text)) {
    errors.push('日期应为 2026-12-22（front matter 与 LessonChrome）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('不应编造具体引语页码');
  }

  if (/本课已讲完.*SCQ|今天教完.*SCQ|已掌握.*SCQ 步骤/.test(text)) {
    errors.push('不要把 SCQ 完整步骤写成本课已教完');
  }

  return errors;
}

export function validateLesson36Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-36-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-36-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-36-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/读者心里的问题|城际快线|改签|留人/.test(diagram.caption ?? '')) {
    errors.push('图注应写明读者心里的问题');
  }
  if (!/混层|同一层/.test(diagram.caption ?? '')) {
    errors.push('图注应警示不要把读者问题与并列理由放在同一层');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  const bottom = diagram.levels?.find((l) => l.layer === 'bottom');

  if (!top || !middle || !bottom) {
    errors.push('图应含 top / middle / bottom 三层');
    return errors;
  }

  const topItems = top.items ?? [];
  if (topItems.length !== 1) {
    errors.push('图顶层应只有一条总判断（不把读者问题与理由混层）');
  }

  const topText = topItems[0]?.text ?? '';
  if (topText !== LESSON36_CONCLUSION) {
    errors.push('图顶层总判断应与 LESSON36_CONCLUSION 逐字一致');
  }
  errors.push(...lesson36ConclusionBannedErrors(topText, '第36课读者可见结论（图解顶层）'));

  if (!/回答读者心里的问题/.test(top.label ?? '')) {
    errors.push('图顶层标签应标明回答读者心里的问题');
  }

  const middleItems = middle.items ?? [];
  if (middleItems.length !== 3) {
    errors.push('图中间层应正好三条理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = middleItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON36_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const reasonIds = new Set(middleItems.map((i) => i.id));
  const facts = bottom.items ?? [];
  if (facts.length !== 5) {
    errors.push('图底层应含合租房检修案例五条事实');
  }

  for (const snippet of LESSON36_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1a: 'r1',
    f1b: 'r1',
    f2a: 'r2',
    f3a: 'r3',
    f3b: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON36_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON36_CONCLUSION 逐字一致');
  }

  if (middleItems.some((i) => /\？|要不要改签/.test(i.text ?? ''))) {
    errors.push('图中间层不宜把读者问题句式放进并列理由');
  }

  return errors;
}

const LESSON37_RECAP_LESSON36 =
  '回顾第 36 课——先想清楚读者此刻心里的问题，顶端总观点要先回答这个问题，而不是你随手想到的另一个话题。';

const LESSON37_ONE_LINER =
  '拿到一篇答非所问的草稿后，先复述读者心里的具体问题，再把顶端改成直接回答这个问题，理由和事实只收能支撑这个回答的；改完仍用原事实与原有不确定性。';

const LESSON37_POINT_1 =
  '读者收到你的消息时，心里往往已经有一个**具体问题**（例如「下周二停线配合抽检，还是改周四保周三参观」），不是抽象话题（例如「螺栓抽检值不值得配合」）。';

const LESSON37_POINT_2 =
  '**顶端总观点**要先接住这个具体问题，再往下展开理由；不是先写作者更想聊的评价或背景。';

const LESSON37_POINT_3 =
  '**图解与正文**：读者心里的问题可以写在图注或情景里；**顶端一层只放回答该问题的总判断**，不要把「读者的问题」和并列理由放在同一层，造成混层。';

const LESSON37_POINT_4 =
  '事实与不确定性：答对问题之后，仍只使用与啰嗦版**同一批**事实；「好像」「有人说」「还不确定」保持原样，不能借「对准问题」偷偷加码。';

const LESSON37_CONCLUSION =
  '我建议先请保养组确认能否把侧护栏螺栓扭矩抽检改到周四下午；若改期不成，再核对周二下午停线是否会挤占周三参观前的开机与点位准备时间。';

/** 啰嗦版未引入的人选/顶班/资格表述，不得出现在第37课读者可见正文 */
const LESSON37_FORBIDDEN_PHRASES = ['顶班', '另一位', '签字资格'];

const LESSON37_VERBOSE_TOP = '总体来说做好侧护栏螺栓扭矩抽检对班组安全文化挺重要，我建议积极配合这次抽检。';

const LESSON37_REASON_TITLES = [
  '参观优先：下周三上午客户参观试运行，与下周二下午两点到五点抽检窗时间紧挨。',
  '停线与签字：螺栓扭矩抽检时该段包装线要停线，还要班组长到场签字。',
  '改期余地：周四下午保养组好像还能再开一次侧护栏抽检窗口，还不确定是不是一定空得出。',
];

const LESSON37_MICROWAVE_SNIPPET = '茶水间本周五别忘了擦拭微波炉内胆，与停线选择无关。';

const LESSON37_FACT_SNIPPETS = [
  '下周三上午十点半有客户来参观一号包装线试运行。',
  '设备保养组提议下周二下午两点到五点对侧护栏做螺栓扭矩抽检。',
  '螺栓扭矩抽检时该段包装线要停线，还要班组长到场签字。',
  '周四下午保养组好像还能再开一次侧护栏抽检窗口，还不确定是不是一定空得出。',
  '周二停线会不会挤占周三参观前的开机与点位准备时间，还不确定要停多久。',
];

/**
 * Lesson 37 semantics: application — reader's question (lesson 4 / 36).
 */
export function validateLesson37Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第37课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON37_RECAP_LESSON36) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第36课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改稿|答非所问/.test(text)) {
    errors.push('应写明本节是应用练习：把第4课/第36课对准读者问题用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不是间隔复习/.test(text)) {
    errors.push('应点出本课不是间隔复习课');
  }

  if (!/不整篇重讲第\s*4\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第4课');
  }

  if (!/不整篇重讲第\s*36\s*课|第\s*36\s*课复习/.test(text)) {
    errors.push('应点出第36课或写明不整篇重讲第36课');
  }

  if (!/第\s*8\s*课/.test(text) || !/第\s*11\s*课/.test(text)) {
    errors.push('应区分第8课情景、第11课复杂情境界定，不把二者当作本课核心');
  }

  if (!/不把第\s*7、12、13\s*课|不把第\s*7\s*、\s*12\s*、\s*13\s*课/.test(text)) {
    errors.push('应写明不把第7、12、13课及第34、35课三项检查串起来整篇重讲');
  }

  if (!/第\s*34|第\s*35/.test(text)) {
    errors.push('应点明第34、35课已练过判断缺哪一项检查');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/answer that question/i.test(text)) {
    errors.push('应转述课程页 organize points needed to answer that question');
  }

  if (!/identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述首页 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/不展开 SCQ|SCQ 的完整步骤/.test(text)) {
    errors.push('应写明不展开 SCQ 完整步骤');
  }

  if (!/guide the reader down the pyramid/i.test(text)) {
    errors.push('应转述概念页 guide the reader down the pyramid');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/pyramid structure/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍中的 pyramid structure');
  }

  if (!text.includes(LESSON37_POINT_1)) {
    errors.push('教学设计第1条应与课文逐字一致');
  }
  if (!text.includes(LESSON37_POINT_2)) {
    errors.push('教学设计第2条应与课文逐字一致');
  }
  if (!text.includes(LESSON37_POINT_3)) {
    errors.push('教学设计第3条应与课文逐字一致（含混层警示）');
  }
  if (!text.includes(LESSON37_POINT_4)) {
    errors.push('教学设计第4条应与课文逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('四条说明与应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用步骤是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先口头复述读者心里的问题/.test(text)) {
    errors.push('正文应写明教学设计第一步：先口头复述读者心里的问题');
  }
  if (!/再写顶端总判断/.test(text)) {
    errors.push('正文应写明教学设计第二步：再写顶端总判断');
  }
  if (!/最后才选理由与事实/.test(text)) {
    errors.push('正文应写明教学设计第三步：最后才选理由与事实');
  }

  if (!/改稿过程|复述问题.*改顶端/.test(text)) {
    errors.push('应有「改稿过程」类折叠块展示复述问题、改顶端、筛理由');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*38\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*38$/m.test(text)) {
    errors.push('sidebar_position 应为 38');
  }

  for (const snippet of LESSON37_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留包装线抽检案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '有人说', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON37_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON37_CONCLUSION）');
  }

  for (const phrase of LESSON37_FORBIDDEN_PHRASES) {
    if (text.includes(phrase)) {
      errors.push(`第37课读者可见正文不应出现啰嗦版没有的「${phrase}」`);
    }
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/安全文化|积极配合/.test(verbose)) {
    errors.push('啰嗦版宜示范答非所问（评价螺栓抽检值不值得配合）');
  }

  if (verbose && !/材料标称强度|响应速度好像/.test(verbose)) {
    errors.push('啰嗦版宜含与读者问题无关的旁支评价（如材料强度、响应口碑）');
  }

  if (verbose && !verbose.includes(LESSON37_MICROWAVE_SNIPPET)) {
    errors.push('啰嗦版宜含茶水间微波炉旁支');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/啰嗦版主要在|答非所问|值不值得|安全文化/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版在答另一个问题');
  }

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON37_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }

  if (caseBlock && /title:\s*'[^']*微波炉/.test(text)) {
    errors.push('结构版不得把微波炉旁支升格为一条理由');
  }

  if (
    /合租房|热水器|城际快线|排污阀|绘本漂流箱|青梧里|合唱队|试听带|方案初稿|周四公司可选培训/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复第4课或第36课已用场景');
  }

  if (!/包装线|螺栓扭矩|侧护栏|客户参观/.test(caseBlock)) {
    errors.push('主案例宜使用包装线侧护栏抽检与客户参观场景');
  }

  if (/周五中午前要交方案|周四公司可选培训/.test(text)) {
    errors.push('不宜重复第4课培训交稿案例');
  }

  errors.push(...validateLesson37Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /合租房|热水器|城际快线|排污阀|包装线|螺栓扭矩|合唱队|试听带|方案初稿|培训/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或第4课主案例场景');
  }
  if (microBlock && !/书法班|临帖交流|布展/.test(microBlock)) {
    errors.push('MicroExercise 宜用老年大学书法班临帖交流与布展场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/读者|周四|交流会/.test(explanation)) {
      errors.push('MicroExercise 解析应点明先回答读者问题');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/挺有帮助|打底子|用笔/.test(optionA)) {
      errors.push('MicroExercise A 宜体现答非所问（评价临帖交流好不好）');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/我建议/.test(optionB)) {
      errors.push('MicroExercise B 应先回答读者问题（含明确建议）');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON37_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第37课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-23"/.test(text) || !/^date:\s*2026-12-23$/m.test(text)) {
    errors.push('日期应为 2026-12-23（front matter 与 LessonChrome）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('不应编造具体引语页码');
  }

  if (!text.includes(LESSON37_VERBOSE_TOP)) {
    errors.push('改稿过程应逐字写出啰嗦版顶端（LESSON37_VERBOSE_TOP）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l37 = roadmap.lessons?.find((l) => l.lesson === 37);
      if (!l37 || l37.title !== '应用：先弄清读者心里的问题') {
        errors.push('路线图应有第 37 课「应用：先弄清读者心里的问题」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  return errors;
}

export function validateLesson37Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-37-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-37-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-37-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/读者心里的问题|停线|改到周四|客户参观/.test(diagram.caption ?? '')) {
    errors.push('图注应写明读者心里的问题');
  }
  if (!/混层|同一层/.test(diagram.caption ?? '')) {
    errors.push('图注应警示不要把读者问题与并列理由放在同一层');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  const bottom = diagram.levels?.find((l) => l.layer === 'bottom');

  if (!top || !middle || !bottom) {
    errors.push('图应含 top / middle / bottom 三层');
    return errors;
  }

  const topItems = top.items ?? [];
  if (topItems.length !== 1) {
    errors.push('图顶层应只有一条总判断（不把读者问题与理由混层）');
  }

  const topText = topItems[0]?.text ?? '';
  if (topText !== LESSON37_CONCLUSION) {
    errors.push('图顶层总判断应与 LESSON37_CONCLUSION 逐字一致');
  }

  if (!/回答读者心里的问题/.test(top.label ?? '')) {
    errors.push('图顶层标签应标明回答读者心里的问题');
  }

  const middleItems = middle.items ?? [];
  if (middleItems.length !== 3) {
    errors.push('图中间层应正好三条理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = middleItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON37_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const reasonIds = new Set(middleItems.map((i) => i.id));
  const facts = bottom.items ?? [];
  if (facts.length !== 5) {
    errors.push('图底层应含包装线抽检案例五条事实');
  }

  for (const snippet of LESSON37_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1a: 'r1',
    f1b: 'r1',
    f2a: 'r2',
    f3a: 'r3',
    f3b: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON37_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON37_CONCLUSION 逐字一致');
  }

  if (middleItems.some((i) => /下周二停线配合抽检还是/.test(i.text ?? ''))) {
    errors.push('图中间层不宜把读者问题句式放进并列理由');
  }

  return errors;
}

const LESSON38_RECAP_LESSON37 =
  '回顾第 37 课——拿到一篇答非所问的毛病草稿后，先复述读者心里的具体问题，再把顶端改成直接回答这个问题，理由和事实只收能支撑这个回答的；改完仍用原事实与原有不确定性。';

const LESSON38_ONE_LINER =
  '间隔回顾第 11 课：动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。';

const LESSON38_POINT_1 =
  '先能用一句话把「本文要回答的问题」说清楚，再组织金字塔和动笔；不要还没界定问题就开始写方案。';

const LESSON38_POINT_2 =
  '「问题」不是解决方案。把「我们应该上新系统 / 应该扩容 / 应该换智能存取柜」当成已经成立的问题，往往跳过了真正要先弄清的问题（例如：差错究竟怎样出现？现在要不要换柜？）。';

const LESSON38_POINT_3 =
  '在复杂情境里，要分清：问题是怎样出现的，与现在该如何解决。两者都可以写，但必须先想清楚本文到底回答哪一个，或如何有层次地分开写；不要把症状、原因、现成方案和旁枝抱怨搅成一堆。';

const LESSON38_POINT_4 =
  '事实与不确定性：界定问题之后，仍只使用与啰嗦版**同一批**事实；「好像」「可能」「还不确定」保持原样，不能借「写清问题」偷偷加码。';

const LESSON38_CONCLUSION =
  '本文要回答：在申请人真实提交流程尚未试、退回抬头究竟多大程度上来自口径换版与截止争议、内部参阅稿算不算已定政策尚未厘清前，现在要不要把「立刻全线停收 Word 电邮、只接受商业 SaaS」当作已经确定要答复的问题？总判断：不宜现在就对外宣布全线停收 Word 附件；可先在内部整理四月版与六月版模板差异及两路签收规则对照表（原创教学建议：供经办传阅核对，不等于已批准改流程或停收 Word）；再据经办记录判断 SaaS 试点联调能否排期；不等于已批准采购，也不等于元月全面上线已定。';

const LESSON38_REASON_TITLES = [
  '口径与受理争议：消防安全附件换版、病休副岗截止日与双通道签收规则可能叠加，本文主要答「现在要不要把全线 SaaS 当既定问题」；「如何出现」作支撑层，成因尚未查清则不冒充完整成因故事。',
  '试点方案压力：SaaS 报价与内部参阅稿不能把「必须全线线上」误当成已界定的问题；真实提交流程尚未试。',
  '组织准备与微型样本：热线轮值未凑齐、微信群版本追问几条记录，尚不足以支撑立刻对外宣布全线停收 Word。',
];

const LESSON38_SIDE_SNIPPET = '仓库门口元旦灯笼彩排线记得收回，别挡消防通道。';

const LESSON38_FACT_SNIPPETS = [
  '今年四月区文旅口更新消防安全附件口径，旧版 Word 模板第三章仍在部分街镇共享文件夹流转，还不确定是否每位摊主申请人都收到修订提示。',
  '十月中旬主赛场经办短暂病休，副岗按内网备忘把收件截止日从公布稿提前了五个工作日；内部对「迟交是否一律计为形式审查不通过」说法不一，还不确定这与近月退回率抬头是否同一类情形。',
  '并行保留电邮 Word 打包与窗口纸质递交，八月以来电邮占比抬高，但书面规程未写清以哪一路签收时间为准，可能与卷宗版本混用有关，还不确定。',
  '区信创办送来商业在线表单 SaaS 试点报价与实施方案，电子公章与申请人微信端填表联动好像在经办电脑上演示过，申请人真实提交流程与政务外网接口尚未试，还不确定能否赶上本季终审窗口。',
  '主任办公会流转过一份「拟订元月全面只收 SaaS 上传」内部参阅稿，标注非最终定稿；个别街镇同志已据此口头通知协办方备货，但双语志愿者讲解新增美食品类附表轮班表好像还没敲定。',
  '有退休档案件员愿在工作日晚间接听材料咨询电话，愿意轮值的名单还在凑；协办微信小群里约三四条追问「究竟用四月版还是六月版表格」的记录，还不代表全体承办同事感受。',
];

/** @type {string[]} Lesson 11 parallel skeleton — must not reappear in lesson 38 facts */
const LESSON38_BANNED_FACT_PATTERNS = [
  '两年来惯用',
  '承办同事一般熟悉附件清单',
  '对接志愿者更替更勤，材料命名与缺页备注习惯更杂',
  '附录 B 签章页缺失或与模板页码对不上',
  '培训新志愿者熟记二十多类材料表单好像还要三周',
  '坊间互助帖吐槽「退回原因看不懂」',
];

/**
 * Lesson 38 semantics: interval review — define problem before writing (lesson 11).
 */
export function validateLesson38Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第38课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON38_RECAP_LESSON37) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第37课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔回顾第\s*11\s*课|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第11课写之前先把问题想清楚');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿课/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/不整篇重讲第\s*11\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第11课');
  }

  if (!/第\s*37\s*课/.test(text) || !/往前退一步|界定本文/.test(text)) {
    errors.push('应衔接第37课：顶端对准读者问题之后，动笔前界定本文要回答的问题');
  }

  if (!/第\s*8\s*课/.test(text) || !/第\s*4\s*课|第\s*36/.test(text)) {
    errors.push('应区分第8课情景、第4/36–37课读者问题，不把二者当作本课核心');
  }

  if (!/不把第\s*7、12、13\s*课|不把第\s*7\s*、\s*12\s*、\s*13\s*课/.test(text)) {
    errors.push('应写明不把第7、12、13课及第34、35课三项检查串起来整篇重讲');
  }

  if (!/How to Define a Problem/i.test(text)) {
    errors.push('应引用课程页 How to Define a Problem');
  }

  if (
    !/how a problem arose|问题如何出现|怎样出现/.test(text)
    || !/how to resolve|如何解决|怎样解决/.test(text)
  ) {
    errors.push('应转述课程页复杂情境下「问题如何出现」与「如何解决」并存的表述');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/Define complex problems/i.test(text)) {
    errors.push('应转述 Pearson Define complex problems and set the objective');
  }

  if (!text.includes(LESSON38_POINT_1)) {
    errors.push('教学设计第1条应与课文逐字一致');
  }
  if (!text.includes(LESSON38_POINT_2)) {
    errors.push('教学设计第2条应与课文逐字一致');
  }
  if (!text.includes(LESSON38_POINT_3)) {
    errors.push('教学设计第3条应与课文逐字一致');
  }
  if (!text.includes(LESSON38_POINT_4)) {
    errors.push('教学设计第4条应与课文逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('四条说明与三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明三步是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先口头写出「本文要回答的问题」/.test(text)) {
    errors.push('正文应写明教学设计第一步：先口头写出本文要回答的问题');
  }
  if (!/再分清「问题怎样出现」与「现在怎样解决」/.test(text)) {
    errors.push('正文应写明教学设计第二步：再分清如何出现与如何解决');
  }
  if (!/最后才选理由与事实/.test(text)) {
    errors.push('正文应写明教学设计第三步：最后才选理由与事实');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*39\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*39$/m.test(text)) {
    errors.push('sidebar_position 应为 39');
  }

  for (const snippet of LESSON38_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留文化节申报案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON38_BANNED_FACT_PATTERNS) {
    if (text.includes(banned)) {
      errors.push(`第38课事实不宜回到第11课平行骨架：「${banned.slice(0, 18)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON38_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON38_CONCLUSION）');
  }

  if (!structuredConclusion.includes('本文要回答')) {
    errors.push('结构版结论应先写清本文要回答的问题');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须全面启用|一律停止受理 Word|全面 SaaS/.test(verbose)) {
    errors.push('啰嗦版宜把 SaaS 方案误当成问题或过早宣布停收 Word');
  }

  if (verbose && !/肯定是承办单位不肯|四月版作废|就等于定了/.test(verbose)) {
    errors.push('啰嗦版宜把不确定升格为确定因果或把参阅稿当成已定政策');
  }

  if (verbose && !verbose.includes(LESSON38_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含仓库门口灯笼彩排旁支');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/界定|本文要回答|搅|方案/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版未界定问题或把方案误当成问题');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON38_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }

  if (caseBlock && /title:\s*'[^']*灯笼|元旦灯笼彩排/.test(text.slice(text.indexOf('reasons'), text.indexOf('compareNotes')))) {
    errors.push('结构版不得把仓库门口灯笼旁支升格为一条理由');
  }

  if (
    /工具屋|扫码自助柜|纸质登记簿借还|包装线|螺栓扭矩|合租房|热水器|城际快线|布料角|四季布料|应急灯电池|智能存取柜|辅具轮椅/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复第11课或第36–37课已用场景');
  }

  if (!/邻里文化节|摊位许可|商业在线表单 SaaS|Word 打包/.test(caseBlock)) {
    errors.push('主案例宜使用邻里文化节摊位许可与 Word/SaaS 申报场景');
  }

  errors.push(...validateLesson38Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /工具屋|扫码柜|包装线|螺栓|合租房|热水器|应急灯电池|智能存取柜|体检预约|卫生院|邻里文化节|摊位许可|Word 模板打包电邮/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或第11课主案例场景');
  }
  if (microBlock && !/银龄研学巴士|微信群接龙|市级统一报名小程序/.test(microBlock)) {
    errors.push('MicroExercise 宜用银龄研学巴士报名与群接龙/市级小程序场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本文要回答|界定|写作目标/.test(optionB)) {
      errors.push('MicroExercise B 应先界定本文要回答的问题');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须|因此|理由一|别犹豫了|不再维护|只认市级/.test(optionA)) {
      errors.push('MicroExercise A 宜体现把方案误当成问题或过早行动');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/界定|误当成|问题/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否先界定问题');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON38_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第38课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-24"/.test(text) || !/^date:\s*2026-12-24$/m.test(text)) {
    errors.push('日期应为 2026-12-24（front matter 与 LessonChrome）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('不应编造具体引语页码');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l38 = roadmap.lessons?.find((l) => l.lesson === 38);
      if (!l38 || l38.title !== '间隔复习：写之前先把问题想清楚') {
        errors.push('路线图应有第 38 课「间隔复习：写之前先把问题想清楚」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  return errors;
}

export function validateLesson38Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-38-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-38-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-38-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/界定|本文要回答|问题想清楚/.test(diagram.caption ?? '')) {
    errors.push('图注应点明动笔前界定问题');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  const bottom = diagram.levels?.find((l) => l.layer === 'bottom');

  if (!top || !middle || !bottom) {
    errors.push('图应含 top / middle / bottom 三层');
    return errors;
  }

  const topItems = top.items ?? [];
  if (topItems.length !== 1) {
    errors.push('图顶层应只有一条总判断（问题界定与总判断写在同一条）');
  }

  const topText = topItems[0]?.text ?? '';
  if (topText !== LESSON38_CONCLUSION) {
    errors.push('图顶层总判断应与 LESSON38_CONCLUSION 逐字一致');
  }

  const middleItems = middle.items ?? [];
  if (middleItems.length !== 3) {
    errors.push('图中间层应正好三条理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = middleItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON38_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const reasonIds = new Set(middleItems.map((i) => i.id));
  const facts = bottom.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含文化节申报案例六条事实');
  }

  for (const snippet of LESSON38_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r1',
    f4: 'r2',
    f5: 'r2',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON38_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON38_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON39_RECAP_LESSON38 =
  '回顾第 38 课——间隔回顾第 11 课：动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。';

const LESSON39_ONE_LINER =
  '把第 11 课与第 38 课复习过的方法用到改稿上：动笔改写复杂情境的混乱草稿前，先用一句话界定「本文要回答的问题」，把「问题怎样出现」与「现在怎样解决」分开层次写，不把别人塞进来的现成方案误当成问题本身；改完仍用原事实与原有不确定性。';

const LESSON39_CONCLUSION =
  '本文要回答：在支付回调路径的慢请求还对不上完整 span、双写回滚与下游 WMS 签字回函尚未落实、两种路径的成本取舍好像还没开过评审的情况下，现在要不要立刻全线改迁托管 Kafka、停用 RabbitMQ？总判断：不宜现在就对外宣布停用 RabbitMQ；可先补齐采样与变更单对照并拉一次影子消费者有限窗口试跑（原创教学建议：限非大促夜班、不等于已批准采购或签约）；再据试跑与成本评审记录判断 Kafka 割接能否排期；不等于已批准十八个月合同，也不等于下月签约折扣已定。';

const LESSON39_REASON_TITLES = [
  '观测与排障缺口：采样下调后 span 对不上、手册缺负责人与变更单缺口可能叠加，本文主要答「现在要不要立刻全线改迁 Kafka」；「如何出现」作支撑层，根因尚未查清则不冒充完整成因故事。',
  '成本与回滚：十八个月起签与已预留续保费用形成预算张力，影子消费与混沌演练未在生产验证，不能把「必须迁移」误当成已界定的问题。',
  '下游兼容与催签：WMS 队列名写死且映射说明未获供应商回函，销售周报折扣不能冒充已定迁移窗口。',
];

const LESSON39_SIDE_SNIPPET = '会议室空气净化器滤芯申购提醒本周五截止，与迁移评审无关。';

const LESSON39_VERBOSE_TOP = '总的来说厂商说得对，我觉得应该积极配合全线改迁 Kafka。';

const LESSON39_FACT_SNIPPETS = [
  '二月起调用链采样率调到百分之一后，支付回调路径上的慢请求经常对不上完整 span，还不确定夜间超时主要卡在仓储读接口还是支付通知重试。',
  '值班手册上次大改在两年前，订单拆分新服务的接口负责人好像还没写进升级路径表，还不确定延误会不会拖长排障。',
  '大促闪购定时任务与消费者高峰重叠的窗口，内部有人说可能对 P99 有影响，但变更单里好像没记这次重叠策略，还不确定是否与近两周告警抬头同一类。',
  '云厂商 Kafka 报价含十八个月起签，财务同事说本季度运维预算已预留 RabbitMQ 续保费用，两种路径的成本取舍好像还没开过评审，还不确定。',
  '双写影子消费者只在开发集群跑过一周，生产回滚步骤 wiki 页面标注「可能过期」，正式混沌演练自二一年后再没排期，还不确定能否在本季大促前复测。',
  '老仓储 WMS 写死队列名 fulfill.events.v2，Kafka 主题映射说明好像还没得到 WMS 供应商签字回函；厂商销售在周报里催「下月签约享折扣」，还不代表架构委员会已定迁移窗口。',
];

/** @type {string[]} 与第38课六条事实模板对应的禁用措辞 */
const LESSON39_BANNED_FACT_PATTERNS = [
  '并行保留电邮 Word 打包',
  '并行保留 RabbitMQ 异步与消费者组内同步拉取',
  '书面运行手册未写清批处理窗口',
  '内部参阅稿',
  '参阅稿',
  '愿意轮值的名单还在凑',
  '群里约五六条追问',
  '协办微信小群里约三四条',
];

/**
 * Lesson 39 semantics: application — define problem before writing (lessons 11 & 38) on a draft.
 */
export function validateLesson39Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第39课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON39_RECAP_LESSON38) || !/上一课我们练过：/.test(text)) {
    errors.push('上节回顾应与规定的第38课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改稿|成因说明/.test(text)) {
    errors.push('应写明本节是应用练习：把第11课/第38课界定问题用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不是间隔复习/.test(text)) {
    errors.push('应点出本课不是间隔复习课');
  }

  if (!/不整篇重讲第\s*11\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第11课');
  }

  if (!/不整篇重讲第\s*38\s*课|第\s*38\s*课复习/.test(text)) {
    errors.push('应点出第38课或写明不整篇重讲第38课');
  }

  if (!/第\s*8\s*课/.test(text) || !/第\s*11\s*课/.test(text)) {
    errors.push('应区分第8课情景、第11课复杂情境界定，不把二者当作本课核心');
  }

  if (!/第\s*4\s*课|第\s*36|第\s*37/.test(text)) {
    errors.push('应区分第4/36–37课读者问题，不把顶端对准读者问题当作本课核心');
  }

  if (!/不把第\s*7、12、13\s*课|不把第\s*7\s*、\s*12\s*、\s*13\s*课/.test(text)) {
    errors.push('应写明不把第7、12、13课及第34、35课三项检查串起来整篇重讲');
  }

  if (!/How to Define a Problem/i.test(text)) {
    errors.push('应引用课程页 How to Define a Problem');
  }

  if (
    !/how a problem arose|问题如何出现|怎样出现/.test(text)
    || !/how to resolve|如何解决|怎样解决/.test(text)
  ) {
    errors.push('应转述课程页复杂情境下「问题如何出现」与「如何解决」并存的表述');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/Define complex problems/i.test(text)) {
    errors.push('应转述 Pearson Define complex problems and set the objective');
  }

  if (!text.includes(LESSON38_POINT_1)) {
    errors.push('教学设计第1条应与课文逐字一致');
  }
  if (!text.includes(LESSON38_POINT_2)) {
    errors.push('教学设计第2条应与课文逐字一致');
  }
  if (!text.includes(LESSON38_POINT_3)) {
    errors.push('教学设计第3条应与课文逐字一致');
  }
  if (!text.includes(LESSON38_POINT_4)) {
    errors.push('教学设计第4条应与课文逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('四条说明与应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用步骤是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先口头写出「本文要回答的问题」/.test(text)) {
    errors.push('正文应写明教学设计第一步：先口头写出本文要回答的问题');
  }
  if (!/再分清「问题怎样出现」与「现在怎样解决」，改顶端总判断/.test(text)) {
    errors.push('正文应写明教学设计第二步：再分清如何出现与如何解决并改顶端');
  }
  if (!/最后才选理由与事实/.test(text)) {
    errors.push('正文应写明教学设计第三步：最后才选理由与事实');
  }

  if (!/改稿过程|写出问题.*改顶端/.test(text)) {
    errors.push('应有「改稿过程」类折叠块展示写出问题、改顶端、筛理由');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*40\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*40$/m.test(text)) {
    errors.push('sidebar_position 应为 40');
  }

  for (const snippet of LESSON39_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留订单履约中间件案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON39_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON39_CONCLUSION）');
  }

  if (!structuredConclusion.includes('本文要回答')) {
    errors.push('结构版结论应先写清本文要回答的问题');
  }

  if (/当作已经确定要答复的问题/.test(structuredConclusion)) {
    errors.push('结论应写真实决策问题，勿用「当作已经确定要答复的问题」类元问题');
  }

  if (
    structuredConclusion
    && !/现在要不要立刻.*(全线|停用|改迁)/.test(structuredConclusion)
  ) {
    errors.push('结论中的本文要回答问题宜为「现在要不要立刻……」类真实决策句');
  }

  for (const banned of LESSON39_BANNED_FACT_PATTERNS) {
    if (caseBlock.includes(banned)) {
      errors.push(`第39课主案例事实不宜套用第38课模板：「${banned.slice(0, 18)}…」`);
    }
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/必须下月全线|RabbitMQ 一律下线|积极配合全线/.test(verbose)) {
    errors.push('啰嗦版宜把 Kafka 方案误当成问题或过早宣布停 RabbitMQ');
  }

  if (verbose && !verbose.includes(LESSON39_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含会议室滤芯申购旁支');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/界定|本文要回答|搅|方案/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版未界定问题或把方案误当成问题');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON39_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }

  if (caseBlock && /title:\s*'[^']*茶水间|除垢/.test(text.slice(text.indexOf('reasons'), text.indexOf('compareNotes')))) {
    errors.push('结构版不得把茶水间除垢旁支升格为一条理由');
  }

  if (
    /工具屋|扫码|邻里文化节|摊位许可|包装线|螺栓|合租房|热水器|应急灯|智能存取柜|辅具轮椅|银龄研学巴士/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复第11课、第38课或第36–37课已用场景');
  }

  if (!/订单履约|Kafka|RabbitMQ|支付回调|WMS/.test(caseBlock)) {
    errors.push('主案例宜使用订单履约中间件迁移与下游兼容场景');
  }

  if (caseBlock && !/调用链采样|影子消费者|十八个月起签/.test(caseBlock)) {
    errors.push('主案例宜用观测采样、成本合同与回滚边界等不同维度事实');
  }

  errors.push(...validateLesson39Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /工具屋|扫码柜|包装线|螺栓|邻里文化节|摊位许可|Kafka|RabbitMQ|订单履约|银龄研学巴士|微信群接龙|市级统一报名小程序/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或第11/38课主案例场景');
  }
  if (microBlock && /智慧食堂|称重|视觉秤|旧称重 SDK|并柜摆放|去皮归零/.test(microBlock)) {
    errors.push('MicroExercise 不应重复已废弃的智慧食堂换皮场景');
  }
  if (microBlock && !/供热|SCADA|OPC|换热|采暖/.test(microBlock)) {
    errors.push('MicroExercise 宜用区域供热 SCADA 与 OPC 采集场景');
  }

  if (microBlock && /愿意轮值的名单还在凑|方言场次谁牵头|参阅邮件都发了/.test(microBlock)) {
    errors.push('MicroExercise 事实结构不宜照搬第38课模板句');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/本文要回答/.test(optionB)) {
      errors.push('MicroExercise B 应直接写出本文要回答的真实决策问题');
    }
    if (optionB && !/总判断/.test(optionB)) {
      errors.push('MicroExercise B 应给出与问题对齐的总判断');
    }
    if (optionB && /若是，总判断/.test(optionB)) {
      errors.push('MicroExercise B 不宜使用「若是，总判断」类别扭措辞');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/别再拖|全线换|停用本地|偷懒|本采暖季前/.test(optionA)) {
      errors.push('MicroExercise A 宜体现把方案误当成问题或过早行动');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/界定|误当成|问题/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否先界定问题');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON39_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第39课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-25"/.test(text) || !/^date:\s*2026-12-25$/m.test(text)) {
    errors.push('日期应为 2026-12-25（front matter 与 LessonChrome）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('不应编造具体引语页码');
  }

  if (!text.includes(LESSON39_VERBOSE_TOP)) {
    errors.push('改稿过程应逐字写出啰嗦版顶端（LESSON39_VERBOSE_TOP）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l39 = roadmap.lessons?.find((l) => l.lesson === 39);
      if (!l39 || l39.title !== '应用：写之前先把问题想清楚') {
        errors.push('路线图应有第 39 课「应用：写之前先把问题想清楚」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  return errors;
}

export function validateLesson39Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-39-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-39-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-39-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/界定|本文要回答|应用/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用改稿前界定问题');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  const bottom = diagram.levels?.find((l) => l.layer === 'bottom');

  if (!top || !middle || !bottom) {
    errors.push('图应含 top / middle / bottom 三层');
    return errors;
  }

  const topItems = top.items ?? [];
  if (topItems.length !== 1) {
    errors.push('图顶层应只有一条总判断（问题界定与总判断写在同一条）');
  }

  const topText = topItems[0]?.text ?? '';
  if (topText !== LESSON39_CONCLUSION) {
    errors.push('图顶层总判断应与 LESSON39_CONCLUSION 逐字一致');
  }

  const middleItems = middle.items ?? [];
  if (middleItems.length !== 3) {
    errors.push('图中间层应正好三条理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = middleItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON39_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const reasonIds = new Set(middleItems.map((i) => i.id));
  const facts = bottom.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含订单履约中间件案例六条事实');
  }

  for (const snippet of LESSON39_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r1',
    f4: 'r2',
    f5: 'r2',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON39_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON39_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON40_RECAP_LESSON39 =
  '把第 11 课与第 38 课复习过的方法用到改稿上——动笔改写复杂情境的混乱草稿前，先用一句话界定「本文要回答的问题」，把「问题怎样出现」与「现在怎样解决」分开层次写，不把别人塞进来的现成方案误当成问题本身；改完仍用原事实与原有不确定性。';

const LESSON40_ONE_LINER =
  '间隔回顾第 8 课：用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案；事实与原有不确定性保持原样。';

const LESSON40_CHECK_8 =
  '用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。';

const LESSON40_SCQ_STEP_1 =
  '**情景（Situation）**：从读者已经知道、通常会接受的起点讲起，不要一上来就放有争议的判断。';

const LESSON40_SCQ_STEP_2 =
  '**变化（Complication）**：指出打破该情景、让人需要面对新情况的变化；中文也常译「复杂情况」，不必一定是刚发生的坏事。保留真实的不确定措辞。';

const LESSON40_SCQ_STEP_3 =
  '**问题（Question）**：这个变化在读者心里引出的那个问题；顶端答案要回答的正是这个问题。';

const LESSON40_CONCLUSION =
  '在测试环境据说对三个合成账户返回过成功 ACK、还不确定能否代表生产商户体量，标签对照表好像还在和总行账务中心核对、还没核对完是否全部字段可映射，短信模板试发点击率好像没有可比基线、还不确定的情况下，本季度仍可把 MT940 导出当作默认关账路径，并排做 ISO 只读影子 ingest（原创教学建议：两周样本窗口，不等于已批准对外切换）；不宜现在就通知商户「只认 ISO 对账单」。';

const LESSON40_DIAGRAM_TOP =
  '读者问「本季度仍默认用 MT940 关账，还是宣布只走 ISO 20022 ingest」：在测试环境据说对三个合成账户返回过成功 ACK、还不确定能否代表生产商户体量，标签对照表好像还在和总行账务中心核对、还没核对完是否全部字段可映射，短信模板试发点击率好像没有可比基线、还不确定的情况下，本季度仍可把 MT940 导出当作默认关账路径，并排做 ISO 只读影子 ingest（原创教学建议：两周样本窗口，不等于已批准对外切换）；不宜现在就通知商户「只认 ISO 对账单」。';

const LESSON40_REASON_TITLES = [
  '技术验证：测试环境 ACK 与影子 ingest 样本都偏窄，回滚标注可能过期，不宜立刻把 ISO ingest 定为唯一关账通道。',
  '账本映射：新兴市场科目标签对照好像还没核对完，硬切可能造成日终对账断档。',
  '商户触达与外部时点：借记短信仍绑 MT 批次号，过渡费率函是否构成刚性截止也还不确定，不宜现在就对外宣布只认 ISO 对账单。',
];

const LESSON40_SIDE_SNIPPET = '办公楼多肉植物浇灌轮值表本周五更新，与支付格式切换无关。';

const LESSON40_FACT_SNIPPETS = [
  '过去十八个月日终关账一直以 MT940 导出落入对账表，去年春季外审抽样对该路径未提出重大例外。',
  '主合作行上月发来 ISO 20022 切换函，名义切换窗口写在明年一季度；该行测试环境据说对三个合成账户返回过成功 ACK，还不确定能否代表生产商户体量。',
  '财务科新兴市场两条科目的标签对照表好像还在和总行账务中心核对，还没核对完是否全部字段可映射。',
  '商户运营组说借记短信模板仍写「以 MT 批次号查询」，在试点邮箱里试发过一版 ISO 文案，据说点击率好像没有可比基线，还不确定。',
  '清算组长在例会上提过并行跑 ISO 只读影子 ingest 两周，但值班 runbook 里回滚步骤标注可能过期，还不确定谁能在夜班签字切换。',
  '内部有人说若延期切换合作行可能加收过渡费，但费率函复印件好像还没法务归档，还不确定是否构成刚性截止。',
  '例会所列试点商户样本好像只有十三个，还不确定能否代表跨境长尾账户。',
];

/** @type {string[]} 第8课换皮骨架禁用 */
const LESSON40_BANNED_SKIN_PATTERNS = [
  '压轴抽奖',
  '捐步',
  '绿色食堂',
  '堂食午间排队补贴',
  '自带餐盒折扣',
  '预算与合规：餐补统筹池',
  '同事偏好：有人好像更看重午间',
  '营运节奏：十二月轮换菜单仍在收意见',
  '利用率大概七成',
  '茶水间聊天时好像更想保留',
];

/** @type {string[]} */
const LESSON40_BANNED_FACT_PATTERNS = [
  '财务同事说捐款入账可能要等新捐赠管理办法出台',
  '调用链采样率调到百分之一',
  'RabbitMQ',
  '并行保留电邮 Word 打包',
  '社区布料角',
  '四季布料角',
];

/**
 * Lesson 40 semantics: interval review — SCQ bring reader to question (lesson 8).
 */
export function validateLesson40Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第40课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON40_RECAP_LESSON39) || !/上一课.*第\s*39\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第39课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔回顾第\s*8\s*课|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第8课用情景把读者带到问题前');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿课/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/不整篇重讲第\s*8\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第8课');
  }

  if (!/第\s*11\s*课/.test(text) || !/第\s*38\s*课/.test(text) || !/第\s*39\s*课/.test(text)) {
    errors.push('应区分第11、38、39课界定问题，不把动笔前界定本文要回答的问题当作本课核心');
  }

  if (!/第\s*4\s*课|第\s*36/.test(text)) {
    errors.push('应区分第4/36–37课读者心里的问题，不把顶端对准读者问题当作本课核心');
  }

  if (!/不把第\s*7、12、13\s*课|不把第\s*7\s*、\s*12\s*、\s*13\s*课/.test(text)) {
    errors.push('应写明不把第7、12、13课及第34、35课三项检查串起来整篇重讲');
  }

  if (!/第\s*16\s*课/.test(text)) {
    errors.push('应点明第16课曾串联第8、9、11课，本课只单独回顾第8课');
  }

  if (!/SCQ Framework|identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述官网 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/How to Build a Pyramid|identify the reader's question/i.test(text)) {
    errors.push('应引用课程页 How to Build a Pyramid 与 identify the reader\'s question');
  }

  if (!/第\s*4\s*课|弄清读者心里的问题/.test(text)) {
    errors.push('应说明与第4课弄清读者心里的问题的衔接');
  }

  if (!text.includes(LESSON40_CHECK_8)) {
    errors.push('第8课要点表述应与已上线课文逐字一致');
  }

  if (!text.includes(LESSON40_SCQ_STEP_1)) {
    errors.push('SCQ 教学设计第1条应与第8课逐字一致');
  }
  if (!text.includes(LESSON40_SCQ_STEP_2)) {
    errors.push('SCQ 教学设计第2条应与第8课逐字一致');
  }
  if (!text.includes(LESSON40_SCQ_STEP_3)) {
    errors.push('SCQ 教学设计第3条应与第8课逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('SCQ 三步与串联顺序应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明间隔复习顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先写读者已接受的情景/.test(text)) {
    errors.push('正文应写明教学设计第一步：先写读者已接受的情景');
  }
  if (!/再点出打破平衡的变化/.test(text)) {
    errors.push('正文应写明教学设计第二步：再点出打破平衡的变化');
  }
  if (!/写出读者心里的问号/.test(text)) {
    errors.push('正文应写明教学设计第三步：写出读者心里的问号再答');
  }

  if (!/堆砌.*背景史|跳过变化直接/.test(text)) {
    errors.push('应对比堆砌无关背景史与省略变化直接抛方案为何让读者接不住');
  }

  if (!/先说结论|顶端答案/.test(text)) {
    errors.push('应点明问题清楚后仍先说结论，与第1课一致');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*41\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*41$/m.test(text)) {
    errors.push('sidebar_position 应为 41');
  }

  for (const snippet of LESSON40_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留跨境结算切换案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON40_BANNED_SKIN_PATTERNS) {
    if (text.includes(banned)) {
      errors.push(`第40课主案例不宜套用第8课骨架：「${banned.slice(0, 18)}…」`);
    }
  }

  for (const banned of LESSON40_BANNED_FACT_PATTERNS) {
    if (text.includes(banned)) {
      errors.push(`第40课事实不宜套用第11/16/38/39课案例：「${banned.slice(0, 18)}…」`);
    }
  }

  if (/结构版在结构版视图/.test(text)) {
    errors.push('compareNotes 不宜出现「结构版在结构版视图」类重复表述');
  }

  const hedgeTokens = ['好像', '可能', '还不确定', '据说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (caseBlock && !/scq=\{\{/.test(caseBlock)) {
    errors.push('CaseCompare 结构版应通过 scq 属性展示可读的情景、变化、问题三句');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON40_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON40_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/全面停用 MT940|只认 ISO/.test(verbose)) {
    errors.push('啰嗦版宜以尚未接受的「全面停用 MT940」或过强切换命令开场');
  }

  if (verbose && !verbose.includes(LESSON40_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含多肉植物浇灌旁支');
  }

  if (caseBlock && /预算与合规：|同事偏好：|营运节奏：/.test(caseBlock)) {
    errors.push('理由标题不宜沿用第8课「预算—偏好—节奏」三栏标签');
  }

  if (!/S→C→Q|情景.*变化.*问题/.test(text)) {
    errors.push('compareNotes 或正文应点明结构版先走 S→C→Q 再答');
  }

  if (!/同一批事实|相同事实|不确定/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON40_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }

  if (
    /年会抽奖|捐步|Kafka|RabbitMQ|邻里文化节|摊位许可|四季布料角|布料角|订单履约|银龄研学巴士|合租房热水器/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复第8、16、38、39课等已用场景');
  }

  if (!/MT940|ISO 20022|跨境商户结算/.test(caseBlock)) {
    errors.push('主案例宜使用跨境结算 MT940 与 ISO 20022 切换场景');
  }

  if (caseBlock && /沙箱/.test(caseBlock)) {
    errors.push('主案例应使用「测试环境」措辞，不宜引入啰嗦版未出现的「沙箱」');
  }

  if (caseBlock && /还不确定前|尚无基线前/.test(caseBlock)) {
    errors.push('顶端结论宜用「在……的情况下」句式，避免「还不确定前」类病句');
  }

  if (caseBlock && !/测试环境据说/.test(caseBlock)) {
    errors.push('结构版应保留啰嗦版「测试环境据说」对 ACK 的措辞');
  }

  if (caseBlock && /晚会式|预算—偏好—节奏/.test(text)) {
    errors.push('compareNotes 不宜写面向内部的晚会式三栏对照');
  }

  if (caseBlock && /本学期|跨年旺季/.test(caseBlock)) {
    errors.push('主案例时间词宜与本季度决策一致，避免跨套「本学期/跨年」');
  }

  if (caseBlock && /title:\s*'[^']*多肉|反洗钱值班/.test(text.slice(text.indexOf('reasons'), text.indexOf('compareNotes')))) {
    errors.push('结构版不得把多肉浇灌或排班牢骚旁支升格为一条理由');
  }

  errors.push(...validateLesson40Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /绿色食堂|堂食补贴|餐盒折扣|MT940|ISO 20022|年会抽奖|捐步|消防演练|夜读空间|九点半熄灯|图书馆用的是新型|共享盘第二层|Kafka|RabbitMQ|订单履约|邻里文化节|布料角/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课主案例或第8课消防/夜读模板场景');
  }
  if (microBlock && !/主轴振动|OTA|自学习|质监/.test(microBlock)) {
    errors.push('MicroExercise 宜用机加车间主轴振动预警与 OTA 场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/情景|变化|问题/.test(optionB)) {
      errors.push('MicroExercise B 应体现情景→变化→问题路径');
    }
    if (optionB && !/不宜|还不|未补|对照|原创教学建议/.test(optionB)) {
      errors.push('MicroExercise B 答案应与事实强度相符（谨慎）');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/必须锁死|立即作废|别管回放/.test(optionA)) {
      errors.push('MicroExercise A 宜示范跳过稳定起点或在数据缺口前过强上线');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && /共享盘|新型书架灯带|供应商说明书/.test(optionC)) {
      errors.push('MicroExercise C 不宜复用第8课「设备参数+共享盘」选项模板');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/决策问题|情景|变化/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否把读者带到决策问题前');
    }
    if (explanation && /带到「今年时段怎么定」/.test(explanation)) {
      errors.push('MicroExercise 解析不宜复用第8课时段类措辞');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON40_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第40课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-26"/.test(text) || !/^date:\s*2026-12-26$/m.test(text)) {
    errors.push('日期应为 2026-12-26（front matter 与 LessonChrome）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('不应编造具体引语页码');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l40 = roadmap.lessons?.find((l) => l.lesson === 40);
      if (!l40 || l40.title !== '间隔复习：用情景把读者带到问题前') {
        errors.push('路线图应有第 40 课「间隔复习：用情景把读者带到问题前」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 40 diagram: top is answer after SCQ; middle reasons; facts support ids.
 */
export function validateLesson40Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-40-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-40-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-40-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/间隔回顾|情景|问题/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔回顾第8课的情景—问题结构');
  }
  if (/面向编辑|内部提示/.test(diagram.caption ?? '')) {
    errors.push('图注不宜写面向编辑的内部提示词');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON40_DIAGRAM_TOP) {
    errors.push('图顶层应与 LESSON40_DIAGRAM_TOP 逐字一致');
  }
  if (!/MT940|ISO/.test(topText) || !/不宜|影子|默认/.test(topText)) {
    errors.push('图顶层应是回答问题后的顶端答案，不宜只写「有一个问题」');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (/^情景$|^变化$|^问题$/.test(middle.label ?? '')) {
    errors.push('图的中层不宜仅用情景/变化/问题类别词而无理由结构');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条支撑答案的并列理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON40_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 7) {
    errors.push('图底层应含跨境结算切换案例七条事实');
  }

  for (const snippet of LESSON40_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r3',
    f5: 'r1',
    f6: 'r3',
    f7: 'r1',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (
    !r1Facts.some((f) => /测试环境据说/.test(f.text))
    || !r1Facts.some((f) => /runbook|回滚标注可能过期/.test(f.text))
  ) {
    errors.push('技术验证组应含测试环境据说 ACK 与 runbook 回滚标注可能过期类事实');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (!r2Facts.some((f) => /标签对照|映射/.test(f.text))) {
    errors.push('账本映射组应含科目标签对照类事实');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (!r3Facts.some((f) => /短信|MT 批次/.test(f.text)) || !r3Facts.some((f) => /过渡费|费率函/.test(f.text))) {
    errors.push('商户触达组应含短信模板与外部费率时点类事实');
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON40_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON40_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON41_RECAP_LESSON40 =
  '间隔回顾第 8 课——用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案；事实与原有不确定性保持原样。';

const LESSON41_ONE_LINER =
  '把第 8 课与第 40 课复习过的方法用到改稿上：用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案；改完仍用原事实与原有不确定性。';

const LESSON41_CONCLUSION =
  '在学员肖像授权据说还缺十二份姓名、消防示意图版本好像还没核对是否仍合规、财产险科目好像还没列入本季度采购表的情况下，五一临街橱窗可先延续按月轮换的实体绣片，并在闭馆时段增设互动屏小样试播（原创教学建议：单日不超过三小时、不等于已批准撤下绣片）；不宜现在就对外张贴「全面改触屏、绣片入库」。';

const LESSON41_DIAGRAM_TOP = LESSON41_CONCLUSION;

const LESSON41_REASON_TITLES = [
  '学员肖像授权书据说还缺十二份姓名，还不确定；绣制过程录像的字幕版式好像还没经法律顾问过目，还不确定；消防疏散示意图版本好像是三年前的扫描件，还没核对是否仍符合现行通道宽度要求，还不确定；不宜五一前把互动屏当成唯一橱窗形态。',
  '非遗馆收企业捐赠的互动屏周末预览只办过两场，雨天客流好像没单独记，还不确定能否代表五一黄金周门口人流；本季度电子设备财产险科目好像还没列入采购清单，捐赠协议里的维保响应时限据说也没写入执行备忘，还不确定；不宜现在就对外宣布全面改触屏。',
  '绣娘义工群里有人要质感、有人要录像，目前好像还没有正式投票统计，不宜现在就对外定调。',
];

const LESSON41_SIDE_SNIPPET = '文印室本周五截止申报硒鼓型号，与橱窗展示形态选择无关。';

const LESSON41_VERBOSE_TOP =
  '我看就该五一前全部换成触屏，实体绣片统统收进库房。';

const LESSON41_FACT_SNIPPETS = [
  '三年来临街橱窗按月轮换学员实体绣片，去年门厅留言簿里关于橱窗的条目多是中性或正面。',
  '非遗馆收企业捐赠的互动屏，周末预览只办过两场，雨天客流好像没单独记，还不确定能否代表五一黄金周门口人流。',
  '学员肖像授权书据说还缺十二份姓名，还不确定；绣制过程录像的字幕版式好像还没经法律顾问过目，还不确定。',
  '消防疏散示意图挂在储藏室门后，版本好像是三年前的扫描件，还没核对是否仍符合现行通道宽度要求，还不确定。',
  '本季度电子设备财产险科目好像还没列入采购清单，捐赠协议里的维保响应时限据说也没写入执行备忘，还不确定。',
  '绣娘义工群里有人更希望保留针法质感，也有人想要循环录像，但目前好像还没有正式投票统计，还不确定。',
];

/** @type {string[]} 第40课换皮骨架禁用 */
const LESSON41_BANNED_LESSON40_SKIN = [
  '本季度仍可把',
  '并排做 ISO',
  '并排做快递',
  '统一问卷结果',
  '还不确定能否代表生产商户',
  '还不确定能否代表夜间高峰车况与路况',
  'runbook 标注可能过期',
  '路证验证',
  '医院交接',
  '账本映射',
  '商户触达',
  '总之别拖，我觉得就该',
  '总之快递才是方向',
];

/** @type {string[]} */
const LESSON41_BANNED_SKIN_PATTERNS = [
  '压轴抽奖',
  '捐步',
  '年会应该全面改成',
  '自带餐盒折扣',
  '利用率大概七成',
  '茶水间聊天时好像更想保留',
];

/** @type {string[]} */
const LESSON41_BANNED_FACT_PATTERNS = [
  'MT940',
  'ISO 20022',
  'RabbitMQ',
  '调用链采样率调到百分之一',
  '主轴振动',
  'OTA 自学习',
  '财务同事说捐款入账可能要等新捐赠管理办法出台',
];

/**
 * Lesson 41 semantics: application — SCQ bring reader to question (lessons 8 & 40) on a draft.
 */
export function validateLesson41Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第41课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON41_RECAP_LESSON40) || !/上一课.*第\s*40\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第40课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改稿|把第\s*8\s*课与第\s*40\s*课/.test(text)) {
    errors.push('应写明本节是应用练习：把第8课/第40课用情景把读者带到问题前用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不是间隔复习/.test(text)) {
    errors.push('应点出本课不是间隔复习课');
  }

  if (!/不整篇重讲第\s*8\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第8课');
  }

  if (!/不整篇重讲第\s*40\s*课|第\s*40\s*课复习/.test(text)) {
    errors.push('应点出第40课或写明不整篇重讲第40课');
  }

  if (!/第\s*11\s*课/.test(text) || !/第\s*38\s*课/.test(text) || !/第\s*39\s*课/.test(text)) {
    errors.push('应区分第11、38、39课界定问题，不把动笔前界定本文要回答的问题当作本课核心');
  }

  if (!/第\s*4\s*课|第\s*36/.test(text)) {
    errors.push('应区分第4/36–37课读者心里的问题，不把顶端对准读者问题当作本课核心');
  }

  if (!/不把第\s*7、12、13\s*课|不把第\s*7\s*、\s*12\s*、\s*13\s*课/.test(text)) {
    errors.push('应写明不把第7、12、13课及第34、35课三项检查串起来整篇重讲');
  }

  if (!/第\s*9\s*课/.test(text)) {
    errors.push('应一句带过不把第9课行动建议当作本课核心');
  }

  if (!/SCQ Framework|identifying the question in your reader's mind/i.test(text)) {
    errors.push('应转述官网 SCQ Framework identifying the question in your reader\'s mind');
  }

  if (!/How to Build a Pyramid|identify the reader's question/i.test(text)) {
    errors.push('应引用课程页 How to Build a Pyramid 与 identify the reader\'s question');
  }

  if (!/第\s*4\s*课|弄清读者心里的问题/.test(text)) {
    errors.push('应说明与第4课弄清读者心里的问题的衔接');
  }

  if (!text.includes(LESSON40_CHECK_8)) {
    errors.push('第8课要点表述应与已上线课文逐字一致');
  }

  if (!text.includes(LESSON40_SCQ_STEP_1)) {
    errors.push('SCQ 教学设计第1条应与第8课逐字一致');
  }
  if (!text.includes(LESSON40_SCQ_STEP_2)) {
    errors.push('SCQ 教学设计第2条应与第8课逐字一致');
  }
  if (!text.includes(LESSON40_SCQ_STEP_3)) {
    errors.push('SCQ 教学设计第3条应与第8课逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('SCQ 三步与应用步骤应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用步骤是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先写读者已接受的情景/.test(text)) {
    errors.push('正文应写明教学设计第一步：先写读者已接受的情景');
  }
  if (!/再点出打破平衡的变化/.test(text)) {
    errors.push('正文应写明教学设计第二步：再点出打破平衡的变化');
  }
  if (!/写出读者心里的问号/.test(text)) {
    errors.push('正文应写明教学设计第三步：写出读者心里的问号再答');
  }

  if (!/堆砌.*背景史|跳过变化直接/.test(text)) {
    errors.push('应对比堆砌无关背景史与省略变化直接抛方案为何让读者接不住');
  }

  if (!/先说结论|顶端答案/.test(text)) {
    errors.push('应点明问题清楚后仍先说结论，与第1课一致');
  }

  if (!/先写出短的 S→C→Q|写出短的 S→C→Q/.test(text)) {
    errors.push('正文应写明应用第一步：先写出短的 S→C→Q');
  }
  if (!/改顶端总判断/.test(text)) {
    errors.push('正文应写明应用第二步：改顶端总判断');
  }
  if (!/最后才筛理由与事实/.test(text)) {
    errors.push('正文应写明应用第三步：最后才筛理由与事实');
  }

  if (!/改稿过程|S→C→Q.*改顶端/.test(text)) {
    errors.push('应有「改稿过程」类折叠块展示写出 S→C→Q、改顶端、筛理由');
  }

  if (!/不得偷偷加码|同一批事实|不确定性/.test(text)) {
    errors.push('应强调改稿后仍用原事实与不确定性，不得偷偷加码');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*42\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*42$/m.test(text)) {
    errors.push('sidebar_position 应为 42');
  }

  for (const snippet of LESSON41_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留非遗馆橱窗案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON41_BANNED_SKIN_PATTERNS) {
    if (text.includes(banned)) {
      errors.push(`第41课主案例不宜套用第8课骨架：「${banned.slice(0, 18)}…」`);
    }
  }

  for (const banned of LESSON41_BANNED_FACT_PATTERNS) {
    if (text.includes(banned)) {
      errors.push(`第41课事实不宜套用其他课案例：「${banned.slice(0, 18)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定', '据说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  for (const banned of LESSON41_BANNED_LESSON40_SKIN) {
    if (caseBlock.includes(banned)) {
      errors.push(`第41课主案例不宜套用第40课案例骨架：「${banned.slice(0, 18)}…」`);
    }
  }

  if (caseBlock && !/scq=\{\{/.test(caseBlock)) {
    errors.push('CaseCompare 结构版应通过 scq 属性展示可读的情景、变化、问题三句');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON41_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON41_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/全面改触屏|绣片统统收进库房/.test(verbose)) {
    errors.push('啰嗦版宜以尚未接受的「全面改触屏」或过强撤展命令开场');
  }

  if (verbose && !verbose.includes(LESSON41_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含硒鼓申报旁支');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!/S→C→Q|情景.*变化.*问题/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 或正文应点明结构版先走 S→C→Q 再答');
  }

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/情景|问题前|带过/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版未先把读者带到问题前');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON41_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应正好三条并列理由');
  }

  if (caseBlock && /title:\s*'[^']*硒鼓|title:\s*'[^']*乌龙/.test(text.slice(text.indexOf('reasons'), text.indexOf('compareNotes')))) {
    errors.push('结构版不得把硒鼓申报或茶水口味旁支升格为一条理由');
  }

  if (
    /年会抽奖|捐步|Kafka|RabbitMQ|MT940|ISO 20022|主轴振动|订单履约|跨境商户结算|机加车间|血液中心|血小板|固定冷藏班线/.test(
      caseBlock,
    )
  ) {
    errors.push('本课主案例不宜重复第8、17、38–40课等已用场景');
  }

  if (!/非遗馆|实体绣片|互动屏/.test(caseBlock)) {
    errors.push('主案例宜使用市非遗馆临街橱窗绣片与互动屏场景');
  }

  if (caseBlock && /技术验证：|路证验证：|医院交接：|成本与同事感知：/.test(caseBlock)) {
    errors.push('理由标题不宜沿用第40课验证/交接/成本三栏标签');
  }

  if (caseBlock && /预算与合规：|同事偏好：|营运节奏：/.test(caseBlock)) {
    errors.push('理由标题不宜沿用第8课「预算—偏好—节奏」三栏标签');
  }

  errors.push(...validateLesson41Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /绿色食堂|MT940|ISO 20022|年会抽奖|捐步|消防演练|Kafka|RabbitMQ|订单履约|主轴振动|OTA|供热|SCADA|OPC|跨境商户|机加车间|雷电预警|算法自动触发|气象台|血小板|绣片入库|全面改触屏/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课主案例或第8/39/40课模板场景');
  }
  if (microBlock && !/自然教育|AR|昆虫图鉴|郊野公园/.test(microBlock)) {
    errors.push('MicroExercise 宜用郊野公园自然教育站图鉴与 AR 试讲场景');
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/情景|变化|问题/.test(optionB)) {
      errors.push('MicroExercise B 应体现情景→变化→问题路径');
    }
    if (optionB && !/不宜|还不|原创教学建议|据说|好像/.test(optionB)) {
      errors.push('MicroExercise B 答案应与事实强度相符（谨慎），并保留不确定词');
    }
    if (optionB && /界面好像还没法务过目前|未过前/.test(optionB)) {
      errors.push('MicroExercise B 不宜出现粘连病句或「未过前」类别扭表述');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/只许|全面停|一律/.test(optionA)) {
      errors.push('MicroExercise A 宜示范跳过稳定起点或在缺口前过强上线');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && /附录有十二页|第三套还是第四套|档案科还没贴标签|共享盘/.test(optionC)) {
      errors.push('MicroExercise C 不宜复用第40/8课「附录页数+版本编号」选项模板');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/决策问题|情景|变化/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否把读者带到决策问题前');
    }
    if (optionB && /本文要回答/.test(optionB)) {
      errors.push('MicroExercise B 宜用 SCQ 路径，不宜套用第39课「本文要回答」句式');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON41_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第41课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-27"/.test(text) || !/^date:\s*2026-12-27$/m.test(text)) {
    errors.push('日期应为 2026-12-27（front matter 与 LessonChrome）');
  }

  if (!text.includes(LESSON41_VERBOSE_TOP)) {
    errors.push('改稿过程应逐字写出啰嗦版顶端（LESSON41_VERBOSE_TOP）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('不应编造具体引语页码');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l41 = roadmap.lessons?.find((l) => l.lesson === 41);
      if (!l41 || l41.title !== '应用：用情景把读者带到问题前') {
        errors.push('路线图应有第 41 课「应用：用情景把读者带到问题前」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 41 diagram: top is answer after SCQ application; middle reasons; facts support ids.
 */
export function validateLesson41Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-41-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-41-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-41-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/应用练习：|情景|问题/.test(diagram.caption ?? '')) {
    errors.push('图注应以「应用练习：」点明情景—问题结构');
  }
  if (/应用练习第\s*8\s*课/.test(diagram.caption ?? '')) {
    errors.push('图注不宜写「应用练习第8课」类课次编号');
  }
  if (/面向编辑|内部提示/.test(diagram.caption ?? '')) {
    errors.push('图注不宜写面向编辑的内部提示词');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON41_DIAGRAM_TOP) {
    errors.push('图顶层应与 LESSON41_DIAGRAM_TOP 逐字一致');
  }
  if (!/绣片|互动屏/.test(topText) || !/不宜|试播|延续/.test(topText)) {
    errors.push('图顶层应是回答问题后的顶端答案，不宜只写「有一个问题」');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (/^情景$|^变化$|^问题$/.test(middle.label ?? '')) {
    errors.push('图的中层不宜仅用情景/变化/问题类别词而无理由结构');
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条支撑答案的并列理由');
  }

  for (let i = 0; i < 3; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON41_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含非遗馆橱窗案例六条事实');
  }

  for (const snippet of LESSON41_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r3',
    f2: 'r2',
    f3: 'r1',
    f4: 'r1',
    f5: 'r2',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const r1Facts = facts.filter((f) => f.supports === 'r1');
  if (
    !r1Facts.some((f) => /肖像授权|授权书据说/.test(f.text))
    || !r1Facts.some((f) => /消防疏散示意图/.test(f.text))
  ) {
    errors.push('合规手续组应含肖像授权与消防示意图类事实');
  }
  const r2Facts = facts.filter((f) => f.supports === 'r2');
  if (
    !r2Facts.some((f) => /周末预览只办过两场/.test(f.text))
    || !r2Facts.some((f) => /财产险科目好像/.test(f.text))
  ) {
    errors.push('预览与保险组应含两场预览与财产险科目类事实');
  }
  const r3Facts = facts.filter((f) => f.supports === 'r3');
  if (
    !r3Facts.some((f) => /留言簿/.test(f.text))
    || !r3Facts.some((f) => /好像还没有正式投票/.test(f.text))
  ) {
    errors.push('义工意见组应含留言簿惯例与正式投票未统计类事实');
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON41_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON41_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON42_RECAP_LESSON41 =
  '把第 8 课与第 40 课复习过的方法用到改稿上：用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案；改完仍用原事实与原有不确定性。';

const LESSON42_ONE_LINER =
  '间隔回顾第 9 课：建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」；事实与原有不确定性保持原样。';

const LESSON42_CHECK_9 =
  '建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。';

const LESSON42_STEP_1 =
  '1. **总建议是行动，不是题目**：写出读者能执行或能拍板的总建议，避免空泛题目或只有「建议优化一下」。';

const LESSON42_STEP_2 =
  '2. **并列项是同一层次的行动**：总建议之下列并列行动；若有先后，按可执行顺序写。不要把背景感想、旁支提醒和具体行动混在同一层。';

const LESSON42_STEP_3 =
  '3. **措辞与事实一致**：保留「可能」「好像」「还不确定」等原样不确定性；未知时应先写核对、试点、再决定，而不是假装已经能全面落地。';

const LESSON42_STEP_4 =
  '4. **期限与事实相称**：「两周内」等宜标明为提议期限，非对方已承诺的上线日；事实写「排期好像还要四到六周」时，不宜把两周写成能完成全部联调。课里示范的具体期限与试点规模为**原创教学建议**，并非书中规则，也不是由事实推出的唯一方案。';

const LESSON42_CONCLUSION =
  '在还没对照 DBA 慢查询台账核对完可能涉及的从库延迟与表锁原因、runbook 里有没有收录还不确定、法务转发的 SLA 补充说明邮件是否算正式放宽交付时点还不确定前，建议先别承诺下月起全面按区域拆文件导出；由 SRE 与 DBA 在 72 小时内（提议期限，非已承诺修复日）交付卡滞时间线与未核实项清单，由 SRE 组把共享盘临时重跑脚本与 runbook 逐步对照并登记缺口条目，由 SRE 组向财务运营说明周一 06:12 实际交付与听说本财年预算冻结、投票样本都还不确定的情况。';

const LESSON42_DIAGRAM_TOP = LESSON42_CONCLUSION;

const LESSON42_REASON_TITLES = [
  '时间线与根因待定项：SRE 与 DBA 在 72 小时内（提议期限）整理上周五批次卡滞、重启与周一完成时刻，并对照慢查询台账列出还没核对完的可能原因。',
  '手册与脚本归属：在 runbook 里有没有收录还不确定时，由 SRE 组把共享盘临时重跑脚本与 runbook 逐步对照，把缺口写成可指派条目。',
  '对外交付说明：在法务转发的 SLA 补充说明邮件是否算正式放宽交付时点还不确定前，由 SRE 组向财务运营发一页周一 06:12 实际交付与「周一 08:00 前」期望的时差，并写明投票样本与听说本财年预算冻结都还不确定，不承诺下月起按区域拆文件。',
];

const LESSON42_SIDE_SNIPPET =
  '行政提醒本楼消防通道不要堆纸箱，与导出链路无关。';

const LESSON42_FACT_SNIPPETS = [
  '过去四个季度，企业客户账单 CSV 都在周日 02:00 定时任务跑完，若超过四小时未结束才 paging on-call；上季度容量评审未把这条链路标红。',
  '上周五 02:11 任务在处理「华东区大客户包」时卡在约 78%，on-call 按手册重启过一次，任务周一 06:12 才结束；事后初稿里写可能跟从库延迟与表锁有关，还没对照 DBA 慢查询台账核对完，还不确定。',
  '共享盘上有一份临时重跑脚本，作者好像是去年离职同事，runbook 里有没有收录还不确定。',
  '财务希望今后周一 08:00 前文件一定进共享盘；法务转发过一封 SLA 补充说明邮件，是否算正式放宽交付时点还不确定。',
  '后端群里有人提议按区域拆文件，有人坚持单文件对账；周三快捷投票 9 人参与，编制大约 40 人，还不确定能不能代表整体意见。',
  '只读从库扩容报价在采购系统里，但听说本财年预算冻结要等委员会排期，还不确定何时解冻。',
];

/** @type {string[]} 第 9 课行动标题与句式禁用 */
const LESSON42_BANNED_LESSON9_SKIN = [
  '核对条件与排期',
  '摸清意愿',
  '限定并排试点',
  '都还不明朗前，建议先核对条件',
  '保留前台登记',
  '工牌读头',
  '三楼会议室',
  '前台登记领钥匙',
];

const LESSON42_BANNED_SKIN_PATTERNS = [
  '献血屋',
  '蓝牙探针',
  '纸质温控表',
  'MT940',
  'ISO 20022',
  '实体绣片',
  '互动屏',
  '四季布料角',
  '樟木丸',
];

const LESSON42_BANNED_FACT_PATTERNS = [
  '主轴振动',
  'OTA 自学习',
  'Kafka',
  'RabbitMQ',
  '邻里文化节',
  '捐步',
  '年会抽奖',
];

/**
 * Lesson 42 semantics: interval review — recommendations provoke action (lesson 9).
 */
export function validateLesson42Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第42课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON42_RECAP_LESSON41) || !/上一课.*第\s*41\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第41课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|间隔回顾第\s*9\s*课|间隔复习/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第9课建议写得能推动行动');
  }

  if (!/间隔复习|不是新原理课/.test(text)) {
    errors.push('应写明本课是间隔复习，不是新原理课');
  }

  if (!/不是应用改稿课/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/不整篇重讲第\s*9\s*课/.test(text)) {
    errors.push('应写明不整篇重讲第9课');
  }

  if (!/第\s*8\s*课|第\s*40\s*课|第\s*41\s*课/.test(text)) {
    errors.push('应区分第8、40、41课情景引言，不把 SCQ 或应用改稿当作本课核心');
  }

  if (!/第\s*11\s*课/.test(text) || !/第\s*38\s*课/.test(text) || !/第\s*39\s*课/.test(text)) {
    errors.push('应区分第11、38、39课界定问题，不把动笔前界定本文要回答的问题当作本课核心');
  }

  if (!/第\s*4\s*课|第\s*36/.test(text)) {
    errors.push('应区分第4/36–37课读者心里的问题，不把顶端对准读者问题当作本课核心');
  }

  if (!/不把第\s*7、12、13\s*课|不把第\s*7\s*、\s*12\s*、\s*13\s*课/.test(text)) {
    errors.push('应写明不把第7、12、13课及第34、35课三项检查串起来整篇重讲');
  }

  if (!/第\s*16\s*课/.test(text)) {
    errors.push('应点明第16课曾串联第8、9、11课，本课只单独回顾第9课');
  }

  if (!/How to Deal with Action Ideas|provoke action|lead to change/i.test(text)) {
    errors.push('应引用课程页 How to Deal with Action Ideas 及 provoke action / lead to change');
  }

  if (!text.includes(LESSON42_CHECK_9)) {
    errors.push('第9课要点表述应与已上线课文逐字一致');
  }

  if (!text.includes(LESSON42_STEP_1)) {
    errors.push('教学设计第1条应与第9课逐字一致');
  }
  if (!text.includes(LESSON42_STEP_2)) {
    errors.push('教学设计第2条应与第9课逐字一致');
  }
  if (!text.includes(LESSON42_STEP_3)) {
    errors.push('教学设计第3条应与第9课逐字一致');
  }
  if (!text.includes(LESSON42_STEP_4)) {
    errors.push('教学设计第4条应与第9课逐字一致');
  }

  if (!/教学设计/.test(text)) {
    errors.push('四步与串联顺序应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明间隔复习顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/先写出可执行的总建议/.test(text)) {
    errors.push('正文应写明教学设计第一步：先写出可执行的总建议');
  }
  if (!/再列同一层次的并列行动/.test(text)) {
    errors.push('正文应写明教学设计第二步：再列同一层次的并列行动');
  }
  if (!/最后才挂事实/.test(text)) {
    errors.push('正文应写明教学设计第三步：最后才挂事实且措辞保持原样');
  }

  if (!/推动行动|能推动行动/.test(text)) {
    errors.push('应点明本课复习「建议写得能推动行动」');
  }

  if (!/不说结论|先说结论|总建议/.test(text)) {
    errors.push('应点明问题清楚后仍先说结论（总建议），与第1课一致');
  }

  if (!/不先展示 SCQ|不以情景引言为重点/.test(text)) {
    errors.push('应写明本课不先展示 SCQ，不以情景引言为复习核心');
  }

  if (!/不提前写尚未定稿/.test(text)) {
    errors.push('应写明不提前写尚未定稿的下一课内容');
  }

  if (/下一课拟练|第\s*43\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/^sidebar_position:\s*43$/m.test(text)) {
    errors.push('sidebar_position 应为 43');
  }

  for (const snippet of LESSON42_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留账单导出复盘案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON42_BANNED_LESSON9_SKIN) {
    if (text.includes(banned)) {
      errors.push(`第42课不宜套用第9课行动标题或句式：「${banned.slice(0, 12)}…」`);
    }
  }

  for (const banned of LESSON42_BANNED_SKIN_PATTERNS) {
    if (text.includes(banned)) {
      errors.push(`第42课主案例不宜套用前几课骨架：「${banned.slice(0, 12)}…」`);
    }
  }

  for (const banned of LESSON42_BANNED_FACT_PATTERNS) {
    if (text.includes(banned)) {
      errors.push(`第42课事实不宜套用其他课案例：「${banned.slice(0, 12)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定', '据说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (caseBlock && /scq=\{\{/.test(caseBlock)) {
    errors.push('本课 CaseCompare 可不使用 scq；间隔复习第9课不宜用 scq 属性');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON42_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON42_CONCLUSION）');
  }

  if (structuredConclusion && /建议考虑|关于.*的一些想法|可以再议/.test(structuredConclusion)) {
    errors.push('结构版总建议应是可执行行动，不宜停在「建议考虑」式空话');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/关于企业账单|加强跨团队协同/.test(verbose)) {
    errors.push('啰嗦版宜以题目式标题或口号式「加强协同」开场');
  }

  if (verbose && !/全面按区域拆文件|单文件导出作废/.test(verbose)) {
    errors.push('啰嗦版宜示范在条件未清前升格为全面拆文件命令');
  }

  if (verbose && !verbose.includes(LESSON42_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含消防通道旁支');
  }

  if (structuredConclusion && /草案要求|正式质控授权/.test(structuredConclusion)) {
    errors.push('结构版不得引入啰嗦版未出现的「草案/授权」类概念');
  }

  if (/值班组长|联络人|组织双人|孤儿脚本|正式变更|采购冻结|从库延迟根因/.test(text)) {
    errors.push('第42课不得夹带啰嗦版未出现的角色/措辞（如值班组长、联络人、正式变更、采购冻结等）');
  }

  if (structuredConclusion && !/可能涉及的从库延迟与表锁原因/.test(structuredConclusion)) {
    errors.push('顶端条件句宜保留「可能涉及的从库延迟与表锁原因」，不宜收成既定根因');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON42_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版行动标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  const caseReasonTitles = reasonTitles.filter((t) =>
    /时间线与根因|手册与脚本|对外交付/.test(t),
  );
  if (caseReasonTitles.length !== 3) {
    errors.push('CaseCompare 结构版应有三条与本场景匹配的并列行动');
  }

  const manualIdx = reasonTitles.findIndex((t) => /手册与脚本/.test(t));
  const deliveryIdx = reasonTitles.findIndex((t) => /对外交付/.test(t));
  if (manualIdx >= 0 && deliveryIdx >= 0 && manualIdx > deliveryIdx) {
    errors.push('手册与脚本归属行动宜排在外部交付说明之前');
  }

  if (!/同一批事实|不确定/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/推动行动|可执行|并列行动/.test(text)) {
    errors.push('compareNotes 或正文应点明差别在建议是否写得能推动行动');
  }

  if (caseBlock && !/原创教学建议|并非.*唯一方案/.test(text)) {
    errors.push('结构版示范中的特定期限或试点规模宜标明为原创教学建议');
  }

  const reasonsBlob =
    text.includes('reasons={')
      ? text.slice(text.indexOf('reasons={'), text.indexOf('compareNotes'))
      : '';
  if (reasonsBlob && /title:\s*'[^']*消防通道|纸箱/.test(reasonsBlob)) {
    errors.push('结构版不得把消防通道旁支升格为一条并列行动');
  }

  if (!/企业账单 CSV|SRE|runbook/.test(caseBlock)) {
    errors.push('主案例宜使用订阅计费平台账单导出复盘场景');
  }

  errors.push(...validateLesson42Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  const bannedMicroScenes =
    /企业账单 CSV|华东区大客户包|runbook 里有没有收录|三楼会议室|工牌自助|MT940|绣片|互动屏|儿童馆|扫码闸机|客户演示会/;
  if (microBlock && bannedMicroScenes.test(microBlock)) {
    errors.push('MicroExercise 题干不应重复本课或前几课案例场景');
  }
  if (microBlock && !/城燃|表具补气|缴费咨询|呼叫中心/.test(microBlock)) {
    errors.push('MicroExercise 宜使用城燃呼叫中心错分工单场景');
  }

  if (microBlock) {
    const microOptionsOnly = microBlock.replace(/explanation="[^"]*"/, '');
    if (/都还不明朗前，建议先保留|行动：/.test(microOptionsOnly)) {
      errors.push('MicroExercise 不宜复用第9课选项句式（明朗前保留主流程或「行动：」分行）');
    }
  }

  if (microBlock) {
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/总建议|交付物|五个工作日|班长/.test(optionB)) {
      errors.push('MicroExercise B 应写出总建议与可核验交付物');
    }
    if (optionB && !/还不|不建议|全面人工复核/.test(optionB)) {
      errors.push('MicroExercise B 答案应与事实强度相符（谨慎）');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/加强沟通|压实责任|全面人工复核|杜绝/.test(optionA)) {
      errors.push('MicroExercise A 宜体现口号式或过强升格');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && /总建议|行动：/.test(optionC)) {
      errors.push('MicroExercise C 宜只有背景、无可执行建议');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/推动行动|可执行|并列/.test(explanation)) {
      errors.push('MicroExercise 解析应点明是否能推动行动');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON42_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第42课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-28"/.test(text) || !/^date:\s*2026-12-28$/m.test(text)) {
    errors.push('日期应为 2026-12-28（front matter 与 LessonChrome）');
  }

  if (/p\.\s*\d+|第\s*\d+\s*页|页码\s*\d+/.test(text)) {
    errors.push('不应编造具体引语页码');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l42 = roadmap.lessons?.find((l) => l.lesson === 42);
      if (!l42 || l42.title !== '间隔复习：建议要写得能推动行动') {
        errors.push('路线图应有第 42 课「间隔复习：建议要写得能推动行动」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 42 diagram: top = actionable recommendation; middle = parallel actions; facts align.
 */
export function validateLesson42Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-42-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-42-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-42-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/间隔回顾|推动行动|并列行动|可执行/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔回顾第9课建议写得能推动行动');
  }
  if (/面向编辑|内部提示/.test(diagram.caption ?? '')) {
    errors.push('图注不宜写面向编辑的内部提示词');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON42_DIAGRAM_TOP) {
    errors.push('图顶层应与 LESSON42_DIAGRAM_TOP 逐字一致');
  }
  if (
    !/72 小时|提议期限|别承诺|交付|缺口/.test(topText)
    || !/runbook|账单|拆文件/.test(topText)
  ) {
    errors.push('图顶层应是可执行的总建议（含分工、交付物与不宜全面拆文件）');
  }
  if (/核对条件与排期|摸清意愿/.test(topText)) {
    errors.push('图顶层不宜套用第9课行动标题句式');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (/^情景$|^变化$|^问题$/.test(middle.label ?? '')) {
    errors.push('图的中层不宜仅用情景/变化/问题类别词');
  }

  const actionItems = middle.items ?? [];
  const actionIds = new Set(actionItems.map((i) => i.id));
  if (actionItems.length !== 3) {
    errors.push('图的中层应正好三条并列行动');
  }

  for (let i = 0; i < 3; i++) {
    const item = actionItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON42_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与行动标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含账单导出复盘案例六条事实');
  }

  for (const snippet of LESSON42_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r3',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !actionIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效行动 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const timelineId = actionItems.find((i) => /时间线与根因/.test(i.text ?? ''))?.id;
  const manualId = actionItems.find((i) => /手册与脚本/.test(i.text ?? ''))?.id;
  const deliveryId = actionItems.find((i) => /对外交付/.test(i.text ?? ''))?.id;
  if (manualId && deliveryId) {
    const manualPos = actionItems.indexOf(actionItems.find((i) => i.id === manualId));
    const deliveryPos = actionItems.indexOf(actionItems.find((i) => i.id === deliveryId));
    if (manualPos > deliveryPos) {
      errors.push('图中手册与脚本行动宜排在外部交付说明之前');
    }
  }
  const timelineFacts = facts.filter((f) => f.supports === timelineId);
  if (
    timelineId
    && (!timelineFacts.some((f) => /四个季度|02:00/.test(f.text))
      || !timelineFacts.some((f) => /78%|慢查询台账/.test(f.text)))
  ) {
    errors.push('时间线行动应含批次惯例与卡滞/慢查询类事实');
  }
  const manualFacts = facts.filter((f) => f.supports === manualId);
  if (manualId && !manualFacts.some((f) => /重跑脚本|runbook/.test(f.text))) {
    errors.push('手册与脚本行动应含共享盘脚本与 runbook 收录类事实');
  }
  const deliveryFacts = facts.filter((f) => f.supports === deliveryId);
  if (
    deliveryId
    && (!deliveryFacts.some((f) => /SLA|08:00/.test(f.text))
      || !deliveryFacts.some((f) => /投票|拆文件/.test(f.text))
      || !deliveryFacts.some((f) => /预算冻结|采购/.test(f.text)))
  ) {
    errors.push('对外交付行动应含 SLA 时点、投票样本与预算冻结类事实');
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON42_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON42_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON43_RECAP_LESSON42 =
  '间隔回顾第 9 课——建议要写得能推动行动；事实与原有不确定性保持原样。';

const LESSON43_ONE_LINER =
  '把第 9 课与第 42 课复习过的「建议要写得能推动行动」用到改稿上：把总建议与并列行动写清楚，让读者知道下一步做什么；改完仍用原事实与原有不确定性。';

const LESSON43_CONCLUSION =
  '建议用两周（提议试跑周期，非已承诺全员切换日）试跑统一初始化脚本与固定答疑窗口：平台组五个工作日内（提议期限）交付脚本试跑版；IT 服务台在试跑第二周（提议节点）完成首批新入职环境安装并公布答疑排班；工程效率组在试跑结束后汇总反馈并定版。试跑中一并核实 Mac 与部分 Linux 发行版兼容性还不确定、权限申请耗时好像还没单独统计、终端软件白名单增补说明是否算已生效安装边界还不确定等事项。';

const LESSON43_DIAGRAM_TOP = LESSON43_CONCLUSION;

const LESSON43_REASON_TITLES = [
  '脚本与清单定稿：平台组与工程效率组在五个工作日内（提议期限）对照脚本仓库环境变量模板与现行密钥轮转规范，交付统一初始化脚本试跑版，并列出 Mac 与部分 Linux 发行版兼容性还不确定的待核实项。',
  '首批安装与答疑排班：IT 服务台在试跑第二周（提议节点）用脚本为下一批新入职研发完成开发环境安装，并公布固定答疑窗口排班表；权限申请平均耗时好像还没从工单系统单独拉出统计，试跑期间记录工单耗时备查。',
  '试跑汇总与定版：工程效率组在两周试跑结束后（提议复盘节点）汇总脚本覆盖与答疑反馈；终端软件白名单增补说明是否算已生效的安装边界还不确定，核实前不宜对外写「Wiki 入口全部下线」。',
];

const LESSON43_SIDE_SNIPPET = '茶水间换了一批纸杯图案，与搭建环境无关。';

const LESSON43_FACT_SNIPPETS = [
  '过去八个季度，新入职研发都在入职第一周手工对照旧版 Wiki 装工具链，IT 服务台一般按这个节奏排班。',
  '平台组草稿写统一初始化脚本可能覆盖八成常用仓库，但 Mac 与部分 Linux 发行版的兼容性还不确定。',
  '权限申请平均耗时好像还没从工单系统单独拉出统计，还不确定能不能用来设试跑目标。',
  '业务方希望下月起全员只用脚本、不再翻 Wiki；安全合规转发过一份终端软件白名单增补说明，是否算已生效的安装边界还不确定。',
  '有的团队主张固定每周二、四下午答疑窗口，有的人主张按队列随到随答，试点编制大约多少人为宜还不确定。',
  '脚本仓库里有一份去年留下的环境变量模板，和现行密钥轮转规范是否一致还没对照完，还不确定。',
];

const LESSON43_MICRO_CORRECT_ID = 'A';

/** @type {string[]} 第42课事实骨架禁用（主案例） */
const LESSON43_BANNED_SKELETON = [
  '先别承诺下',
  '影子 Excel',
  '共享盘有一份临时',
  '标语刚挂',
  '海博食品',
  '企业账单 CSV',
  '关键控制点',
  '快问快答',
  '备件预算冻结',
  '听说本财年',
  '都还不确定的情况',
  'runbook 里有没有收录',
  '对外交付说明',
  '误报时间线与未核实项',
  '借调期满已离岗',
  '去年离职同事',
  '口头征询',
];

/** @type {string[]} 第42课微练习模板禁用 */
const LESSON43_BANNED_MICRO_TEMPLATE = [
  '去年定版',
  '浏览量好像环比下降',
  '生产 HIS 接口据说要变更窗口',
  '12 条抽检',
  '挂回链接',
  '可演练话术清单',
  '三份交付物',
  '全面人工复核',
  '编目组',
  '流通部主任',
  '分拣班长',
];

const LESSON43_BANNED_LESSON9_SKIN = [
  '核对条件与排期',
  '摸清意愿',
  '限定并排试点',
  '保留前台登记领钥匙',
  '三楼会议室',
];

/**
 * Lesson 43 semantics: application — provoke action recommendations (lessons 9 & 42) on a draft.
 */
export function validateLesson43Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第43课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON43_RECAP_LESSON42) || !/上一课.*第\s*42\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第42课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改稿|把第\s*9\s*课与第\s*42\s*课/.test(text)) {
    errors.push('应写明本节是应用练习：把第9课/第42课建议写得能推动行动用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不是间隔复习/.test(text)) {
    errors.push('应点出本课不是间隔复习课');
  }

  if (!/How to Deal with Action Ideas|provoke action|lead to change/i.test(text)) {
    errors.push('应引用课程页 How to Deal with Action Ideas 及 provoke action / lead to change');
  }

  if (!text.includes(LESSON42_CHECK_9)) {
    errors.push('第9课要点表述应与已上线课文逐字一致');
  }

  for (const step of [LESSON42_STEP_1, LESSON42_STEP_2, LESSON42_STEP_3, LESSON42_STEP_4]) {
    if (!text.includes(step)) {
      errors.push('行动建议教学设计四步应与第9课/第42课逐字一致');
      break;
    }
  }

  if (!/教学设计/.test(text)) {
    errors.push('行动步骤与应用步骤应标明为教学设计');
  }

  if (!/先写出可执行的总建议/.test(text) || !/再列同一层次的并列行动/.test(text) || !/最后才挂事实/.test(text)) {
    errors.push('正文应写明应用改稿三步：总建议、并列行动、挂事实');
  }

  if (!/不得偷偷加码|同一批事实/.test(text)) {
    errors.push('应强调改稿后仍用原事实，不得偷偷加码');
  }

  if (!/^sidebar_position:\s*44$/m.test(text)) {
    errors.push('sidebar_position 应为 44');
  }

  const readerProse = text.replace(/^import[^\n]+\n/gm, '').replace(/<CollapsiblePanel[\s\S]*?<\/CollapsiblePanel>/g, '');
  if (/撰写本节前已打开|本课不引用页码|后续课次只作衔接|不提前写尚未定稿的下一课/.test(readerProse)) {
    errors.push('读者正文不宜夹带写作过程或审校注释');
  }
  if (/不整篇重讲第\s*11\s*课.*第\s*38\s*课.*第\s*39\s*课.*第\s*4\s*课/.test(readerProse)) {
    errors.push('读者正文不宜用长串否定句罗列各课「不作为本课核心」');
  }

  for (const snippet of LESSON43_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留入职环境脚本化案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON43_BANNED_LESSON9_SKIN) {
    if (text.includes(banned)) {
      errors.push(`第43课主案例不宜套用第9课行动标题：「${banned.slice(0, 18)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定', '据说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (caseBlock && /scq=\{\{/.test(caseBlock)) {
    errors.push('本课 CaseCompare 不宜使用 scq');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON43_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON43_CONCLUSION）');
  }

  if (structuredConclusion && /先别承诺下/.test(structuredConclusion)) {
    errors.push('结构版总建议宜用正面推进表述，不宜用「先别承诺下周全面/硬上线」式开头');
  }

  if (structuredConclusion && /都还不确定的情况/.test(structuredConclusion)) {
    errors.push('结构版不宜使用「与……据说……都还不确定」式病句收尾');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/Wiki 入口全部下线|只许跑脚本/.test(verbose)) {
    errors.push('啰嗦版宜含过强的一刀切 Wiki 下线/只许跑脚本命令');
  }

  if (verbose && !verbose.includes(LESSON43_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含与建议无关的旁支');
  }

  for (const banned of LESSON43_BANNED_SKELETON) {
    if (caseBlock.includes(banned)) {
      errors.push(`主案例不宜沿用第42课事实骨架：「${banned.slice(0, 16)}…」`);
    }
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON43_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版行动标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (reasonTitles.filter((t) => /脚本与清单|首批安装|试跑汇总/.test(t)).length !== 3) {
    errors.push('CaseCompare 结构版应有三条主动改进落地场景的并列行动');
  }

  if (caseBlock && /A-17|SMT 试产|炉温钢网|MES 放宽|暂不予|暂缓全面/.test(caseBlock)) {
    errors.push('主案例应为主动改进试跑落地，不宜沿用异常复盘暂缓变更链条');
  }

  const scriptIdx = reasonTitles.findIndex((t) => /脚本与清单/.test(t));
  const pilotIdx = reasonTitles.findIndex((t) => /首批安装/.test(t));
  if (scriptIdx >= 0 && pilotIdx >= 0 && scriptIdx > pilotIdx) {
    errors.push('脚本定稿行动宜排在首批安装之前');
  }

  if (!/同一批事实|不确定/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/推动行动|可执行|并列行动/.test(text)) {
    errors.push('compareNotes 或正文应点明差别在建议是否写得能推动行动');
  }

  if (caseBlock && !/原创教学建议|并非.*唯一方案|提议期限/.test(text)) {
    errors.push('结构版示范期限宜标明为提议期限或原创教学建议');
  }

  const reasonsBlob =
    text.includes('reasons={')
      ? text.slice(text.indexOf('reasons={'), text.indexOf('compareNotes'))
      : '';
  if (reasonsBlob && /纸杯图案/.test(reasonsBlob)) {
    errors.push('结构版不得把茶水间旁支升格为并列行动');
  }

  if (!/Wiki|平台组|工程效率组|IT 服务台/.test(caseBlock)) {
    errors.push('主案例宜使用研发入职环境脚本化场景及啰嗦版已出现角色');
  }

  if (structuredConclusion && !/提议试跑|两周/.test(structuredConclusion)) {
    errors.push('结构版宜用正面两周试跑推进表述，而非暂缓全面变更');
  }

  if (structuredConclusion && /先别承诺|暂缓全面停线/.test(structuredConclusion)) {
    errors.push('结构版总建议不宜用「先别承诺全面变更」式旧套路');
  }

  errors.push(...validateLesson43Diagram(root, text));

  const correctMicro = text.match(/correctId="([ABC])"/)?.[1] ?? '';
  if (correctMicro !== LESSON43_MICRO_CORRECT_ID) {
    errors.push(`MicroExercise 正确答案应为 ${LESSON43_MICRO_CORRECT_ID}（本课不固定选 B）`);
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock) {
    for (const banned of LESSON43_BANNED_MICRO_TEMPLATE) {
      if (microBlock.includes(banned)) {
        errors.push(`MicroExercise 不宜沿用第42课微练习模板：「${banned.slice(0, 14)}…」`);
      }
    }
  }
  if (microBlock && !/责任编辑|注号不一致|校对组长/.test(microBlock)) {
    errors.push('MicroExercise 宜使用期刊编校注号不一致场景');
  }

  if (microBlock) {
    const correctKey = `id: '${LESSON43_MICRO_CORRECT_ID}'`;
    const optionCorrect =
      microBlock.match(new RegExp(`${correctKey}[\\s\\S]*?text:\\s*'([^']+)'`))?.[1] ?? '';
    if (optionCorrect && !/责任编辑|校对组长|排版外包接口人/.test(optionCorrect)) {
      errors.push('MicroExercise 正确选项指派角色应全部来自题干');
    }
    if (optionCorrect && !/注号|字段表|排期/.test(optionCorrect)) {
      errors.push('MicroExercise 正确选项动作应对准题干注号不一致问题');
    }
    if (optionCorrect && /还不确定前就召集|还不确定前就拍板/.test(optionCorrect)) {
      errors.push('正确选项不宜在不确定未核前就写「拍板决定」');
    }
    if (optionCorrect && !/还不|不宜|不确定/.test(optionCorrect)) {
      errors.push('MicroExercise 正确选项应保留不确定措辞');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/责任编辑|推动|行动|字段表/.test(explanation)) {
      errors.push('MicroExercise 解析应点明角色与可执行性');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON43_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第43课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-29"/.test(text) || !/^date:\s*2026-12-29$/m.test(text)) {
    errors.push('日期应为 2026-12-29（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l43 = roadmap.lessons?.find((l) => l.lesson === 43);
      if (!l43 || l43.title !== '应用：建议要写得能推动行动') {
        errors.push('路线图应有第 43 课「应用：建议要写得能推动行动」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  return errors;
}

/**
 * Lesson 43 diagram: top = actionable recommendation; middle = parallel actions; facts align.
 */
export function validateLesson43Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-43-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-43-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-43-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/应用练习|推动行动|并列行动|可执行/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用练习第9课建议写得能推动行动');
  }
  if (/面向编辑|内部提示/.test(diagram.caption ?? '')) {
    errors.push('图注不宜写面向编辑的内部提示词');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON43_DIAGRAM_TOP) {
    errors.push('图顶层应与 LESSON43_DIAGRAM_TOP 逐字一致');
  }
  if (!/两周|试跑|脚本试跑版|提议试跑/.test(topText)) {
    errors.push('图顶层应是主动改进试跑型总建议');
  }
  if (/先别承诺下|影子 Excel|误报时间线|结账前上线口径|A-17 试产|炉温钢网/.test(topText)) {
    errors.push('图顶层不宜沿用异常复盘暂缓变更或第42课否定式套路');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }
  if (/^情景$|^变化$|^问题$/.test(middle.label ?? '')) {
    errors.push('图的中层不宜仅用情景/变化/问题类别词');
  }

  const actionItems = middle.items ?? [];
  const actionIds = new Set(actionItems.map((i) => i.id));
  if (actionItems.length !== 3) {
    errors.push('图的中层应正好三条并列行动');
  }

  for (let i = 0; i < 3; i++) {
    const item = actionItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON43_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与行动标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含入职环境脚本化案例六条事实');
  }

  for (const snippet of LESSON43_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r3',
    f5: 'r2',
    f6: 'r1',
  };
  for (const f of facts) {
    if (!f.supports || !actionIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效行动 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const scriptId = actionItems.find((i) => /脚本与清单/.test(i.text ?? ''))?.id;
  const pilotId = actionItems.find((i) => /首批安装/.test(i.text ?? ''))?.id;
  const wrapId = actionItems.find((i) => /试跑汇总/.test(i.text ?? ''))?.id;
  if (scriptId && pilotId) {
    const scriptPos = actionItems.indexOf(actionItems.find((i) => i.id === scriptId));
    const pilotPos = actionItems.indexOf(actionItems.find((i) => i.id === pilotId));
    if (scriptPos > pilotPos) {
      errors.push('图中脚本定稿行动宜排在首批安装之前');
    }
  }
  const scriptFacts = facts.filter((f) => f.supports === scriptId);
  if (
    scriptId
    && (!scriptFacts.some((f) => /八个季度|Wiki 装工具链/.test(f.text))
      || !scriptFacts.some((f) => /Mac 与部分 Linux|密钥轮转/.test(f.text)))
  ) {
    errors.push('脚本定稿行动应含 Wiki 惯例与兼容性/模板类事实');
  }
  const pilotFacts = facts.filter((f) => f.supports === pilotId);
  if (
    pilotId
    && (!pilotFacts.some((f) => /权限申请平均耗时/.test(f.text))
      || !pilotFacts.some((f) => /答疑窗口/.test(f.text)))
  ) {
    errors.push('首批安装行动应含权限耗时与答疑窗口类事实');
  }
  const wrapFacts = facts.filter((f) => f.supports === wrapId);
  if (wrapId && !wrapFacts.some((f) => /白名单增补说明/.test(f.text))) {
    errors.push('试跑汇总行动应含白名单边界类事实');
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON43_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON43_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON44_RECAP_LESSON43 =
  '把第 9 课与第 42 课复习过的「建议要写得能推动行动」用到改稿上：把总建议与并列行动写清楚，让读者知道下一步做什么；改完仍用原事实与原有不确定性。';

const LESSON44_ONE_LINER =
  '间隔回顾第 10 课：辨认你在用归纳（同类理由并列）还是演绎（前句引出后句成链），别把演绎链伪装成三条并列理由；事实与原有不确定性保持原样。';

const LESSON44_CHECK_1 =
  '**归纳**：若干同一类、回答同一问题的理由或事实，共同支撑一个总结观点；各点是**并列**关系，不是「因此」引出下一步。';

const LESSON44_CHECK_2 =
  '**演绎**：前一句引出后一句（因为 A，又因为 B，所以 C）；各点是**推演步骤**，不是同一类的并列项。';

const LESSON44_CHECK_3 =
  '两种都常见、都合法。本课帮读者辨认自己正在用哪一种，并避免把演绎链条伪装成三条并列「理由」。';

const LESSON44_CONCLUSION =
  '建议先只把「公开办事进度状态」迁入 Redis 缓存，个人敏感字段暂留业务库只读实例，两周试跑（提议周期）后再评估是否扩大范围。';

const LESSON44_REASON_TITLES = [
  '归纳·查询收益：早高峰读请求好像主要集中在「公开办事进度状态」查询，办事进度查询 p95 好像达 1.2 秒且慢日志里状态轮询占比较高（是否与晚间批量回写重叠有关还不确定），先迁公开状态最直接。',
  '归纳·合规安全：安全规范禁止个人敏感字段明文入缓存，脱敏/密文字段清单还是草案，是否算已生效边界还不确定。',
  '归纳·容量与变更成本：只迁公开状态可能不必申请 binlog 变更窗口；容量模型作者好像是原厂商顾问，财年内 CPU 余量是否够全量切换还不确定。',
];

const LESSON44_VERBOSE_SIDE_SNIPPET = '三楼茶水间本周换了汤品告示，和缓存方案无关。';

const LESSON44_FACT_SNIPPETS = [
  '早高峰读请求好像主要集中在「公开办事进度状态」查询上；DBA 慢日志导出里状态轮询语句占比较高，是否与晚间批量回写任务重叠有关还不确定。',
  '上周快照写办事进度查询 p95 好像达到 1.2 秒，运维手册还写宜压在 800 毫秒以内。',
  '安全规范要求个人敏感字段不得明文落入缓存。',
  '当前脱敏/密文字段清单还是草案，是否算已生效边界还不确定。',
  '接口组估算只迁公开状态查询时，可能不必申请主库 binlog 订阅变更窗口。',
  '共享盘容量模型 v2 作者好像是原厂商顾问，财年内只读实例 CPU 余量是否够支撑全量切换还不确定。',
];

const LESSON44_BANNED_MAIN_SCENES = [
  '自助借还机',
  '阅览室窗边',
  '绿萝',
  '企业账单 CSV',
  '统一初始化脚本',
  '资料室门口纸本',
  '晨间短讯',
  '两周（原创教学建议期限，自试点实际开始后计）采集晚间队列',
  '全线改到凌晨一点',
];

const LESSON44_BANNED_MICRO_SCENES = [
  'B-07',
  '件杂货',
  '靠泊',
  '拖轮',
  '码头夜班',
  '羽毛球馆',
  '公共晾晒区',
];

const LESSON44_MICRO_CORRECT_ID = 'A';

/**
 * Lesson 44 semantics: interval review of lesson 10 — induction vs deduction (gov query cache case).
 */
export function validateLesson44Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第44课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON44_RECAP_LESSON43) || !/上一课.*第\s*43\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第43课一句话回顾逐字一致');
  }

  if (!/间隔复习|间隔回顾/.test(text)) {
    errors.push('应写明本节是间隔复习：回顾第10课辨认归纳与演绎');
  }

  if (!/间隔回顾第\s*10|回顾第\s*10\s*课|只回顾第\s*10\s*课/.test(text)) {
    errors.push('应点明间隔回顾第10课');
  }

  if (!text.includes(LESSON44_CHECK_1)) {
    errors.push('归纳要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON44_CHECK_2)) {
    errors.push('演绎要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON44_CHECK_3)) {
    errors.push('应写明两种推理都常见、都合法，并帮读者辨认');
  }

  if (!/并列归纳|三步演绎|大前提/.test(text)) {
    errors.push('正文应说明汇报时归纳并列与三步演绎各自的写法场景');
  }

  if (!/第\s*10\s*课/.test(text)) {
    errors.push('正文应点出第10课');
  }

  if (/本课已(经)?讲完.*问题想清楚|今天教完.*回头检查|展开讲授.*界定问题/.test(text)) {
    errors.push('不要把第11–12课主题写成本课已教完或展开讲授');
  }

  if (!/deduction and induction|Deduction and induction/i.test(text)) {
    errors.push('应引用 Pearson 公开介绍或目录中 deduction and induction 表述');
  }

  if (!/explains the difference between deduction and induction/i.test(text)) {
    errors.push('应转述 Pearson 公开介绍 explains the difference between deduction and induction');
  }

  if (!/相似的低层事实收成一组|相似低层事实|相似.*事实收成一组/.test(text)) {
    errors.push('应点明官网概念页与归纳思路的衔接');
  }

  if (!/课程页.*并未|未单独列出.*归纳/.test(text)) {
    errors.push('应说明课程页未单独列出归纳与演绎条目，不宜据课程页下结论');
  }

  if (!/教学设计/.test(text)) {
    errors.push('展开辨认说明时应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明间隔复习顺序是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/^sidebar_position:\s*45$/m.test(text)) {
    errors.push('sidebar_position 应为 45');
  }

  if (!/^lesson:\s*44$/m.test(text)) {
    errors.push('front matter lesson 应为 44');
  }

  for (const snippet of LESSON44_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留政务查询缓存案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON44_BANNED_MAIN_SCENES) {
    if (text.includes(banned)) {
      errors.push(`第44课主案例不宜复用旧课骨架或场景：「${banned.slice(0, 12)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定', '听说', '据说', '大概'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON44_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON44_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !verbose.includes(LESSON44_VERBOSE_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含茶水间汤品旁支且与主线无关');
  }
  if (verbose && /理由一|理由二|理由三/.test(verbose)) {
    errors.push('啰嗦版不宜使用理由一二三假并列骨架');
  }
  if (verbose && !/全量切 Redis|全量切缓存/.test(verbose)) {
    errors.push('啰嗦版宜示范跳跃式全量上线结论');
  }
  if (structuredConclusion && !/^建议/.test(structuredConclusion)) {
    errors.push('结构版结论宜以正面短句「建议」起笔');
  }
  if (structuredConclusion && /在.+前，不宜现在就宣布/.test(structuredConclusion)) {
    errors.push('结构版结论不宜使用超长在……前不宜宣布病句');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (compareNotesBlob.includes('**')) {
    errors.push('compareNotes 不宜写 Markdown 加粗星号');
  }

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/演绎链|大前提|小前提|推论/.test(compareNotesBlob)) {
    errors.push('compareNotes 应给出大前提、小前提、推论的三步演绎对照');
  }

  if (!/茶水间|汤品/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明旁支只留在啰嗦版');
  }

  const reasonsBlob = text.includes('reasons={')
    ? text.slice(text.indexOf('reasons={'), text.indexOf('compareNotes'))
    : '';
  if (reasonsBlob && /茶水间|汤品|旁支/.test(reasonsBlob)) {
    errors.push('结构版 reasons 不得含旁支块或茶水间事实');
  }

  const caseReasonTitles = [...caseBlock.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  if (caseReasonTitles.some((t) => /同属尚不足以/.test(t))) {
    errors.push('结构版理由标题不宜用「同属尚不足以」硬凑');
  }
  for (const title of LESSON44_REASON_TITLES) {
    if (!caseReasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (caseReasonTitles.some((t) => /旁支/.test(t))) {
    errors.push('结构版不得把旁支升格为一条理由');
  }
  if (caseReasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const inductionReasons = caseReasonTitles.filter((t) => /^归纳·/.test(t));
  if (inductionReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条归纳式并列理由');
  }

  if (
    structuredConclusion
    && /两周试跑/.test(structuredConclusion)
    && !/提议周期/.test(structuredConclusion)
  ) {
    errors.push('顶端两周试跑应标明为提议周期');
  }

  if (verbose && /通关卡审批/.test(verbose)) {
    errors.push('啰嗦版不宜保留结构版未使用的「通关卡审批」表述');
  }

  if (!text.includes('p95 好像达到 1.2 秒') && !text.includes('p95 好像达 1.2 秒')) {
    errors.push('结构版与图解应纳入办事进度查询 p95 事实');
  }

  if (!/办事进度查询|Redis|公开办事进度状态/.test(caseBlock)) {
    errors.push('主案例宜使用政务办事进度查询迁缓存场景');
  }

  if (/下一课拟练|第\s*45\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  errors.push(...validateLesson44Diagram(root, text));

  const correctMicro = `correctId="${LESSON44_MICRO_CORRECT_ID}"`;
  if (!text.includes(correctMicro)) {
    errors.push(`MicroExercise 正确答案应为 ${LESSON44_MICRO_CORRECT_ID}`);
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock) {
    for (const banned of LESSON44_BANNED_MICRO_SCENES) {
      if (microBlock.includes(banned)) {
        errors.push(`MicroExercise 不宜复用禁用的前几课场景：「${banned}」`);
      }
    }
    if (!/结账|放弃率|SaaS|订阅制/.test(microBlock)) {
      errors.push('MicroExercise 宜用订阅制 SaaS 结账页拆步评估场景');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/归纳|演绎|大前提|并列见解/.test(optionA)) {
      errors.push('MicroExercise 正确选项应辨认归纳并列或写出三步演绎');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/理由一|理由二|因此/.test(optionB)) {
      errors.push('MicroExercise B 宜体现假并列的演绎链');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/归纳|演绎|并列/.test(explanation)) {
      errors.push('MicroExercise 解析应点明归纳与演绎差别');
    }
    if (explanation && !/B/.test(explanation)) {
      errors.push('MicroExercise 解析应点明 B 选项把演绎链假装成并列');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON44_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第44课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-30"/.test(text) || !/^date:\s*2026-12-30$/m.test(text)) {
    errors.push('日期应为 2026-12-30（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l44 = roadmap.lessons?.find((l) => l.lesson === 44);
      if (!l44 || l44.title !== '间隔复习：归纳和演绎：两种常见推理方式') {
        errors.push('路线图应有第 44 课「间隔复习：归纳和演绎：两种常见推理方式」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/第\s*11\s*课|不适用|不代替/.test(text)) {
    errors.push('适用边界应提及本课不代替第10课及第11课以后步骤');
  }

  return errors;
}

/**
 * Lesson 44 diagram: interval review — three parallel induction reasons only (no side branch).
 */
export function validateLesson44Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-44-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-44-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-44-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/间隔复习|归纳|演绎|并列/.test(diagram.caption ?? '')) {
    errors.push('图注应点明间隔复习第10课归纳与演绎辨认');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }
  if (/旁支|绿萝|茶水间|compareNotes/.test(diagram.caption ?? '')) {
    errors.push('图注与图解不宜写入旁支节点或内部字段名');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON44_CONCLUSION) {
    errors.push('图顶层应与 LESSON44_CONCLUSION 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条归纳理由，不含旁支');
  }
  if (reasonItems.some((i) => /旁支|茶水间|绿萝/.test(i.text ?? ''))) {
    errors.push('图解中层不宜出现旁支节点');
  }

  for (let i = 0; i < LESSON44_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON44_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含政务查询缓存案例六条事实');
  }
  if (facts.some((f) => /茶水间|汤品|旁支|绿萝/.test(f.text ?? ''))) {
    errors.push('图解事实层不得含旁支内容');
  }

  for (const snippet of LESSON44_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON44_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON44_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON45_RECAP_LESSON44 =
  '间隔回顾第 10 课——辨认你在用归纳（同类理由并列）还是演绎（前句引出后句成链），别把演绎链伪装成三条并列理由；事实与原有不确定性保持原样。';

const LESSON45_ONE_LINER =
  '把第 10 课与第 44 课复习过的「辨认归纳和演绎」用到改稿上：决定整体用同类并列（归纳）还是局部用前句引后句（演绎），不再把演绎链拆成三条假并列理由；改完仍用原事实与原有不确定性。';

const LESSON45_CHECK_1 = LESSON44_CHECK_1;
const LESSON45_CHECK_2 = LESSON44_CHECK_2;
const LESSON45_CHECK_3 = LESSON44_CHECK_3;

const LESSON45_CONCLUSION =
  '建议把答疑改为「高频基础题录播沉淀 + 双周一次专题直播 + 日常文字工单」，既不再每周开全场大班直播，也不彻底取消实时直播。';

const LESSON45_REASON_TITLES = [
  '归纳·基础问题重复度高，适合先用录播和文字分流：近两个月约七成提问集中在同一批环境配置与入门操作问题，新学员也经常重复追问前一周刚讲过的基础步骤。',
  '归纳·复杂排障仍需实时交互：纯文字工单来回要多轮才能定位，部分老学员好像更习惯共享屏幕演示报错，但还不确定是否代表多数老学员，不宜一刀切取消直播。',
  '归纳·教务底线与讲师精力：每期须至少一次实时互动答疑，改为双周专题可守住底线，也可能减轻每周大班后半段重复讲基础题对专题备课的挤压。',
];

const LESSON45_VERBOSE_SIDE_SNIPPET = '直播间背景海报有点反光，与模式调整无关。';

const LESSON45_FACT_SNIPPETS = [
  '近两个月答疑记录显示，约七成提问集中在同一批环境配置与入门操作问题。',
  '新学员经常在直播间重复追问前一周刚讲过的基础步骤。',
  '遇到复杂项目报错时，纯文字工单平均要来回三四轮才能定位清楚。',
  '班主任反馈，部分老学员好像更习惯在直播间当场共享屏幕演示报错，但还不确定是否代表多数老学员。',
  '教务规则明确规定，正式付费班每期须提供至少一次实时互动答疑，但未规定必须每周开播。',
  '讲师团队反映，目前每周两小时大班答疑后半段重复讲基础题耗时较多，可能挤压专题备课时间。',
];

const LESSON45_DEDUCTION_MAJOR =
  '教务规则明确规定，正式付费班每期须提供至少一次实时互动答疑。';

const LESSON45_DEDUCTION_MINOR =
  '若彻底取消所有直播答疑、只留录播与文字工单，正式付费班将不再提供实时互动答疑。';

const LESSON45_DEDUCTION_CONCLUSION =
  '因此，若可选方式只剩直播、录播和文字工单，正式付费班每期仍须至少保留一次直播答疑。';

const LESSON45_BANNED_MAIN_SCENES = [
  '办事进度查询',
  'Redis 缓存',
  '备件仓',
  '中心仓',
  '热索引',
  '对象存储',
  'SOP 还是草案',
  '预算也许',
  '试跑（提议周期）',
  '评审会上两条意见',
];

const LESSON45_BANNED_SHELL_TITLES = [
  '归纳·查询与索引收益',
  '归纳·合规保留与加密边界',
  '归纳·改造窗口与预算',
  '归纳·重复库存与仓点物理条件',
];

const LESSON45_BANNED_MICRO_SCENES = [
  '配钥匙',
  '便民小修',
  '便利店',
  '冷链',
  '结账页',
  '小流量试跑',
  '提议周期',
];

const LESSON45_MICRO_CORRECT_ID = 'C';

/**
 * Lesson 45 semantics: application — induction vs deduction (live Q&A mode case).
 */
export function validateLesson45Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第45课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON45_RECAP_LESSON44) || !/上一课.*第\s*44\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第44课一句话回顾逐字一致');
  }

  if (!/今天只练一件事|改稿|把第\s*10\s*课与第\s*44\s*课/.test(text)) {
    errors.push('应写明本节是应用练习：把第10课/第44课辨认归纳与演绎用到草稿上改稿');
  }

  if (!/应用练习|不是新原理课/.test(text)) {
    errors.push('应写明本课是应用练习，不是新原理课');
  }

  if (!/不是间隔复习/.test(text)) {
    errors.push('应点出本课不是间隔复习课');
  }

  if (!text.includes(LESSON45_CHECK_1)) {
    errors.push('归纳要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON45_CHECK_2)) {
    errors.push('演绎要点表述应与第10课教学设计逐字一致');
  }
  if (!text.includes(LESSON45_CHECK_3)) {
    errors.push('应写明两种推理都常见、都合法，并帮读者辨认');
  }

  if (!/第\s*10\s*课/.test(text) || !/第\s*44\s*课/.test(text)) {
    errors.push('正文应点出第10课与第44课');
  }

  if (!/归纳与演绎两种推理方式之别/.test(text)) {
    errors.push('应转述 Pearson 公开介绍：该书说明归纳与演绎两种推理方式之别');
  }

  if (/explains the difference between deduction and induction/i.test(text)) {
    errors.push('正文宜用中文转述 Pearson 介绍，不宜保留英文原句');
  }

  if (!/相似低层事实收成一组|相似.*事实收成一组/.test(text)) {
    errors.push('应点明官网概念页与归纳思路的衔接');
  }

  if (!/课程页.*并未|未单独列出.*归纳/.test(text)) {
    errors.push('应说明课程页未单独列出归纳与演绎条目，不宜据课程页下结论');
  }

  if (!/教学设计/.test(text)) {
    errors.push('应用三步应标明为教学设计');
  }

  if (!/不是原书目录|不是作者官方/.test(text)) {
    errors.push('应声明应用三步是本系列教学设计，不是原书目录或作者官方固定流程');
  }

  if (!/第一步.*辨认|辨认.*理由一/.test(text)) {
    errors.push('正文应写明教学设计第一步：辨认演绎链被标成并列理由');
  }
  if (!/第二步.*改写|改写关系/.test(text)) {
    errors.push('正文应写明教学设计第二步：改写为真正并列的归纳理由');
  }
  if (!/第三步|核对结论|过强结论/.test(text)) {
    errors.push('正文应写明教学设计第三步：核对结论强度与旁支');
  }

  if (!/不得偷偷加码|同一批事实/.test(text)) {
    errors.push('应强调改稿后仍用原事实，不得偷偷加码');
  }

  if (!/^sidebar_position:\s*46$/m.test(text)) {
    errors.push('sidebar_position 应为 46');
  }

  if (!/^lesson:\s*45$/m.test(text)) {
    errors.push('front matter lesson 应为 45');
  }

  for (const snippet of LESSON45_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留售后备件仓网案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON45_BANNED_MAIN_SCENES) {
    if (text.includes(banned)) {
      errors.push(`第45课主案例不宜复用第42–44课场景：「${banned.slice(0, 12)}…」`);
    }
  }

  const hedgeTokens = ['好像', '可能', '还不确定', '约', '据说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  for (const shell of LESSON45_BANNED_SHELL_TITLES) {
    if (text.includes(shell)) {
      errors.push(`第45课不宜照搬第44课理由维度旧壳：「${shell}」`);
    }
  }

  if (/八条正经|评审分歧全部挂入|是否都进了结构版/.test(text)) {
    errors.push('正文不宜保留编辑核对腔表述');
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (/SOP 还是草案|预算也许|试跑中一并核对/.test(caseBlock)) {
    errors.push('主案例不宜沿用第44课 SOP 草案、预算传闻或局部试跑骨架');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON45_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON45_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !verbose.includes(LESSON45_VERBOSE_SIDE_SNIPPET)) {
    errors.push('啰嗦版宜含反光海报旁支且与主线无关');
  }
  if (verbose && !/理由一|理由二|理由三/.test(verbose)) {
    errors.push('啰嗦版宜把演绎链伪装成理由一、二、三');
  }
  if (verbose && !/所以|因此/.test(verbose)) {
    errors.push('啰嗦版宜用所以/因此串联伪装并列的推演');
  }
  if (verbose && !/彻底取消所有直播|一律改为文字工单/.test(verbose)) {
    errors.push('啰嗦版宜示范彻底取消直播的过激结论');
  }
  if (structuredConclusion && !/^建议/.test(structuredConclusion)) {
    errors.push('结构版结论宜以正面短句「建议」起笔');
  }

  const compareNotesBlob = text.includes('compareNotes')
    ? text.slice(text.indexOf('compareNotes'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (compareNotesBlob.includes('**')) {
    errors.push('compareNotes 不宜写 Markdown 加粗星号');
  }

  if (!/同一批事实|不确定/.test(compareNotesBlob + text)) {
    errors.push('compareNotes 应点明两版使用同一批事实与不确定词');
  }

  if (!/第一步.*辨认|辨认/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第一步（辨认）改了什么');
  }
  if (!/第二步|改写关系|归纳/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第二步（改写关系）改了什么');
  }
  if (!/第三步|过强|旁支/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明第三步（核对强度与旁支）改了什么');
  }

  if (!/演绎链|大前提|小前提|推论/.test(compareNotesBlob)) {
    errors.push('compareNotes 应给出大前提、小前提、推论的三步演绎对照');
  }

  if (!/反光|海报/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明旁支只留在啰嗦版');
  }

  if (!/断裂|假并列/.test(compareNotesBlob)) {
    errors.push('compareNotes 应点明啰嗦版为断裂假并列');
  }

  if (!text.includes(LESSON45_DEDUCTION_MAJOR)) {
    errors.push('compareNotes 演绎大前提应与教务规则原文逐字一致');
  }
  if (!text.includes(LESSON45_DEDUCTION_MINOR)) {
    errors.push('compareNotes 应含小前提：彻底取消直播则不再提供实时互动答疑');
  }
  if (!text.includes(LESSON45_DEDUCTION_CONCLUSION)) {
    errors.push('compareNotes 演绎推论应与课文规定逐字一致');
  }

  const reasonsBlob = text.includes('reasons={')
    ? text.slice(text.indexOf('reasons={'), text.indexOf('compareNotes'))
    : '';
  if (reasonsBlob && /反光|海报|旁支/.test(reasonsBlob)) {
    errors.push('结构版 reasons 不得含旁支块或反光海报事实');
  }

  const caseReasonTitles = [...caseBlock.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON45_REASON_TITLES) {
    if (!caseReasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与图解一致：「${title.slice(0, 20)}…」`);
    }
  }
  if (caseReasonTitles.some((t) => /^理由\s*[一二三123]/.test(t.trim()))) {
    errors.push('结构版不宜用「理由一、二、三」式标题（留给啰嗦版作错例）');
  }

  const inductionReasons = caseReasonTitles.filter((t) => /^归纳·/.test(t));
  if (inductionReasons.length !== 3) {
    errors.push('CaseCompare 结构版应有三条归纳式并列理由');
  }

  if (structuredConclusion && /试跑/.test(structuredConclusion) && !/提议周期/.test(structuredConclusion)) {
    errors.push('若结论含试跑应标明提议周期');
  }

  if (!/直播答疑|教研组|内训/.test(caseBlock)) {
    errors.push('主案例宜使用企业内训直播答疑模式调整场景');
  }

  if (caseBlock && /彻底取消实时直播/.test(structuredConclusion) && !/也不彻底取消实时直播/.test(structuredConclusion)) {
    errors.push('结构版结论应写明不彻底取消实时直播');
  }

  if (/下一课拟练|第\s*46\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  errors.push(...validateLesson45Diagram(root, text));

  const correctMicro = `correctId="${LESSON45_MICRO_CORRECT_ID}"`;
  if (!text.includes(correctMicro)) {
    errors.push(`MicroExercise 正确答案应为 ${LESSON45_MICRO_CORRECT_ID}`);
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock) {
    for (const banned of LESSON45_BANNED_MICRO_SCENES) {
      if (microBlock.includes(banned)) {
        errors.push(`MicroExercise 不宜复用禁用的前几课场景：「${banned}」`);
      }
    }
    if (!/Wiki|独立访问权限|接口字典/.test(microBlock)) {
      errors.push('MicroExercise 宜使用技术文档 Wiki 合并评估场景');
    }
    const optionC = microBlock.match(/id:\s*'C'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionC && !/大前提|小前提|推论/.test(optionC)) {
      errors.push('MicroExercise 正确选项应写出三步演绎');
    }
    if (optionC && !/涉及生产密钥说明的页面须保留独立访问权限/.test(optionC)) {
      errors.push('MicroExercise 正确选项演绎大前提应来自题干安全审计规范原文');
    }
    if (optionC && /小流量试跑|提议周期|双周一次/.test(optionC)) {
      errors.push('MicroExercise 正确选项不宜套用保留+试跑旧模板');
    }
    const optionA = microBlock.match(/id:\s*'A'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionA && !/下周五|必须全部合并|以后再说/.test(optionA)) {
      errors.push('MicroExercise A 宜忽略规则并下过强合并期限');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/加强协作|持续优化|摆在一起/.test(optionB)) {
      errors.push('MicroExercise B 宜体现异质堆叠或口号式写法');
    }
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/演绎|推论|大前提/.test(explanation)) {
      errors.push('MicroExercise 解析应点明演绎边界');
    }
    if (explanation && !/A/.test(explanation)) {
      errors.push('MicroExercise 解析应点明 A 选项问题');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON45_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第45课规定的一句话要点一致');
  }

  if (!/localeDate="2026-12-31"/.test(text) || !/^date:\s*2026-12-31$/m.test(text)) {
    errors.push('日期应为 2026-12-31（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l45 = roadmap.lessons?.find((l) => l.lesson === 45);
      if (!l45 || l45.title !== '应用：归纳和演绎：两种常见推理方式') {
        errors.push('路线图应有第 45 课「应用：归纳和演绎：两种常见推理方式」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/不代替|不适用/.test(text)) {
    errors.push('适用边界应提及本课不代替第10课、第44课分项练习');
  }

  return errors;
}

/**
 * Lesson 45 diagram: application — live Q&A mode, six facts in three pairs.
 */
export function validateLesson45Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-45-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-45-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-45-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/应用|归纳|演绎/.test(diagram.caption ?? '')) {
    errors.push('图注应点明应用课辨认归纳与演绎并改稿');
  }
  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }
  if (/拆掉假并列演绎链/.test(diagram.caption ?? '')) {
    errors.push('图注不宜写「拆掉假并列演绎链」');
  }
  if (/旁支|反光|海报/.test(diagram.caption ?? '')) {
    errors.push('图注与图解不宜写入旁支节点');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  if (!top) {
    errors.push('图缺少顶层');
    return errors;
  }
  const topText = top.items?.[0]?.text ?? '';
  if (topText !== LESSON45_CONCLUSION) {
    errors.push('图顶层应与 LESSON45_CONCLUSION 逐字一致');
  }

  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }

  const reasonItems = middle.items ?? [];
  const reasonIds = new Set(reasonItems.map((i) => i.id));
  if (reasonItems.length !== 3) {
    errors.push('图的中层应正好三条归纳理由，不含旁支');
  }
  if (reasonItems.some((i) => /旁支|反光|海报/.test(i.text ?? ''))) {
    errors.push('图解中层不宜出现旁支节点');
  }

  for (let i = 0; i < LESSON45_REASON_TITLES.length; i++) {
    const item = reasonItems.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON45_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含直播答疑模式案例六条事实');
  }
  if (facts.some((f) => /反光|海报|旁支/.test(f.text ?? ''))) {
    errors.push('图解事实层不得含旁支内容');
  }

  for (const snippet of LESSON45_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const factOrder = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
  for (let i = 0; i < factOrder.length; i++) {
    if (facts[i]?.id !== factOrder[i]) {
      errors.push(`图底层事实顺序应为 f1–f6 按 r1(f1,f2)→r2(f3,f4)→r3(f5,f6) 排列`);
      break;
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}`);
    }
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON45_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON45_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON46_RECAP_LESSON45 =
  '把第 10 课与第 44 课复习过的「辨认归纳和演绎」用到改稿上：决定整体用同类并列（归纳）还是局部用前句引后句（演绎），不再把演绎链拆成三条假并列理由；改完仍用原事实与原有不确定性。';

const LESSON46_ONE_LINER =
  '拿到一篇汇报或方案草稿后，先判断它主要卡在引入、推理、建议中的哪一环；只卡一环就先修那一环；三环都卡则按「引入 → 推理 → 建议」依次改稿；事实与原有不确定性保持原样。';

const LESSON46_CONCLUSION =
  '建议下月暂不加开周末双班，而是针对周五晚至周六上午的复杂配置工单，由一线值班组、研发二线与排班主管分三项动作推进整改，并在三周后（提议复盘节点）复核超时率。';

const LESSON46_SCQ_SITUATION = '过去三个季度，大客户常规工单基本在两小时内响应。';
const LESSON46_SCQ_COMPLICATION = '上季度大客户工单响应超时率升到 18%。';
const LESSON46_SCQ_QUESTION = '下月是否要加开周末双班？';

const LESSON46_REASON_TITLES = [
  '一线值班组针对周五晚至周六上午的复杂配置工单补齐排查清单（常规类已稳定在半小时内，不必全面铺开）',
  '研发二线在周五晚至周六上午增设固定值守窗口（提议动作），以减少约六成超时工单卡在等二线排查的情况',
  '排班主管先跟人力核对调休与补贴成本（目前好像还没核对完，还不确定是否批得下来），核清前不启动周末双班',
];

const LESSON46_FACT_SNIPPETS = [
  '超时主要集中在周五晚到周六上午的复杂配置工单。',
  '常规密码与权限类工单仍稳定在半小时内响应。',
  '一线值班组统计，约六成超时工单卡在等研发二线排查日志，而不是一线无人接单。',
  '周末白天的常规咨询量并没有明显上升，一线值班组目前仍能接住。',
  '排班主管核对过现有工时，一线值班组排班已接近上限。',
  '加开周末双班涉及的调休与补贴成本好像还没跟人力核对完，还不确定是否批得下来。',
];

const LESSON46_BANNED_MAIN_SCENES = [
  '叫号屏',
  '分诊',
  '试屏只覆盖八个',
  '四万八千元',
  '疏散示意贴',
  '晨曦路',
  '雨具架',
];

/**
 * Lesson 46 semantics: stage review — intro / reasoning / recommendation rings.
 */
export function validateLesson46Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第46课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON46_RECAP_LESSON45) || !/上一课.*第\s*45\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第45课一句话回顾逐字一致');
  }

  if (!/阶段复习|不是新概念课/.test(text)) {
    errors.push('应写明本课是阶段复习，不是新概念课');
  }

  if (!/不是应用改稿|也不是应用改稿/.test(text)) {
    errors.push('应写明本课不是应用改稿课');
  }

  if (!/先判断/.test(text) || !/引入.*推理.*建议|哪一环/.test(text)) {
    errors.push('应写明先判断草稿卡在引入、推理、建议哪一环');
  }

  if (!/第\s*36/.test(text) || !/第\s*45/.test(text)) {
    errors.push('应回看第36–45课间隔复习与应用，每项只回一句要点');
  }

  if (!/第\s*4\s*课|读者心里/.test(text) || !/第\s*36|第\s*37/.test(text)) {
    errors.push('应回叙引入环：读者心里的问题（第 4、36–37 课）');
  }

  if (!/第\s*8\s*课|情景/.test(text) || !/第\s*40|第\s*41/.test(text)) {
    errors.push('应回叙引入环：情景把读者带到问题前（第 8、40–41 课）');
  }

  if (!/第\s*9\s*课|推动行动|能执行/.test(text) || !/第\s*42|第\s*43/.test(text)) {
    errors.push('应回叙建议环：行动建议（第 9、42–43 课）');
  }

  if (!/第\s*10\s*课|归纳|演绎/.test(text) || !/第\s*44|第\s*45/.test(text)) {
    errors.push('应回叙推理环：归纳与演绎（第 10、44–45 课）');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/provoke action/i.test(text) || !/lead to change/i.test(text)) {
    errors.push('应转述课程页 provoke action and lead to change');
  }

  if (!/教学设计/.test(text)) {
    errors.push('三环串联顺序应标明为教学设计，不是原书固定流程');
  }

  if (!/引入 → 推理 → 建议|引入.*推理.*建议/.test(text)) {
    errors.push('应写明三环都缺时按引入→推理→建议串联改稿');
  }

  if (/第\s*47\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/分散练过|串成一套诊断/.test(text)) {
    errors.push('应写明本课把前几阶段分散练过的引入、推理、建议串成诊断顺序');
  }

  if (/37、41、43、45\s*课.*串联过|37\s*课串联/.test(text)) {
    errors.push('不宜声称第37、41、43、45课早已串联过三环');
  }

  if (/不写章节页码|不引用页码|撰写本节前已打开|后续课次只作衔接|不提前写尚未定稿/.test(text)) {
    errors.push('正文不宜保留编辑说明残留（页码、后续课次、撰写核对等）');
  }

  if (!/两环同时|引入 → 推理 → 建议/.test(text)) {
    errors.push('应说明两环或三环卡住时按引入→推理→建议先后处理');
  }

  if (!/主要卡在建议环|主要缺建议环|唯独缺建议环|主要缺第\s*9\s*课建议/.test(text)) {
    errors.push('主案例应判为主要缺建议环（引入与推理合格）');
  }

  if (!/^sidebar_position:\s*47$/m.test(text)) {
    errors.push('sidebar_position 应为 47');
  }

  if (!/^lesson:\s*46$/m.test(text)) {
    errors.push('front matter lesson 应为 46');
  }

  for (const snippet of LESSON46_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留运维复盘案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON46_BANNED_MAIN_SCENES) {
    if (text.includes(banned)) {
      errors.push(`第46课不宜复用旧主案例或模板场景：「${banned.slice(0, 12)}…」`);
    }
  }

  const hedgeTokens = ['好像', '还不确定', '约'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!text.includes(LESSON46_SCQ_SITUATION) || !text.includes(LESSON46_SCQ_COMPLICATION)) {
    errors.push('结构版 scq 应保留合格引入的情景与变化');
  }
  if (!/scq=\{\{/.test(caseBlock + text) || !text.includes(LESSON46_SCQ_QUESTION)) {
    errors.push('CaseCompare 应通过 scq 属性保留「下月是否要加开周末双班？」');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON46_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON46_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !/高度重视大客户体验|加强一线与研发协同|完善值班响应机制/.test(verbose)) {
    errors.push('啰嗦版宜示范建议环口号式结尾');
  }
  if (verbose && !/过去三个季度|18%|周末双班/.test(verbose)) {
    errors.push('啰嗦版开头宜含合格 SCQ 引入（常态、18% 变化、周末双班问题）');
  }
  if (verbose && !/工单时段与类型|瓶颈与一线负载|排班与加班成本/.test(verbose)) {
    errors.push('啰嗦版中间宜含三组归类小标题，体现合格归纳');
  }

  if (!/B2B|客户运维|周末双班|18%/.test(caseBlock)) {
    errors.push('主案例宜使用 B2B 云服务客户运维团队周末双班复盘场景');
  }

  if (!/茶水间咖啡机|新豆子/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（茶水间咖啡机）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON46_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与课文一致：「${title.slice(0, 20)}…」`);
    }
  }

  if (!/同一批六条事实|六条事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批六条事实');
  }

  if (!/引入环合格|推理环合格|建议环/.test(text)) {
    errors.push('compareNotes 应点明引入与推理合格、主要缺建议环');
  }

  errors.push(...validateLesson46Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && !/草稿甲|草稿乙|草稿丙/.test(microBlock)) {
    errors.push('MicroExercise 宜使用三份短草稿对号入座配对题');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/引入环|推理环|建议环/.test(explanation)) {
      errors.push('MicroExercise 解析应点明甲/乙/丙各卡哪一环');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON46_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第46课规定的一句话要点一致');
  }

  if (!/localeDate="2027-01-01"/.test(text) || !/^date:\s*2027-01-01$/m.test(text)) {
    errors.push('日期应为 2027-01-01（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l46 = roadmap.lessons?.find((l) => l.lesson === 46);
      if (!l46 || l46.title !== '阶段复习：先判断草稿卡在「引入、推理、建议」哪一环') {
        errors.push('路线图应有第 46 课「阶段复习：先判断草稿卡在「引入、推理、建议」哪一环」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/不适用|不代替/.test(text)) {
    errors.push('适用边界应提及本课不代替第36–45课分项练习');
  }

  return errors;
}

export function validateLesson46Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-46-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-46-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-46-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }
  if (!/六条事实|结构版/.test(diagram.caption ?? '')) {
    errors.push('图注应说明背景引入见正文结构版、图聚焦六条事实');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!top) {
    errors.push('图缺少顶层');
  }
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }

  const topItems = top?.items ?? [];
  if (topItems.length !== 1) {
    errors.push('图顶层应只放一条结构版总建议，不得混入通用诊断说明');
  }
  const topText = topItems[0]?.text ?? '';
  if (topText !== LESSON46_CONCLUSION) {
    errors.push('图顶层应与 LESSON46_CONCLUSION 逐字一致');
  }

  const middleIds = (middle.items ?? []).map((i) => i.id);
  const reasonIds = new Set(middleIds);
  const rItems = (middle.items ?? []).filter((i) => i.id?.startsWith('r'));
  if (rItems.length !== 3 || middleIds.length !== 3) {
    errors.push('图中间层应正好三条并列行动 r1–r3');
  }

  for (let i = 0; i < 3; i++) {
    const item = middle.items?.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON46_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含运维复盘案例六条事实');
  }

  for (const snippet of LESSON46_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const factOrder = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
  for (let i = 0; i < factOrder.length; i++) {
    if (facts[i]?.id !== factOrder[i]) {
      errors.push('图底层事实顺序应为 f1–f6 按 r1(f1,f2)→r2(f3,f4)→r3(f5,f6) 排列');
      break;
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (facts.some((f) => /咖啡机|新豆子/.test(f.text ?? ''))) {
    errors.push('图解事实层不得含旁支内容');
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON46_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON46_CONCLUSION 逐字一致');
  }

  return errors;
}

const LESSON47_RECAP_LESSON46 =
  '拿到一篇汇报或方案草稿后，先判断它主要卡在引入、推理、建议中的哪一环；只卡一环就先修那一环；三环都卡则按「引入 → 推理 → 建议」依次改稿；事实与原有不确定性保持原样。';

const LESSON47_ONE_LINER =
  '把第 46 课的三环诊断顺序用到改稿上：先逐环判断引入、推理、建议，三环都卡则按「引入 → 推理 → 建议」依次改稿；事实与原有不确定性保持原样。';

const LESSON47_CONCLUSION =
  '建议下月改为『保留精简图文月刊 + 每周两条短视频引流』（提议方案），不全面停掉图文，也不启动短视频日更。';

const LESSON47_SCQ_SITUATION = '过去一年，会员月刊图文推文平均打开率稳定在 18% 左右。';
const LESSON47_SCQ_COMPLICATION = '最近两个月打开率降到 11%。';
const LESSON47_SCQ_QUESTION = '下月要不要全面停掉图文、改成短视频日更？';

const LESSON47_REASON_TITLES = [
  '图文仍承担老会员翻找清单与成分表的作用，由内容编辑组精简长文篇幅（提议动作），不必全面停掉图文',
  '短视频单条完播率约 35%，但引流到券页的点击率好像还没有图文高、是否受发布时间影响还不确定，先由视频拍摄组与会员运营专员按每周两条试发四周（提议周期）观察效果',
  '视频拍摄组人手吃紧，且外包剪辑月度报价据说多出约三万元、预算能否追加还没跟财务核对完、还不确定，由会员运营专员先与财务核对预算，核清前不启动日更',
];

const LESSON47_FACT_SNIPPETS = [
  '会员运营专员抽查发现，老会员最常收藏的是门店优惠清单和新品成分表，图文更方便随时翻找。',
  '近两月图文推文平均字数拉长到三千字以上，后半段阅读完成率明显偏低。',
  '上月试发了三条短视频，单条完播率约 35%。',
  '这三条短视频引流到券页的点击率好像还没有图文高，是否受发布时间影响还不确定。',
  '视频拍摄组目前只有两人，还要兼顾门店活动拍摄，按日更节奏脚本和剪辑产能明显跟不上。',
  '外包剪辑的月度报价据说要多出约三万元，市场部季度预算能不能追加还没跟财务核对完，还不确定。',
];

const LESSON47_BANNED_MAIN_SCENES = [
  '周末双班',
  '大客户工单',
  'B2B 云服务',
  '共享测试池',
  '测试环境',
  'DBA',
  '研发代表',
  '独占测试节点',
  '叫号屏',
  '四万八千元',
];

/**
 * Lesson 47 semantics: application — three intro/reasoning/recommendation rings.
 */
export function validateLesson47Content(text, root = process.cwd()) {
  const errors = [];

  if (!/原创虚构/.test(text)) {
    errors.push('第47课正文应标明案例为原创虚构（非原书/非真实事件）');
  }

  if (!text.includes(LESSON47_RECAP_LESSON46) || !/上一课.*第\s*46\s*课.*我们练过/.test(text)) {
    errors.push('上节回顾应与规定的第46课一句话回顾逐字一致');
  }

  if (!/应用练习/.test(text) || !/不是阶段复习/.test(text)) {
    errors.push('应写明本课是应用练习，不是阶段复习');
  }

  if (!/三环诊断|先判断|哪一环/.test(text)) {
    errors.push('应写明应用第46课三环诊断顺序');
  }

  if (!/第\s*46/.test(text)) {
    errors.push('应回指第 46 课判断方法');
  }

  if (!/引入.*推理.*建议|引入 → 推理 → 建议/.test(text)) {
    errors.push('应写明三环都卡时按引入→推理→建议依次改稿');
  }

  if (!/identify the reader's question/i.test(text)) {
    errors.push('应转述课程页 identify the reader\'s question');
  }

  if (!/provoke action/i.test(text) || !/lead to change/i.test(text)) {
    errors.push('应转述课程页 provoke action and lead to change');
  }

  if (!/organise your thinking before you start writing/i.test(text)) {
    errors.push('应转述 Pearson organise your thinking before you start writing');
  }

  if (!/教学设计/.test(text)) {
    errors.push('串联步骤应标明为教学设计，不是原书固定流程');
  }

  if (/第\s*48\s*课[：:]/.test(text)) {
    errors.push('读者可见正文（含适用边界）不得预告尚未定稿的下一课标题');
  }

  if (!/三环都卡|三环同时|三环都缺/.test(text)) {
    errors.push('主案例应判为三环都卡（与第46课只卡建议环形成互补）');
  }

  if (!/^sidebar_position:\s*48$/m.test(text)) {
    errors.push('sidebar_position 应为 48');
  }

  if (!/^lesson:\s*47$/m.test(text)) {
    errors.push('front matter lesson 应为 47');
  }

  for (const snippet of LESSON47_FACT_SNIPPETS) {
    if (!text.includes(snippet)) {
      errors.push(`CaseCompare/图解应保留会员月刊案例事实：「${snippet.slice(0, 16)}…」`);
    }
  }

  for (const banned of LESSON47_BANNED_MAIN_SCENES) {
    const caseBlockPre = text.includes('<CaseCompare')
      ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
      : '';
    if (caseBlockPre.includes(banned)) {
      errors.push(`第47课主案例不宜复用旧场景：「${banned.slice(0, 12)}…」`);
    }
  }

  const caseBlockEarly = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';
  if (!/零售|会员月刊|打开率/.test(caseBlockEarly)) {
    errors.push('主案例宜使用零售连锁会员月刊改版场景');
  }
  for (const role of ['内容编辑组', '视频拍摄组', '会员运营专员', '财务']) {
    if (caseBlockEarly && !caseBlockEarly.includes(role)) {
      errors.push(`啰嗦版主案例应明确交代角色：${role}`);
    }
  }

  const hedgeTokens = ['好像', '还不确定', '约', '据说'];
  for (const token of hedgeTokens) {
    if (!text.includes(token)) {
      errors.push(`正文应保留「${token}」等原样措辞`);
    }
  }

  const caseBlock = text.includes('<CaseCompare')
    ? text.slice(text.indexOf('<CaseCompare'), text.indexOf('/>', text.indexOf('<CaseCompare')) + 2)
    : '';

  if (!text.includes(LESSON47_SCQ_SITUATION) || !text.includes(LESSON47_SCQ_COMPLICATION)) {
    errors.push('结构版 scq 应保留合格引入的情景与变化');
  }
  if (!/scq=\{\{/.test(caseBlock + text) || !text.includes(LESSON47_SCQ_QUESTION)) {
    errors.push('CaseCompare 应通过 scq 属性保留停图文改日更的决策问题');
  }

  const structuredConclusion = caseBlock.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (structuredConclusion !== LESSON47_CONCLUSION) {
    errors.push('CaseCompare conclusion 应与课文/图解顶层判断逐字一致（见 LESSON47_CONCLUSION）');
  }

  const verbose = caseBlock.match(/verbose="([^"]*)"/)?.[1] ?? '';
  if (verbose && !verbose.includes(LESSON47_SCQ_SITUATION)) {
    errors.push('啰嗦版应含与 scq 情景一致的打开率基线');
  }
  if (verbose && !verbose.includes(LESSON47_SCQ_COMPLICATION)) {
    errors.push('啰嗦版应含与 scq 变化一致的打开率下降');
  }
  if (verbose && !/短视频时代|流量红利|转变思维|拥抱短视频浪潮/.test(verbose)) {
    errors.push('啰嗦版宜示范引入错位与口号式建议环');
  }
  if (verbose && !/理由一|理由二|理由三/.test(verbose)) {
    errors.push('啰嗦版宜示范推理环假并列标签');
  }

  if (!/投影仪|灯泡/.test(text)) {
    errors.push('啰嗦版宜含不参与成理由的旁支（会议室投影仪灯泡）');
  }

  if (/三环同时发软|推理环发软/.test(text)) {
    errors.push('正文宜用「三环同时卡住」「推理环薄弱」等表述，不宜用「发软」');
  }

  if (/不提前写尚未定稿/.test(text)) {
    errors.push('读者可见正文不宜保留编辑说明（不提前写尚未定稿等）');
  }

  const reasonTitles = [...text.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const title of LESSON47_REASON_TITLES) {
    if (!reasonTitles.includes(title)) {
      errors.push(`结构版理由标题应与课文一致：「${title.slice(0, 20)}…」`);
    }
  }

  if (!/同一批六条事实|六条事实/.test(text)) {
    errors.push('compareNotes 应点明两版使用同一批六条事实');
  }

  if (!/引入环|推理环|建议环/.test(text)) {
    errors.push('compareNotes 应分环点明啰嗦版卡点');
  }

  if (!/只卡建议环|第\s*46\s*课/.test(text)) {
    errors.push('应点明与第46课只卡建议环案例的互补关系');
  }

  errors.push(...validateLesson47Diagram(root, text));

  if (!/correctId="B"/.test(text)) {
    errors.push('MicroExercise 正确答案应为 B');
  }

  const microBlock = text.includes('<MicroExercise')
    ? text.slice(text.indexOf('<MicroExercise'), text.indexOf('/>', text.indexOf('<MicroExercise')) + 2)
    : '';

  if (microBlock && !/社区医院|叫号屏/.test(microBlock)) {
    errors.push('MicroExercise 宜使用社区医院门诊叫号屏改造申请场景');
  }

  if (microBlock) {
    const explanation = microBlock.match(/explanation="([^"]+)"/)?.[1] ?? '';
    if (explanation && !/推理环/.test(explanation)) {
      errors.push('MicroExercise 解析应点明主要卡在推理环');
    }
    if (explanation && !/引入|建议/.test(explanation)) {
      errors.push('MicroExercise 解析应说明引入与建议已合格');
    }
    if (explanation && !/传闻|据说|定论/.test(explanation)) {
      errors.push('MicroExercise 解析应提醒不要把据说线路写成定论');
    }
    if (microBlock.includes('十寸屏') || /供应商排期/.test(microBlock)) {
      errors.push('MicroExercise 宜用「大厅叫号屏」表述，且选项不宜引入题干未写的「排期」');
    }
    const optionB = microBlock.match(/id:\s*'B'[\s\S]*?text:\s*'([^']+)'/)?.[1] ?? '';
    if (optionB && !/前置条件|风险|假并列|据说/.test(optionB)) {
      errors.push('MicroExercise B 宜点明前置条件/风险被假并列后推出过强结论');
    }
  }

  const hero = text.match(/oneLiner="([^"]+)"/)?.[1] ?? '';
  const fmOneLiner = text.match(/^one_liner:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (hero && fmOneLiner && hero !== fmOneLiner) {
    errors.push('one_liner 应与 LessonHero oneLiner 完全一致');
  }

  if (hero && hero !== LESSON47_ONE_LINER) {
    errors.push('LessonHero oneLiner 应与第47课规定的一句话要点一致');
  }

  if (!/localeDate="2027-01-02"/.test(text) || !/^date:\s*2027-01-02$/m.test(text)) {
    errors.push('日期应为 2027-01-02（front matter 与 LessonChrome）');
  }

  const roadmapPath = path.join(root, 'src/data/pyramid-roadmap.json');
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8'));
      const l47 = roadmap.lessons?.find((l) => l.lesson === 47);
      if (!l47 || l47.title !== '应用：先判断草稿卡在「引入、推理、建议」哪一环') {
        errors.push('路线图应有第 47 课「应用：先判断草稿卡在「引入、推理、建议」哪一环」');
      }
    } catch {
      errors.push('无法解析 pyramid-roadmap.json');
    }
  }

  const prose = text.replace(/^import[^\n]+\n/gm, '');
  if (/CaseCompare\s*组件|PyramidDiagram\s*组件|\bJSON\b|pull request/i.test(prose)) {
    errors.push('正文不宜出现组件、JSON、PR 等开发术语');
  }

  if (!/不适用|不代替/.test(text)) {
    errors.push('适用边界应提及本课不代替第36–46课分项练习');
  }

  return errors;
}

export function validateLesson47Diagram(root, lessonText = '') {
  const errors = [];
  const diagramPath = path.join(root, 'src/data/pyramid-lesson-47-diagram.json');
  if (!fs.existsSync(diagramPath)) {
    errors.push('缺少 pyramid-lesson-47-diagram.json');
    return errors;
  }
  let diagram;
  try {
    diagram = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
  } catch {
    errors.push('pyramid-lesson-47-diagram.json 不是合法 JSON');
    return errors;
  }

  if (!/虚构/.test(diagram.caption ?? '')) {
    errors.push('图注应标明虚构教学案例');
  }
  if (!/六条事实|三条行动/.test(diagram.caption ?? '')) {
    errors.push('图注应说明情景—变化—问题见正文引入、图聚焦六条事实');
  }
  if (/\bscq\b/i.test(diagram.caption ?? '')) {
    errors.push('图注不宜出现内部字段名 scq');
  }
  if (!/情景—变化—问题/.test(diagram.caption ?? '')) {
    errors.push('图注应写明情景—变化—问题见正文结构版引入');
  }

  const top = diagram.levels?.find((l) => l.layer === 'top');
  const middle = diagram.levels?.find((l) => l.layer === 'middle');
  if (!top) {
    errors.push('图缺少顶层');
  }
  if (!middle) {
    errors.push('图缺少中间层');
    return errors;
  }

  const topItems = top?.items ?? [];
  if (topItems.length !== 1) {
    errors.push('图顶层应只放一条结构版总建议');
  }
  const topText = topItems[0]?.text ?? '';
  if (topText !== LESSON47_CONCLUSION) {
    errors.push('图顶层应与 LESSON47_CONCLUSION 逐字一致');
  }

  const middleIds = (middle.items ?? []).map((i) => i.id);
  const reasonIds = new Set(middleIds);
  const rItems = (middle.items ?? []).filter((i) => i.id?.startsWith('r'));
  if (rItems.length !== 3 || middleIds.length !== 3) {
    errors.push('图中间层应正好三条并列行动 r1–r3');
  }

  for (let i = 0; i < 3; i++) {
    const item = middle.items?.find((r) => r.id === `r${i + 1}`);
    if (item && item.text !== LESSON47_REASON_TITLES[i]) {
      errors.push(`图解 r${i + 1} 应与理由标题逐字一致`);
    }
  }

  const facts = diagram.levels?.find((l) => l.id === 'facts')?.items ?? [];
  if (facts.length !== 6) {
    errors.push('图底层应含会员月刊案例六条事实');
  }

  for (const snippet of LESSON47_FACT_SNIPPETS) {
    if (!facts.some((f) => f.text === snippet)) {
      errors.push(`图底层事实应与课文一致：「${snippet.slice(0, 14)}…」`);
    }
  }

  const factOrder = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
  for (let i = 0; i < factOrder.length; i++) {
    if (facts[i]?.id !== factOrder[i]) {
      errors.push('图底层事实顺序应为 f1–f6 按 r1(f1,f2)→r2(f3,f4)→r3(f5,f6) 排列');
      break;
    }
  }

  const expectedSupports = {
    f1: 'r1',
    f2: 'r1',
    f3: 'r2',
    f4: 'r2',
    f5: 'r3',
    f6: 'r3',
  };
  for (const f of facts) {
    if (!f.supports || !reasonIds.has(f.supports)) {
      errors.push(`事实「${f.text?.slice(0, 12)}…」的 supports 必须指向有效理由 id`);
    }
    if (expectedSupports[f.id] && f.supports !== expectedSupports[f.id]) {
      errors.push(`事实 ${f.id} 应 supports ${expectedSupports[f.id]}，不宜挂在其他理由下`);
    }
  }

  if (facts.some((f) => /投影仪|灯泡|食堂/.test(f.text ?? ''))) {
    errors.push('图解事实层不得含旁支内容');
  }

  const caseConclusion = lessonText.match(/conclusion="([^"]+)"/)?.[1] ?? '';
  if (caseConclusion && caseConclusion !== LESSON47_CONCLUSION) {
    errors.push('课文 conclusion 应与 LESSON47_CONCLUSION 逐字一致');
  }

  return errors;
}

function main() {
  const root = process.cwd();
  const target =
    process.argv[2] ??
    path.join(SERIES_DIR, fs.readdirSync(path.join(root, SERIES_DIR)).find((f) => /^20\d{2}-\d{2}-\d{2}-lesson-\d+\.mdx$/.test(f)) ?? '');

  const result = validateLessonFile(target, root);
  if (!result.ok) {
    console.error(`validate-pyramid-lesson: FAIL (${result.rel})`);
    for (const e of result.errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-pyramid-lesson: OK (${result.rel})`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main();
}