import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  validateLessonFile,
  parseFrontMatter,
  validateLesson02Content,
  validateLesson03Content,
  validateLesson04Content,
  validateLesson04Diagram,
  validateLesson05Content,
  validateLesson05Diagram,
  validateLesson06Content,
  validateLesson06Diagram,
  validateLesson07Content,
  validateLesson07Diagram,
  validateLesson08Content,
  validateLesson08Diagram,
  validateLesson09Content,
  validateLesson09Diagram,
  validateLesson10Content,
  validateLesson10Diagram,
  validateLesson11Content,
  validateLesson11Diagram,
  validateLesson12Content,
  validateLesson12Diagram,
  validateLesson13Content,
  validateLesson13Diagram,
  validateLesson14Content,
  validateLesson14Diagram,
  validateLesson15Content,
  validateLesson15Diagram,
  validateLesson16Content,
  validateLesson16Diagram,
  validateLesson17Content,
  validateLesson17Diagram,
  validateLesson18Content,
  validateLesson18Diagram,
  validateLesson19Content,
  validateLesson19Diagram,
  validateLesson20Content,
  validateLesson20Diagram,
  validateLesson21Content,
  validateLesson21Diagram,
  validateLesson22Content,
  validateLesson22Diagram,
  validateLesson23Content,
  validateLesson23Diagram,
  validateLesson24Content,
  validateLesson24Diagram,
  validateLesson25Content,
  validateLesson25Diagram,
  validateLesson26Content,
  validateLesson26Diagram,
  validateLesson27Content,
  validateLesson27Diagram,
  validateLesson28Content,
  validateLesson28Diagram,
  validateLesson29Content,
  validateLesson29Diagram,
  validateLesson30Content,
  validateLesson30Diagram,
  validateLesson31Content,
  validateLesson31Diagram,
  validateLesson32Content,
  validateLesson32Diagram,
  validateLesson34Content,
  validateLesson34Diagram,
  validateLesson35Content,
  validateLesson35Diagram,
  validateLesson36Content,
  validateLesson36Diagram,
  validateLesson37Content,
  validateLesson37Diagram,
  validateLesson38Content,
  validateLesson38Diagram,
  validateLesson39Content,
  validateLesson39Diagram,
  validateLesson40Content,
  validateLesson40Diagram,
  validateLesson41Content,
  validateLesson41Diagram,
  validateLesson42Content,
  validateLesson42Diagram,
  validateLesson43Content,
  validateLesson43Diagram,
  validateLesson44Content,
  validateLesson44Diagram,
  validateLesson45Content,
  validateLesson45Diagram,
  validateLesson46Content,
  validateLesson46Diagram,
  validateLesson47Content,
  validateLesson47Diagram,
} from './validate-pyramid-lesson.mjs';

test('parseFrontMatter reads keys', () => {
  const fm = parseFrontMatter('---\nlesson: 1\nseries: pyramid\n---\n');
  assert.equal(fm.lesson, '1');
  assert.equal(fm.series, 'pyramid');
});

test('validateLessonFile rejects wrong directory', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-'));
  const bad = path.join(root, 'docs/wrong/lesson.mdx');
  fs.mkdirSync(path.dirname(bad), {recursive: true});
  fs.writeFileSync(
    bad,
    `---\nseries: pyramid\nlesson: 1\nsidebar_position: 2\ntitle: t\ndescription: d\ndate: 2026-11-16\none_liner: o\n---\n<PyramidSeriesRoot></PyramidSeriesRoot>`,
  );
  const r = validateLessonFile(bad, root);
  assert.equal(r.ok, false);
});

test('validateLessonFile accepts lesson 01 fixture', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-16-lesson-01.mdx',
  );
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson02Content rejects conflicting micro exercise and AC side topic', () => {
  const badSnippet = `
原创虚构
<CaseCompare scene="" verbose="空调好像不太稳" compareNotes={['并不支撑改期']} />
<MicroExercise correctId="B" options={[{ id: 'B', text: '我们把评审改到周四。周四我要外出半天。' }]} />
一篇表达只能有一个总观点
`;
  const errors = validateLesson02Content(badSnippet);
  assert.ok(errors.some((e) => e.includes('MicroExercise B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('空调')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('绝对表述')), errors.join('; '));
});

test('validateLessonFile accepts lesson 02 fixture', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-18-lesson-02.mdx',
  );
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson03Content rejects invented page refs and wrong exercise answer', () => {
  const badSnippet = `
原创虚构
啰嗦版已经先说了结论
好像 不确定 有人说
留到后续课
<MicroExercise correctId="A" options={[{ id: 'B', text: '往返更轻松' }]} />
主管反对切换
本课已讲完读者问题
p. 42
`;
  const errors = validateLesson03Content(badSnippet);
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('主管反对')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('读者问题')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('页码')), errors.join('; '));
});

test('validateLessonFile accepts lesson 03 fixture', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-19-lesson-03.mdx',
  );
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson04Content rejects wrong-question case and false scope claims', () => {
  const badSnippet = `
原创虚构
好像 有人说
结业证书 讲师在业内口碑
<CaseCompare verbose="培训很好" compareNotes={['两版一样', '与去不去周四这场无关']} />
<MicroExercise correctId="A" options={[{ id: 'B', text: '别的' }]} />
本课已讲完 SCQ 步骤
今天讲完问题界定
课程页还讲到分组检查、复杂情境里如何界定问题、行动建议等。
这些分别留到第 5–7 课、第 8 课和第 11 课。
p. 88
完全等量
title: '理由 3：这场培训是可选的，错过也不影响考核。',
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson04Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('啰嗦版') || e.includes('答非所问')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('SCQ')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('页码')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('完全等量')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('完全无关') || e.includes('周四')), errors.join('; '));
  assert.ok(
    errors.some((e) => e.includes('roadmap') || e.includes('第 9 课') || e.includes('行动建议')),
    errors.join('; '),
  );
  assert.ok(errors.some((e) => e.includes('考核')), errors.join('; '));
  assert.ok(errors.length >= 6, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson04Diagram rejects reason 3 with 考核 elevation', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-04-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-04-diagram.json'),
    JSON.stringify({
      levels: [
        {
          id: 'reasons',
          items: [{id: 'r3', text: '这场培训是可选的，错过也不影响考核。'}],
        },
      ],
    }),
  );
  const errors = validateLesson04Diagram(root);
  assert.ok(errors.some((e) => e.includes('考核')), errors.join('; '));
});

test('validateLessonFile accepts lesson 04 fixture', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-20-lesson-04.mdx',
  );
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson05Content rejects mixed-facts case and false scope claims', () => {
  const badSnippet = `
原创虚构
好像 可能 不一定
<CaseCompare compareNotes={['完全等量', '换了一组事实']} verbose="只有雨" />
留到第 6 课
本课已讲完见解
p. 12
<MicroExercise correctId="A" options={[{ id: 'B', text: '和墙面有关' }]} />
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson05Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('第 7 课')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('页码')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('完全等量')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('见解')), errors.join('; '));
  assert.ok(errors.length >= 5, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson05Content rejects railing under doors-windows and dev jargon', () => {
  const badMicro = `
原创虚构
留到第 6 课
第 7 课
好像 可能 不一定
差别只在是否按同类分组
野餐让人放松
啰嗦版把天气混在一段话里
CaseCompare 组件里结构版仍用结论
Grouping together low-level facts
<CaseCompare compareNotes={['结构版使用完全相同的事实与不确定性措辞']} verbose="好像可能不一定" />
<MicroExercise
  prompt="要不要先小规模粉刷"
  correctId="B"
  options={[
    { id: 'A', text: '客厅墙皮有一小块鼓起来。厨房水槽下面管子上次滴答过。卧室窗户关不严。阳台栏杆螺丝好像松了一个。' },
    { id: 'B', text: '和墙面有关：客厅墙皮有一小块鼓起来。和门窗有关：卧室窗户关不严；阳台栏杆螺丝好像松了一个。' },
    { id: 'C', text: '早该粉刷一下' },
  ]}
/>`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson05Content(badMicro, root);
  assert.ok(errors.some((e) => e.includes('门窗')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('组件') || e.includes('开发术语')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('题干')), errors.join('; '));
});

test('validateLesson05Content rejects bakery fact under peer-time group', () => {
  const badCase = `
原创虚构
留到第 6 课
第 7 课
好像 可能 不一定
差别只在是否按同类分组
野餐让人放松
啰嗦版把天气混在一段话里
Grouping together low-level facts
<CaseCompare compareNotes={['结构版使用完全相同的事实与不确定性措辞']} verbose="好像可能不一定小周面包店" />
reasons={[
  { title: '组别 4：同伴与时间', facts: ['朋友小周周六上午有事。', '有人说上次那家面包店周六排队很长。'] },
]}
<MicroExercise correctId="B" prompt="出租前要处理哪些问题" options={[
  { id: 'A', text: '墙皮。管子。窗户。栏杆。' },
  { id: 'B', text: '和墙面有关：墙皮。和给排水有关：管子。和门窗有关：窗户。和栏杆安全有关：栏杆。' },
  { id: 'C', text: '早该粉刷' },
]} />
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson05Content(badCase, root);
  assert.ok(errors.some((e) => e.includes('同伴与时间')), errors.join('; '));
});

test('validateLesson05Diagram rejects mis-assigned facts', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-05-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-05-diagram.json'),
    JSON.stringify({
      caption: '无见解步骤说明',
      levels: [
        {
          id: 'groups',
          layer: 'middle',
          label: '理由',
          items: [{id: 'g2', text: '用具'}],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [{id: 'f1', supports: 'g1', text: '野餐垫上周用完还没洗。'}],
        },
      ],
    }),
  );
  const errors = validateLesson05Diagram(root);
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('野餐垫')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('第 6 课')), errors.join('; '));
});

test('validateLesson05Diagram rejects bakery under g4', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-05-bakery-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-05-diagram.json'),
    JSON.stringify({
      caption: '见解留到第 6 课',
      levels: [
        {
          id: 'groups',
          layer: 'middle',
          label: '同类组别',
          items: [{id: 'g4', text: '同伴与时间'}],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {id: 'f4a', supports: 'g4', text: '朋友小周周六上午有事。'},
            {id: 'f4b', supports: 'g4', text: '有人说上次那家面包店周六排队很长。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson05Diagram(root);
  assert.ok(errors.some((e) => e.includes('面包店')), errors.join('; '));
});

test('validateLessonFile accepts lesson 05 fixture', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-21-lesson-05.mdx',
  );
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson06Content rejects ungrouped listing, false scope, and over-strong insight', () => {
  const badSnippet = `
原创虚构
好像 可能 不一定
Drawing an insight
留到第 7 课
本课已讲完分组检查
p. 12
<CaseCompare compareNotes={['换了一组事实']} verbose="周日一定晴" conclusion="这周末必去野餐" />
reasons={[
  { title: '天气与日子：预报都带不确定性', facts: ['周六预报说午后可能阵雨，不一定下透。', '周日好像更晴一点，但也不确定。'] },
]}
<MicroExercise correctId="A" options={[{ id: 'B', text: '从相似点抽出见解' }]} />
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson06Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('第 7 课') || e.includes('分组检查')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('页码')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('必去') || e.includes('过强')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson06Content rejects count-only insight and dev jargon', () => {
  const badSnippet = `
原创虚构
好像 可能 不一定
Drawing an insight from having seen the similarity
留到第 7 课
There are three reasons
差别在于是否抽出与事实强度相符的见解
Saturday预报
<CaseCompare compareNotes={['结构版使用完全相同的事实与不确定性措辞']} verbose="好像可能不一定" />
reasons={[
  { title: '天气与日子：一共有两条天气消息', facts: ['周六预报说午后可能阵雨，不一定下透。', '周日好像更晴一点，但也不确定。'] },
]}
<MicroExercise prompt="团队聚餐" correctId="B" options={[
  { id: 'A', text: '和口味有关：有人不吃辣。和时间有关：周三晚上。' },
  { id: 'B', text: '口味和时间都还不定型，需要再定一版' },
  { id: 'C', text: '必须定周三晚川菜馆' },
]} />
PyramidDiagram 组件
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson06Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('个数') || e.includes('There are three')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('组件') || e.includes('开发术语')), errors.join('; '));
});

test('validateLesson06Diagram rejects group labels and mis-assigned facts', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-06-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-06-diagram.json'),
    JSON.stringify({
      caption: '无见解说明',
      levels: [
        {
          id: 'groups',
          layer: 'middle',
          label: '同类组别',
          items: [{id: 'g1', text: '天气与日子'}],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {id: 'f1a', supports: 'g1', text: '周六预报说午后可能阵雨，不一定下透。'},
            {id: 'f1b', supports: 'g2', text: '周日好像更晴一点，但也不确定。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson06Diagram(root);
  assert.ok(errors.some((e) => e.includes('见解') || e.includes('middle')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('更晴')), errors.join('; '));
});

test('validateLessonFile accepts lesson 06 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-22-lesson-06.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson07Content rejects missing critical check and count-as-insight', () => {
  const badSnippet = `
原创虚构
好像 可能 不一定
How to Look Critically at the Groupings
There are three reasons
not an appropriate insight
本课已讲完 SCQ
MECE 是正解
完全等量
p. 88
上一课抽出见解
批判性检查
个数对不对 分组找得对不对 见解是否恰当
同一批事实
差别在检查
饭团 便利店
最近两次迭代里，需求在群里中途改过，有人说可能没注意到 @ 提醒。
在群里搜旧对话，有时要等挺久才出结果，不一定每次都很慢。
上周试运行里，八人团队里大概三人好像打开过看板视图，其余好像还没点开。
后端同事说留在群里上下文已经都在，可能不太想两边切。
安全同事说供应商的数据条款可能还在审，目前好像不能下定论。
免费席位上限明年一季度可能碰到，还不确定会不会超。
<CaseCompare conclusion="下周就换，必须切换" verbose="好像可能不一定" />
reasons={[
  { title: '一共有三条理由', facts: ['最近两次迭代里，需求在群里中途改过，有人说可能没注意到 @ 提醒。'] },
]}
<MicroExercise correctId="A" options={[{ id: 'B', text: '流程还不' }]} />
PyramidDiagram 组件
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson07Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('SCQ') || e.includes('教完')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('MECE') || e.includes('教学用语')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson07Diagram rejects wrong count and mis-assigned facts', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-07-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-07-diagram.json'),
    JSON.stringify({
      caption: '无检查说明',
      levels: [
        {
          id: 'reasons',
          layer: 'middle',
          label: '类别',
          items: [
            {id: 'r1', text: 'There are three reasons'},
            {id: 'r2', text: '试用'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {id: 'f1', supports: 'r1', text: '最近两次迭代里，需求在群里中途改过。'},
            {id: 'f2', supports: 'r9', text: '在群里搜旧对话，有时要等挺久才出结果，不一定每次都很慢。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson07Diagram(root);
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('正好')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r9')), errors.join('; '));
});

test('validateLesson07Content rejects contradictory @/search compareNotes and weak micro explanations', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const baseFacts = `
原创虚构 好像 可能 不一定
不超过事实强度的见解
批判性检查 检查并列
How to Look Critically at the Groupings
not an appropriate insight
个数对不对 分组找得对不对 见解是否恰当
同一批事实 差别在检查 个数 分组 见解
饭团 便利店
最近两次迭代里，需求在群里中途改过，有人说可能没注意到 @ 提醒。
在群里搜旧对话，有时要等挺久才出结果，不一定每次都很慢。
上周试运行里，八人团队里大概三人好像打开过看板视图，其余好像还没点开。
后端同事说留在群里上下文已经都在，可能不太想两边切。
安全同事说供应商的数据条款可能还在审，目前好像不能下定论。
免费席位上限明年一季度可能碰到，还不确定会不会超。
title: '协作跟帖：需求中途改动与可能漏看 @'
title: '试用与意愿'
title: '切换前提'
`;
  const badCompare = `${baseFacts}
<CaseCompare compareNotes={[
  '却把搜旧消息慢与 @ 漏看混成一条',
  '结构版经检查后保留三条并列理由',
]} />
<MicroExercise correctId="B" explanation="A 把无关旁支算进个数" options={[
  { id: 'A', text: '一共有四条理由各算一条关旧路径' },
  { id: 'B', text: '流程：还不。系统：还不。规则：标准下月才公布。' },
]} prompt="可能下月才公布新版 有人好像还不会传附件 还不确定要不要先改路径" />
`;
  const compareErrors = validateLesson07Content(badCompare, root);
  assert.ok(
    compareErrors.some((e) => e.includes('相似点') || e.includes('前错后对')),
    compareErrors.join('; '),
  );

  const badMicro = `${baseFacts}
<CaseCompare compareNotes={['差别在检查', '相似点群内信息']} />
<MicroExercise correctId="B" explanation="A 把无关旁支算进个数，结论过强" options={[
  { id: 'A', text: '一共有四条理由各算一条关旧路径' },
  { id: 'B', text: '流程：还不不能假设。系统：上传习惯还没稳住。规则：标准下月才公布。' },
]} prompt="上司说差旅标准可能下月才公布新版，目前还不确定要不要先改路径。有人好像还不会传附件" />
`;
  const microErrors = validateLesson07Content(badMicro, root);
  assert.ok(
    microErrors.some((e) => e.includes('无关旁支')),
    microErrors.join('; '),
  );
  assert.ok(
    microErrors.some((e) => e.includes('规则条') || e.includes('不确定性')),
    microErrors.join('; '),
  );
  assert.ok(
    microErrors.some((e) => e.includes('谨慎总判断')),
    microErrors.join('; '),
  );
});

test('validateLessonFile accepts lesson 07 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-23-lesson-07.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson08Content rejects missing SCQ path and premature answer', () => {
  const badSnippet = `
原创虚构 好像 可能 不一定
并列理由 个数 分组 见解
Situation Complication Question
SCQ Framework identifying the question in your reader's mind
How to Build a Pyramid identify the reader's question
第4课 弄清读者心里的问题
先说结论 顶端答案
第9课 第10课 第11课 第12课
本课已讲完行动建议
教学设计
第5课 第7课 分组 见解 检查
同一批事实 S→C→Q 情景 变化 问题
停车位 摇号 麻辣香锅 食堂
财务同事说捐款入账可能要等新捐赠管理办法出台，还不确定能否和抽奖奖金走同一笔预算。
工会介绍捐步时提到步数可以折算小额捐款，但具体额度口径好像还在和法务核对。
有的同事在茶水间聊天时好像更想保留面对面热闹感。
也有人表示愿意试试捐步，但目前好像还没有统一问卷结果。
活动筹备组说距离年会还有六周，节目单好像还在收意见。
去年年会到场率大概八成，抽奖时现场气氛挺热闹。
筹备同事担心大改形态可能来不及排练收尾，也不一定来得及把捐步互动排进流程。
<CaseCompare conclusion="立刻全面改成捐步" verbose="公司年会按惯例有压轴抽奖" />
reasons={[
  { title: '预算与合规', facts: ['财务同事说捐款入账可能要等新捐赠管理办法出台，还不确定能否和抽奖奖金走同一笔预算。'] },
  { title: '同事偏好', facts: ['有的同事在茶水间聊天时好像更想保留面对面热闹感。'] },
]}
<MicroExercise correctId="A" options={[
  { id: 'B', text: '应该先定高峰演练。' },
]} explanation="B 很好" />
PyramidDiagram 组件
p. 12
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson08Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('行动建议') || e.includes('教完')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('三条')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson08Content rejects missing scq prop and 小规模抽奖 conclusion', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 不一定
并列理由 个数 分组 见解
Situation Complication Question
SCQ Framework identifying the question in your reader's mind
How to Build a Pyramid identify the reader's question
第4课 弄清读者心里的问题
先说结论 顶端答案
第9课 第10课 第11课 第12课
教学设计
第5课 第7课 分组 见解 检查
同一批事实 S→C→Q 情景 变化 问题
停车位 摇号 麻辣香锅 食堂
财务同事说捐款入账可能要等新捐赠管理办法出台，还不确定能否和抽奖奖金走同一笔预算。
工会介绍捐步时提到步数可以折算小额捐款，但具体额度口径好像还在和法务核对。
有的同事在茶水间聊天时好像更想保留面对面热闹感。
也有人表示愿意试试捐步，但目前好像还没有统一问卷结果。
活动筹备组说距离年会还有六周，节目单好像还在收意见。
去年年会到场率大概八成，抽奖时现场气氛挺热闹。
筹备同事担心大改形态可能来不及排练收尾，也不一定来得及把捐步互动排进流程。
<CaseCompare conclusion="可先保留小规模抽奖" verbose="公司年会按惯例有压轴抽奖" />
title: '预算与合规'
title: '同事偏好'
title: '筹备节奏'
<MicroExercise correctId="B" explanation="带到问题" options={[
  { id: 'B', text: '多年来上午十点档是大家接受的惯例（情景）。今年傍晚货梯占用与观摩编制都还不明朗（变化）。在观摩与货梯影响未查清前，不宜现在就宣布改到周五傍晚；可先并排摸底。' },
]} />
`;
  const errors = validateLesson08Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('scq')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('小规模')), errors.join('; '));
});

test('validateLesson08Diagram rejects SCQ-only middle layer and bad supports', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-08-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-08-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '有一个问题'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '情景',
          items: [
            {id: 'r1', text: '情景'},
            {id: 'r2', text: '变化'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {id: 'f1', supports: 'r1', text: '财务同事说捐款入账可能还要等。'},
            {id: 'f2', supports: 'r9', text: '有的同事好像更想热闹。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson08Diagram(root);
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('正好')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r9')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('问题') || e.includes('答案')), errors.join('; '));
});

test('validateLessonFile accepts lesson 08 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-24-lesson-08.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson09Content rejects recommendations that skip verification before pilot', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const prematureSnippet = `
原创虚构 好像 可能 不一定
情景 变化 带到 问题前
How to Deal with Action Ideas provoke action and lead to change
推动行动 教学设计 第4课 第5课 第7课 第8课 第10课 第11课 第12课
同一批事实 绿植 浇灌 并列行动 可执行
三楼会议室多年来凭前台登记领钥匙，同事一般熟悉这套做法。
工作日下午两点到四点高峰时段，纸质登记表常常约满，偶尔为签字先后顺序争执。
IT 同事说工牌读头接口可能能对接，但与会议室日历的联动还没试过，排期好像还要四到六周，还不确定能否赶上本季度窗口。
安防同事说若改成自助进出，审计日志格式可能要用新规，制度草案好像还在内审，还不确定何时能定稿。
有的团队习惯到前台当面交接钥匙，也有人表示愿意用 App 提前一天预约。
设施组拿到读头安装报价单，但采购审批周期好像还不明朗，不一定本季能走完。
<CaseCompare verbose="绿植" conclusion="在未来六周仅对三楼高峰并排试运行工牌预约，并保留登记兜底；不宜全楼一律刷牌自助。" />
title: '联调与合规：两周内由 IT 与安防试连工牌读头接口，书面确认审计日志能否满足当前草案要求，并盯采购审批节点。'
title: '并排试点：高峰并行六周'
title: '摸清意愿：发问询'
compareNotes 啰嗦版以题目式标题和意见收尾 差别在建议是否写得能推动行动
<MicroExercise correctId="B" explanation="保留好像还不确定原样" options={[
  { id: 'B', text: '还不明朗前建议先保留主档，并排试跑一次周五演练；行动：行政申请两次周五上午演练名额。' },
  { id: 'A', text: '关于客户演示时段调整的意见稿：建议研究一下。' },
  { id: 'C', text: '去年演示纪要扫描件文件名很长。' },
]} />
`;
  const errors = validateLesson09Content(prematureSnippet, root);
  assert.ok(errors.some((e) => e.includes('核实') || e.includes('批准')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('试连') || e.includes('缺口')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('收尾')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('原创教学')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('一次')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('好像')), errors.join('; '));
});

test('validateLesson09Content rejects vague recommendations and missing Action Ideas quote', () => {
  const badSnippet = `
原创虚构 好像 可能 不一定
情景 变化 带到 问题前
教学设计
第4课 第5课 第7课 第8课
第10课 第11课 第12课
本课已讲完归纳与演绎
推动行动
同一批事实
绿植 浇灌
三楼会议室多年来凭前台登记领钥匙，同事一般熟悉这套做法。
工作日下午两点到四点高峰时段，纸质登记表常常约满，偶尔为签字先后顺序争执。
IT 同事说工牌读头接口可能能对接，但与会议室日历的联动还没试过，排期好像还要四到六周，还不确定能否赶上本季度窗口。
安防同事说若改成自助进出，审计日志格式可能要用新规，制度草案好像还在内审，还不确定何时能定稿。
有的团队习惯到前台当面交接钥匙，也有人表示愿意用 App 提前一天预约。
设施组拿到读头安装报价单，但采购审批周期好像还不明朗，不一定本季能走完。
<CaseCompare verbose="下月起全楼应一律刷牌自助。" conclusion="建议考虑一下会议室优化" />
title: '联调与合规'
compareNotes 里差别在建议是否写得能推动行动
<MicroExercise correctId="A" options={[
  { id: 'B', text: '下月起全面改档。' },
  { id: 'A', text: '关于时段的意见稿。' },
  { id: 'C', text: '共享盘路径很长。' },
]} explanation="很好" />
PyramidDiagram 组件
p. 9
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson09Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('Action Ideas') || e.includes('provoke')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('并列行动')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('空话') || e.includes('建议考虑')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson09Content rejects SCQ claims when scq prop present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 不一定 能推动行动
情景 变化 带到 问题前
How to Deal with Action Ideas provoke action and lead to change
教学设计 第4课 第5课 第7课 第8课 第10课 第11课 第12课
同一批事实 绿植 浇灌 并列行动
三楼会议室多年来凭前台登记领钥匙，同事一般熟悉这套做法。
工作日下午两点到四点高峰时段，纸质登记表常常约满，偶尔为签字先后顺序争执。
IT 同事说工牌读头接口可能能对接，但与会议室日历的联动还没试过，排期好像还要四到六周，还不确定能否赶上本季度窗口。
安防同事说若改成自助进出，审计日志格式可能要用新规，制度草案好像还在内审，还不确定何时能定稿。
有的团队习惯到前台当面交接钥匙，也有人表示愿意用 App 提前一天预约。
设施组拿到读头安装报价单，但采购审批周期好像还不明朗，不一定本季能走完。
<CaseCompare scq={{ situation: 'x', complication: 'y', question: 'z' }} verbose="ok" conclusion="建议先在未来六周并排试点工牌预约，并保留前台登记兜底；不宜现在就宣布全楼一律刷牌自助。" />
title: '联调与合规：试连接口'
title: '并排试点：高峰并行六周'
title: '摸清意愿：发问询'
compareNotes 结构版先展示 SCQ
<MicroExercise correctId="B" explanation="推动行动与可执行并列" options={[
  { id: 'B', text: '还不明朗前建议先保留主档，并排试跑；行动：两周内说明缺口。' },
  { id: 'A', text: '关于客户演示时段调整的意见稿：建议研究一下。' },
  { id: 'C', text: '去年演示纪要扫描件文件名很长。' },
]} />
`;
  const errors = validateLesson09Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('scq') || e.includes('SCQ')), errors.join('; '));
});

test('validateLesson09Diagram rejects non-action middle layer and bad supports', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-09-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-09-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '建议考虑优化会议室'}],
        },
        {
          id: 'actions',
          layer: 'middle',
          items: [
            {id: 'r1', text: '情景'},
            {id: 'r2', text: '变化'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {id: 'f1', supports: 'r1', text: 'IT 同事说工牌读头接口可能能对接。'},
            {id: 'f2', supports: 'r9', text: '有的团队习惯到前台当面交接钥匙。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson09Diagram(root);
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('并列行动')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r9')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('空话') || e.includes('可执行') || e.includes('试点')), errors.join('; '));
});

test('validateLessonFile accepts lesson 09 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-25-lesson-09.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson10Content rejects disguised deduction chains and missing Pearson quote', () => {
  const badSnippet = `
原创虚构 好像 可能 不一定 还不确定
推动行动 能拍板 建议考虑一下
教学设计
第5–6课 第11课 第12课
本课已讲完问题想清楚
相似的低层事实收成一组
归纳 演绎
课程页并未单独列出归纳
同一批事实 推理关系
三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。
本学期学校把早自习铃改到七点十分；六点半时宿舍走廊可能还比较安静，但还不确定新作息下六点半收听率会不会掉。
设备组说调钟软件可能能一键改时，但与课表播报模块的联动好像还没试过。
播音员反映七点半前录音棚外人声夹杂可能更少，但录音棚上午档预约表常常约满。
有老师觉得六点半利于简短校务提醒，也有同学表示希望多睡二十分钟再听。
上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。
<CaseCompare verbose="ok" conclusion="下月起必须全线改到七点半" />
title: '理由一：早自习改了'
compareNotes 结构版使用完全相同的事实与不确定性措辞
<MicroExercise correctId="A" explanation="很好" options={[
  { id: 'A', text: '理由一：打滑。理由二：所以有险。理由三：因此必须铺垫。' },
  { id: 'B', text: '三个归纳并列点支撑判断。' },
]} />
PyramidDiagram 组件
p. 64
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson10Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('deduction') || e.includes('Pearson')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('改档') || e.includes('升格')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('页码') || e.includes('64')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson10Diagram rejects count-style middle layer and bad supports', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-10-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-10-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '下月起必须全线改七点半'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '理由一：改了'},
            {id: 'r2', text: '理由二：所以'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {id: 'f1', supports: 'r1', text: '三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。'},
            {id: 'f2', supports: 'r9', text: '上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson10Diagram(root);
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('正好')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r9')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('归纳') || e.includes('不宜')), errors.join('; '));
});

test('validateLesson10Content rejects fake-parallel compareNotes without deduction contrast', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 不一定 还不确定
推动行动 能拍板
explains the difference between deduction and induction
Deduction and induction
相似的低层事实收成一组
归纳 演绎 教学设计 第5–6课 第11课 第12课
课程页并未单独列出归纳 不代替第5课
三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。
本学期学校把早自习铃改到七点十分；六点半时宿舍走廊可能还比较安静，但还不确定新作息下六点半收听率会不会掉。
设备组说调钟软件可能能一键改时，但与课表播报模块的联动好像还没试过。
播音员反映七点半前录音棚外人声夹杂可能更少，但录音棚上午档预约表常常约满。
有老师觉得六点半利于简短校务提醒，也有同学表示希望多睡二十分钟再听。
上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。
菜单 食堂
<CaseCompare conclusion="在联动未试前不宜全线改档，可先试播。" verbose="食堂" />
title: '归纳·收听习惯与作息衔接'
title: '归纳·制作条件与预约档期'
title: '归纳·意见与试点样本'
compareNotes={['同一批事实', '两版一样好']}
<MicroExercise correctId="B" explanation="归纳并列而非演绎伪装" options={[
  { id: 'A', text: '理由一：打滑。理由二：所以有险。理由三：因此必须铺垫。' },
  { id: 'B', text: '风险、保洁、诉求三类并列支撑谨慎判断；若用演绎则前后引申。' },
]} />
`;
  const errors = validateLesson10Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('伪装') || e.includes('演绎链')), errors.join('; '));
});

test('validateLesson10Content rejects dishonest r2 title and premature pilot conclusion', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定 不一定
explains the difference between deduction and induction
Deduction and induction
相似的低层事实收成一组
归纳 演绎 教学设计 第5–6课 第11课 第12课
课程页并未单独列出归纳
三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。
本学期学校把早自习铃改到七点十分；六点半时宿舍走廊可能还比较安静，但还不确定新作息下六点半收听率会不会掉。
设备组说调钟软件可能能一键改时，但与课表播报模块的联动好像还没试过。
播音员反映七点半前录音棚外人声夹杂可能更少，但录音棚上午档预约表常常约满。
有老师觉得六点半利于简短校务提醒，也有同学表示希望多睡二十分钟再听。
上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。
菜单 食堂
<CaseCompare verbose="食堂" conclusion="在课表播报联动还没试、试播样本还不代表全体前，不宜现在就宣布全线改到七点半；可先并排试播两周（提议期限）再据收听与课表冲突数据拍板是否调整固定开播时刻。" />
title: '归纳·制作条件与预约档期：棚外人声与上午约满是同一类制作与档期问题，并列看待。'
title: '归纳·收听习惯与作息衔接：六点半惯例与新早自习铃并存，收听率还不确定。'
title: '归纳·意见与试点样本：师生偏好与试播反馈都还不足以支撑立刻全线改档。'
compareNotes={['同一批事实', '演绎步骤伪装', '理由一 理由二', '早自习铃改到七点十分 → 六点半收听场景可能受影响 → 在联动与样本未清前先试播再定']}
<MicroExercise correctId="B" explanation="B 很好。" options={[
  { id: 'A', text: '理由一：打滑。理由二：所以有险。理由三：因此必须铺垫。' },
  { id: 'B', text: '三类并列；若用演绎则去年有打滑→雨天坡道更吃紧→先局部试点。' },
]} />
`;
  const errors = validateLesson10Content(snippet, root);
  assert.ok(
    errors.some((e) => e.includes('同一类档期') || e.includes('制作与技术条件')),
    errors.join('; '),
  );
  assert.ok(
    errors.some((e) => e.includes('核对') || e.includes('排上棚')),
    errors.join('; '),
  );
  assert.ok(errors.some((e) => e.includes('更吃紧')), errors.join('; '));
  assert.ok(
    errors.filter((e) =>
      /同一类档期|排上棚|更吃紧/.test(e),
    ).length >= 3,
    errors.join('; '),
  );
});

test('validateLesson10Content rejects micro explanation that denies escalation', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定 不一定
explains the difference between deduction and induction
Deduction and induction
相似的低层事实收成一组
归纳 演绎 教学设计 第5–6课 第11课 第12课
课程页并未单独列出归纳
三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。
本学期学校把早自习铃改到七点十分；六点半时宿舍走廊可能还比较安静，但还不确定新作息下六点半收听率会不会掉。
设备组说调钟软件可能能一键改时，但与课表播报模块的联动好像还没试过。
播音员反映七点半前录音棚外人声夹杂可能更少，但录音棚上午档预约表常常约满。
有老师觉得六点半利于简短校务提醒，也有同学表示希望多睡二十分钟再听。
上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。
菜单 食堂
<CaseCompare verbose="食堂" conclusion="在联动还没试前不宜全线改档；应先核对限定试播能否排上棚、是否依赖尚未试过的联动；可行后再开始限定试播，并以两周（原创教学建议期限，自试播实际开始后计）再拍板。" />
title: '归纳·改档的制作与技术条件：棚档约满与课表联动都尚未落实。'
title: '归纳·收听习惯与作息衔接：收听率还不确定。'
title: '归纳·意见与试点样本：样本还不代表全体。'
compareNotes={['同一批事实', '伪装', '演绎链可以是：早自习铃改到七点十分 → 收听率还不确定 → 联动好像还没试过、样本不代表全体、棚约满 → 不宜全线改档，应先核对试播', '两周为原创教学建议']}
<MicroExercise correctId="B" explanation="B 没有新增题干外事实；A 是假并列。" options={[
  { id: 'A', text: '理由一：打滑。理由二：所以有险。理由三：因此必须铺垫。' },
  { id: 'B', text: '并列归纳；演绎：去年打滑→雨天坡道更吃紧→局部试点。' },
]} />
`;
  const errors = validateLesson10Content(snippet, root);
  assert.ok(
    errors.some((e) => e.includes('没有新增题干外事实') || e.includes('升格')),
    errors.join('; '),
  );
  assert.ok(
    errors.some((e) => e.includes('A') && e.includes('过强')),
    errors.join('; '),
  );
});

test('validateLesson10Diagram rejects dishonest r2 middle label', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-10-r2-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-10-diagram.json'),
    JSON.stringify({
      caption: '归纳与演绎虚构案例',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [
            {
              id: 's1',
              text: '不宜全线改档；可先并排试播两周再定。',
            },
          ],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '归纳',
          items: [
            {id: 'r1', text: '收听'},
            {
              id: 'r2',
              text: '制作与档期：棚外人声与上午预约满是一类制作条件问题。',
            },
            {id: 'r3', text: '意见'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f1',
              supports: 'r1',
              text: '三年来晨间短讯固定在六点半，不少住校生习惯边洗漱边听。',
            },
            {
              id: 'f2',
              supports: 'r1',
              text: '本学期学校把早自习铃改到七点十分；六点半时宿舍走廊可能还比较安静，但还不确定新作息下六点半收听率会不会掉。',
            },
            {
              id: 'f3',
              supports: 'r2',
              text: '播音员反映七点半前录音棚外人声夹杂可能更少，但录音棚上午档预约表常常约满。',
            },
            {
              id: 'f4',
              supports: 'r2',
              text: '设备组说调钟软件可能能一键改时，但与课表播报模块的联动好像还没试过。',
            },
            {
              id: 'f5',
              supports: 'r3',
              text: '有老师觉得六点半利于简短校务提醒，也有同学表示希望多睡二十分钟再听。',
            },
            {
              id: 'f6',
              supports: 'r3',
              text: '上周试播七点半片段时，听众反馈样本好像只有十几条，还不代表全体。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson10Diagram(root);
  assert.ok(errors.some((e) => e.includes('同一类档期') || e.includes('核对')), errors.join('; '));
});

test('validateLessonFile accepts lesson 10 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-26-lesson-10.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson11Content rejects undefined problem and missing Define a Problem quote', () => {
  const badSnippet = `
原创虚构 好像 可能 还不确定
归纳 演绎 伪装 并列理由
教学设计
第4课 第8课 第12课
本课已讲完回头检查
同一批事实
社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。
今年春天新来了几十户租客，登记字迹与缩写习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。
街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。
厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。
有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。
有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。
<CaseCompare verbose="下月起全线换扫码柜，必须换。" conclusion="下月起必须全线换扫码自助柜" />
title: '理由一：租客多了'
compareNotes 结构版使用完全相同的事实与不确定性措辞
<MicroExercise correctId="A" explanation="很好" options={[
  { id: 'A', text: '必须换柜。理由一 理由二 因此全线换。' },
  { id: 'B', text: '界定本文要回答的问题。' },
]} />
PyramidDiagram 组件
p. 88
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson11Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('How to Define') || e.includes('Pearson')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('本文要回答') || e.includes('界定')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('页码') || e.includes('88')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson11Diagram rejects missing document question and bad supports', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-11-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-11-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '下月起必须全线换扫码柜'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '换柜'},
            {id: 'r2', text: '换柜2'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {id: 'f1', supports: 'r1', text: '社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。'},
            {id: 'f2', supports: 'r9', text: '厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson11Diagram(root);
  assert.ok(errors.some((e) => e.includes('本文要回答') || e.includes('界定')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r9')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('正好')), errors.join('; '));
});

test('validateLesson11Content rejects mixing arose and resolve without compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定
归纳 演绎 伪装
How to Define a Problem how a problem arose how to resolve
organise your thinking before you start writing
Define complex problems and set the objective
教学设计 第4课 第8课 第12课
同一批事实 绿植
社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。
今年春天新来了几十户租客，登记字迹与 abbreviation 习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。
街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。
厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。
有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。
有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。
<CaseCompare verbose="必须换柜下月起全线换" conclusion="下月起必须全线换" />
title: '成因'
title: '换柜'
title: '人力'
compareNotes 两版用词一样
<MicroExercise correctId="B" explanation="A 过强 B 界定问题" options={[
  { id: 'B', text: '本文要回答：要不要立刻换小程序？不宜全面停用现场。' },
  { id: 'A', text: '必须上小程序因此全面停用现场取号理由一' },
]} />
`;
  const errors = validateLesson11Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('本文要回答') || e.includes('界定')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('同一批事实') || e.includes('搅')), errors.join('; '));
});

test('validateLesson11Content rejects invented 双人复盘 and training-week conflict in conclusion', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定
归纳 演绎 伪装 并列理由
How to Define a Problem how a problem arose how to resolve
organise your thinking before you start writing
Define complex problems
教学设计 第4课 第8课 第12课
社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。
今年春天新来了几十户租客，登记字迹与缩写习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。
街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。
厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。
有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。
有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。
<CaseCompare verbose="社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。必须换柜。" conclusion="本文要回答要不要换柜？应先两周内（原创教学建议期限，自双人复盘实际启动起计）复盘登记薄弱点并排盘点，再换柜。" />
title: '成因与问题类型：租客习惯、未还与贴错编号并存。'
title: '换柜条件：联动未试。'
title: '人力与感受样本：培训几周。'
compareNotes 同一批事实 结构版 搅成流水账
<MicroExercise correctId="B" explanation="B 界定问题 A 过强" options={[
  { id: 'B', text: '本文要回答要不要换柜？不宜立刻换。' },
  { id: 'A', text: '必须换柜理由一因此全线换' },
]} />
`;
  const errors = validateLesson11Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('双人复盘')), errors.join('; '));
  assert.ok(
    errors.some(
      (e) => e.includes('限量盘点') || e.includes('志愿者') || e.includes('新人培训'),
    ),
    errors.join('; '),
  );
});

test('validateLesson11Content rejects 并存 without 可能 in cause reason title', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定
归纳 演绎 伪装
How to Define a Problem how a problem arose how to resolve
organise your thinking before you start writing
Define complex problems
教学设计 第4课 第8课 第12课
社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。
今年春天新来了几十户租客，登记字迹与缩写习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。
街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。
厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。
有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。
有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。
<CaseCompare verbose="社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。必须换。" conclusion="本文要回答：现在要不要立刻全线换柜？不宜现在就宣布全线换柜；先在现有志愿者能做的范围内安排限量盘点并复盘登记薄弱点（不取决于新人培训已结束）；两周为限量盘点实际开始后的原创教学建议观察窗口。" />
title: '成因与问题类型：租客习惯、未还与贴错编号并存，先界定本文答现在要不要换柜。'
title: '换柜条件：报价已到。'
title: '人力与感受样本：盘点培训。'
compareNotes 同一批事实 分层 支撑层 混成一段才易答非所问
<MicroExercise correctId="B" explanation="B 界定问题 A 过强" options={[
  { id: 'B', text: '本文要回答界定问题' },
  { id: 'A', text: '必须换理由一' },
]} />
`;
  const errors = validateLesson11Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('并存') || e.includes('可能')), errors.join('; '));
});

test('validateLesson11Diagram rejects r1 mixing-always 答非所问 and 双人复盘 on top', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-11-bad-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-11-diagram.json'),
    JSON.stringify({
      caption: '界定本文要回答的问题；虚构教学案例',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [
            {
              id: 's1',
              text: '本文要回答要不要换柜；应先两周内自双人复盘起计复盘并排盘点。',
            },
          ],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '界定问题后的并列理由',
          items: [
            {
              id: 'r1',
              text: '成因：租客习惯、未还与贴错编号并存，混讲怎么乱了与换不换柜会答非所问。',
            },
            {id: 'r2', text: '换柜条件：联动未试。'},
            {id: 'r3', text: '人力：培训还要几周。'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f1',
              supports: 'r1',
              text: '社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。',
            },
            {
              id: 'f2',
              supports: 'r1',
              text: '今年春天新来了几十户租客，登记字迹与缩写习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。',
            },
            {
              id: 'f3',
              supports: 'r1',
              text: '街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。',
            },
            {
              id: 'f4',
              supports: 'r2',
              text: '厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。',
            },
            {
              id: 'f5',
              supports: 'r3',
              text: '有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。',
            },
            {
              id: 'f6',
              supports: 'r3',
              text: '有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson11Diagram(root);
  assert.ok(errors.some((e) => e.includes('双人复盘')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('并存') || e.includes('可能')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('分层') || e.includes('答非所问')), errors.join('; '));
});

test('validateLesson11Content rejects verbose fact drift from structure opening fact', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定
归纳 演绎 伪装
How to Define a Problem how a problem arose how to resolve
organise your thinking before you start writing
Define complex problems
教学设计 第4课 第8课 第12课
社区共享工具屋三年来靠纸质登记簿借还，街坊一般熟悉手写流程。
今年春天新来了几十户租客，登记字迹与缩写习惯更杂，人工对账可能更费事，但还不确定这与差错率是否直接相关。
街道上月抽检发现三把梯子编号与登记不符，可能有人未还就登记已还，也可能贴错编号，还不确定哪一种更常见。
厂商推的扫码柜报价单已收到，但与现有门禁系统的联动好像还没试过，还不确定能否本季安装。
有志愿者愿意周末加一轮盘点，但培训新人熟记一百多件工具编号好像还要几周。
有邻居希望保持面对面交接，也有人说扫码可能更快；社媒群里吐槽「找不到梯子」的帖子好像只有十来条，还不代表全体感受。
<CaseCompare verbose="三年来纸质登记簿还行。必须换柜下月起全线换" conclusion="本文要回答：现在要不要立刻全线换柜？不宜现在就宣布全线换柜；先在现有志愿者能做的范围内安排限量盘点并复盘登记薄弱点（不取决于新人培训已结束）；两周为限量盘点实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。" />
title: '成因与问题类型：租客习惯、未还与贴错编号可能并存或尚未分清。'
title: '换柜条件：联动未试。'
title: '人力与感受样本：培训几周。'
compareNotes 同一批事实 分层写 混成一段才易答非所问
<MicroExercise correctId="B" explanation="B 界定问题 A 过强" options={[
  { id: 'B', text: '本文要回答界定' },
  { id: 'A', text: '必须换' },
]} />
`;
  const errors = validateLesson11Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('字面事实') || e.includes('纸质登记')), errors.join('; '));
});

test('validateLessonFile accepts lesson 11 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-27-lesson-11.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson12Content rejects over-strong conclusion and missing summary-statement source', () => {
  const badSnippet = `
原创虚构 好像 可能 还不确定
归纳 演绎 伪装 并列理由
不超过事实强度 见解
relate vertically and horizontally
Check your ideas carefully
教学设计
第6课 第7课 第10课 第11课 第13课
本课重点是检查并列理由的个数对不对
过去一年周五多为现场自取，大约八成同事会来，但各周人数好像有起伏，还没有按周统计。
上个月做了一次「提前点单再送到工位」试做：有人说少排队更方便，也有人说等餐比现场取更久，还不确定哪一种感受更常见。
那次试做收回了三十多份反馈，部门一共大约一百二十人，样本还不代表全体。
现有供应商说工作日下午产能好像只能再多做四十份左右，还不确定周五高峰能不能全覆盖。
工位配送要占用两名行政同事大约一个半小时；这两人周五下午本来还要对接访客，是否能调班还没核对。
有同事希望保留现场聊天，也有人说点单可以少浪费；上周茶歇剩余份数好像在八到十五份之间波动，还没有连续四周的记录。
<CaseCompare verbose="过去一年周五多为现场自取，大约八成同事会来，但各周人数好像有起伏，还没有按周统计。下周五起全面改成点单配送，大家都说方便。" conclusion="下周五起必须全面改成提前点单并工位配送，供应商和人手完全跟得上，不会再浪费。" />
title: '理由一：大家都方便'
title: '理由二：不会浪费'
title: '理由三：产能充足'
compareNotes 两版事实一样
<MicroExercise correctId="A" explanation="很好" options={[
  { id: 'A', text: '下周五全面改必须点单配送理由一理由二理由三' },
  { id: 'B', text: '回头检查后不宜现在就宣布全面改先核对产能与人手' },
]} />
PyramidDiagram 组件
p. 42
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson12Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('Questioning') || e.includes('summary')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('不宜') || e.includes('升格') || e.includes('全面')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('个数') || e.includes('第7课') || e.includes('横向')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson12Diagram rejects bad supports and upgraded reason titles', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-12-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-12-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '下周五起必须全面改成点单配送'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '同事都已确认点单更方便'},
            {id: 'r2', text: '浪费问题已解决'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f1',
              supports: 'r1',
              text: '过去一年周五多为现场自取，大约八成同事会来，但各周人数好像有起伏，还没有按周统计。',
            },
            {id: 'f2', supports: 'r9', text: '现有供应商说工作日下午产能好像只能再多做四十份左右，还不确定周五高峰能不能全覆盖。'},
          ],
        },
      ],
    }),
  );
  const errors = validateLesson12Diagram(root);
  assert.ok(errors.some((e) => e.includes('回头检查') || e.includes('纵向')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r9')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('正好')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('不宜') || e.includes('全面')), errors.join('; '));
});

test('validateLesson12Content rejects fact drift and reason title upgrade', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定
relate vertically and horizontally
Check your ideas carefully
Review your ideas and understand
Questioning the summary statement
教学设计 第6课 第7课 第10课 第11课 第13课
检查一组理由的排列顺序
定义问题 本文要回答
过去一年周五多为现场自取，八成同事肯定都来。
上个月做了一次「提前点单再送到工位」试做：有人说少排队更方便，也有人说等餐比现场取更久，还不确定哪一种感受更常见。
那次试做收回了三十多份反馈，部门一共大约一百二十人，样本还不代表全体。
现有供应商说工作日下午产能好像只能再多做四十份左右，还不确定周五高峰能不能全覆盖。
工位配送要占用两名行政同事大约一个半小时；这两人周五下午本来还要对接访客，是否能调班还没核对。
有同事希望保留现场聊天，也有人说点单可以少浪费；上周茶歇剩余份数好像在八到十五份之间波动，还没有连续四周的记录。
<CaseCompare verbose="过去一年周五多为现场自取，八成同事肯定都来。必须全面改。" conclusion="不宜现在就宣布从下周五起全面改；先核对产能与人手；「两周」为原创教学建议观察窗口。" />
title: '试做反馈与样本：大家都说方便已确认。'
title: '浪费与剩余：不会再浪费。'
title: '产能与人手：供应商和人手完全跟得上。'
compareNotes 纵向 撑住 同一批事实
<MicroExercise correctId="B" explanation="B 撑住 A 升格 C 旁支" options={[
  { id: 'B', text: '回头检查后不宜现在就宣布全面改；先核对产能与人手。' },
  { id: 'A', text: '必须下月起全面改点单理由一理由二理由三' },
  { id: 'C', text: '会议室绿植要记得浇水' },
]} />
`;
  const errors = validateLesson12Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('字面') || e.includes('八成')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('还不确定') || e.includes('升格') || e.includes('已确认')), errors.join('; '));
});

test('validateLesson12Content rejects missing vertical compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定
relate vertically and horizontally
Check your ideas carefully
Review your ideas and understand
Questioning the summary statement
教学设计 第6课 第7课 第10课 第11课 第13课
检查一组理由的排列顺序
动笔前界定 本文要回答
过去一年周五多为现场自取，大约八成同事会来，但各周人数好像有起伏，还没有按周统计。
上个月做了一次「提前点单再送到工位」试做：有人说少排队更方便，也有人说等餐比现场取更久，还不确定哪一种感受更常见。
那次试做收回了三十多份反馈，部门一共大约一百二十人，样本还不代表全体。
现有供应商说工作日下午产能好像只能再多做四十份左右，还不确定周五高峰能不能全覆盖。
工位配送要占用两名行政同事大约一个半小时；这两人周五下午本来还要对接访客，是否能调班还没核对。
有同事希望保留现场聊天，也有人说点单可以少浪费；上周茶歇剩余份数好像在八到十五份之间波动，还没有连续四周的记录。
<CaseCompare verbose="过去一年周五多为现场自取，大约八成同事会来，但各周人数好像有起伏，还没有按周统计。下周五全面改大家都说方便。" conclusion="不宜现在就宣布从下周五起全面改成点单配送；先核对产能覆盖与配送人手能否与访客对接调班；再考虑一次限定范围的点单试做（「两周」为原创教学建议观察窗口，不是已确认可立即开工的承诺）。" />
title: '试做反馈与样本：感受不一、样本小，撑不住「大家都方便」。'
title: '浪费与剩余：剩余记录不完整，撑不住「不会再浪费」。'
title: '产能与配送人手：产能与人手都未核对，撑不住全线立即改。'
compareNotes 两版用词接近
垃圾桶
<MicroExercise correctId="B" explanation="B 纵向撑住 A 升格" options={[
  { id: 'B', text: '不宜现在就宣布全面改；先核对再定' },
  { id: 'A', text: '必须全面改理由一理由二理由三' },
]} />
`;
  const errors = validateLesson12Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('纵向') || e.includes('撑住') || e.includes('外形')), errors.join('; '));
});

test('validateLessonFile accepts lesson 12 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-28-lesson-12.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson13Content rejects missing order source and wrong micro answer', () => {
  const badSnippet = `
原创虚构 好像 可能 还不确定
撑住 回头检查
归纳 演绎
relate vertically and horizontally
When ideas are not arranged in a clear and logical order
Organise your reasoning into a clear and logical structure
Check your ideas carefully
教学设计 核对先后
第6课 第7课 第10课 第12课 第14课 阶段复习
书中写明只有四种标准顺序
排列顺序 顺序原则
过去两年东区环形慢跑道整条洒水多在周二四六点前完成，慢跑者投诉路面打滑好像每月一两次，还不确定是否与洒水直接相关。
分段洒水试点两周：有人说入口不再同时湿路，也有人抱怨要等第二段才能跑完整圈，还不确定哪种声音更多。
试点只覆盖十个清晨，全园区常跑时段登记约六十人，样本好像还不够代表全体。
洒水车司机班表好像只能多绕一圈，还不确定周三是否能加一班。
东区三个入口旁消防栓检修还没对接物业，白天是否禁水还没核对。
有人希望保留整段保湿，也有人说分段可能减少投诉；上周投诉条数好像在一到四条之间波动，还没有连续八周的记录。
<CaseCompare verbose="理由一试点 理由二历史" conclusion="不宜现在就宣布东区全线改成分段错开洒水；应先核对消防栓检修禁水时段与司机班表能否多绕一圈。" />
title: '合规与禁水'
title: '试点与投诉'
title: '运维班表'
compareNotes 同一批事实 乱序 顺序原则
垃圾袋
<MicroExercise correctId="A" explanation="纵向撑住很好" options={[
  { id: 'A', text: '必须全面改' },
  { id: 'B', text: '先核对围挡再试点' },
]} />
PyramidDiagram 组件
p. 88
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson13Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('Questioning the order') || e.includes('grouping')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('官方') || e.includes('固定几种')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson13Diagram rejects bad supports and empty order caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-13-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-13-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '立即全线改洒水必须执行'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '理由一：试点'},
            {id: 'r2', text: '理由二：班表'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f1',
              supports: 'r9',
              text: '东区三个入口旁消防栓检修还没对接物业，白天是否禁水还没核对。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson13Diagram(root);
  assert.ok(errors.some((e) => e.includes('排列') || e.includes('顺序')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r9')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('正好')), errors.join('; '));
});

test('validateLesson13Content rejects fact drift and missing order compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `
原创虚构 好像 可能 还不确定
撑住 回头检查
归纳 演绎
relate vertically and horizontally
When ideas are not arranged in a clear and logical order
Organise your reasoning into a clear and logical structure
Check your ideas carefully
Questioning the order of a grouping
教学设计 核对先后 时间先后
第7课 第10课 第12课 第14课 阶段复习
排列顺序 排队
过去两年东区环形慢跑道整条洒水多在周二四六点前完成，慢跑者肯定每月都打滑。
分段洒水试点两周：有人说入口不再同时湿路，也有人抱怨要等第二段才能跑完整圈，还不确定哪种声音更多。
试点只覆盖十个清晨，全园区常跑时段登记约六十人，样本好像还不够代表全体。
洒水车司机班表好像只能多绕一圈，还不确定周三是否能加一班。
东区三个入口旁消防栓检修还没对接物业，白天是否禁水还没核对。
有人希望保留整段保湿，也有人说分段可能减少投诉；上周投诉条数好像在一到四条之间波动，还没有连续八周的记录。
<CaseCompare verbose="理由一试点 理由二历史 东区三个入口旁消防栓检修还没对接物业，白天是否禁水还没核对。" conclusion="不宜现在就宣布东区全线改成分段错开洒水；应先核对消防栓检修禁水时段与司机班表能否多绕一圈；「三周」为原创教学建议观察窗口。" />
title: '合规与禁水：应最先核对。'
title: '试点与投诉：样本小感受不一。'
title: '运维班表：周三能不能加一班还不确定。'
compareNotes 两版差不多
垃圾袋
不代替第12课纵向
<MicroExercise correctId="B" explanation="B 按核对先后 A 编号乱跳" options={[
  { id: 'B', text: '不宜现在就改；先核对围挡与样本' },
  { id: 'A', text: '理由三投诉 理由一试开 理由二围挡' },
  { id: 'C', text: '岗亭冬青修剪' },
]} />
`;
  const errors = validateLesson13Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('字面') || e.includes('两年')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('顺序') || e.includes('原则') || e.includes('compareNotes')), errors.join('; '));
});

test('validateLessonFile accepts lesson 13 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-29-lesson-13.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson14Content rejects book order claim and wrong micro answer', () => {
  const badSnippet = `
原创虚构 好像 可能 还不确定
排列顺序 清楚原则 迷路
第7课 个数 分组 见解
There are three reasons is not an appropriate insight
第12课 撑住 纵向
第13课 排列顺序 核对先后
教学设计
原书目录规定应先做第7课分组检查再做第12课纵向检查最后做第13课顺序检查
Questioning the order of a grouping
Questioning the problem-solving process
Questioning the summary statement
relate vertically and horizontally
When ideas are not arranged in a clear and logical order
Organise your reasoning into a clear and logical structure
Check your ideas carefully
Review your ideas and understand
第15课 按检查步骤改一稿
先分组 第7 再纵向 第12 最后顺序 第13
过去一年周六上午多是九点到十二点连班；大约十点到十一点读者好像更多，但只有八个周末的手写点人数，还不确定能不能代表所有周六。
上个月试了对班两个周六：有人说交接更清楚，也有人说换班时读者要多等一会儿，还不确定哪种感受更常见。
试做只覆盖两个周六，约十四个值班位，月均周末班次大约四十个，样本好像还不够代表全体。
服务台旁消防通道有时会堆捐赠纸箱；周末消防巡查时段还没对接物业，还不确定换班会不会挡住通道。
有人只能值九十分钟，也有人更想连值三小时；上个月群里有两条消息说若拆班可能退出，条数好像太少，还不代表全体意愿。
签到平板也许能拆成两个时段，但班表模板还没试过，还不确定同一上午能不能拆开登记。
<CaseCompare verbose="下周六起必须全面改成两段对班 有三个理由" conclusion="下周六起必须全面改成两段对班" />
title: '人力与工具：准班意愿不一。'
title: '合规与通道：周末消防巡查还没对接物业，通道有时堆物，应最先核对，以免尚未核对就安排换班。'
title: '试点与点人数：两次试做样本好像还不够、感受不一，历史点人数还不确定能否代表全体，还看不清能否支撑全面改班。'
compareNotes 两版差不多
花茶
<MicroExercise correctId="A" explanation="A 编号改了就够" options={[
  { id: 'A', text: '必须全面改窗口' },
  { id: 'B', text: '先核对围挡' },
]} />
one_liner: 搭好金字塔后，把三项检查按顺序串起来。
LessonHero oneLiner="不同的句子"
localeDate="2026-11-29"
date: 2026-11-29
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson14Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('官方') || e.includes('原书')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('conclusion') || e.includes('逐字')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson14Diagram rejects bad supports and missing chain caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-14-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-14-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '下周六起必须全面改成两段对班'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '试点'},
            {id: 'r2', text: '合规'},
            {id: 'r3', text: '人力'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f4',
              supports: 'r2',
              text: '服务台旁消防通道有时会堆捐赠纸箱；周末消防巡查时段还没对接物业，还不确定换班会不会挡住通道。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson14Diagram(root);
  assert.ok(errors.some((e) => e.includes('三项检查') || e.includes('串')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r1')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('六条') || e.includes('fiction') || e.includes('虚构')), errors.join('; '));
});

test('validateLesson14Content rejects missing three-step compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '总判断：不宜现在就宣布下周六起全面改成两段对班；应先核对周末消防巡查与通道堆物，再看清试做样本与点人数记录，然后才核对准班意愿与签到方式；其后可再考虑一次限定范围、为期四周的对班试做。「四周」为限定试做实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';
  const snippet = `
原创虚构 好像 可能 还不确定
排列顺序 清楚原则 迷路
第7课 个数 分组 见解
There are three reasons is not an appropriate insight
第12课 撑住 纵向
第13课 排列顺序 核对先后
教学设计 本系列阶段复习的教学设计
Pearson 公开目录 Part 2 顺序是 Questioning the order of a grouping、Questioning the problem-solving process、Questioning the summary statement，与本系列先7再12再13不同
Questioning the order of a grouping
Questioning the problem-solving process
Questioning the summary statement
relate vertically and horizontally
When ideas are not arranged in a clear and logical order
Organise your reasoning into a clear and logical structure
Check your ideas carefully
Review your ideas and understand
第15课 按检查步骤改一稿
先做第7课的分组检查 再做第12课的纵向检查 最后做第13课的横向顺序检查
过去一年周六上午多是九点到十二点连班；大约十点到十一点读者好像更多，但只有八个周末的手写点人数，还不确定能不能代表所有周六。
上个月试了对班两个周六：有人说交接更清楚，也有人说换班时读者要多等一会儿，还不确定哪种感受更常见。
试做只覆盖两个周六，约十四个值班位，月均周末班次大约四十个，样本好像还不够代表全体。
服务台旁消防通道有时会堆捐赠纸箱；周末消防巡查时段还没对接物业，还不确定换班会不会挡住通道。
有人只能值九十分钟，也有人更想连值三小时；上个月群里有两条消息说若拆班可能退出，条数好像太少，还不代表全体意愿。
签到平板也许能拆成两个时段，但班表模板还没试过，还不确定同一上午能不能拆开登记。
<CaseCompare verbose="下周六起必须全面改成两段对班 见解有三个理由 理由二意愿 理由一点人数 花茶" conclusion="${conclusion}" />
title: '合规与通道：周末消防巡查还没对接物业，通道有时堆物，应最先核对，以免尚未核对就安排换班。'
title: '试点与点人数：两次试做样本好像还不够、感受不一，历史点人数还不确定能否代表全体，还看不清能否支撑全面改班。'
title: '人力与工具：准班意愿不一、退出消息好像太少，签到拆班还没试过，应排在看清试点之后。'
compareNotes 两版用词差不多
花茶
<MicroExercise correctId="B" explanation="B 先分组再纵向再顺序 A 只改编号 C 旁支" options={[
  { id: 'B', text: '不宜现在就改；先核对安全时段，再对照试做记录，最后看人力；好像还不够' },
  { id: 'A', text: '理由三投诉 理由一试做' },
  { id: 'C', text: '记得修剪冬青' },
]} />
one_liner: 搭好金字塔后，把三项检查按顺序串起来：先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚。
LessonHero oneLiner="搭好金字塔后，把三项检查按顺序串起来：先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚。"
localeDate="2026-11-30"
date: 2026-11-30
`;
  const errors = validateLesson14Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('三项检查')), errors.join('; '));
});

test('validateLessonFile accepts lesson 14 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-11-30-lesson-14.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson15Content rejects book order claim and reused lesson scene', () => {
  const badSnippet = `
原创虚构 好像 可能 还不确定
搭好金字塔后，把三项检查按顺序串起来：先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚。
今天只练一件事 改出一稿
并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。
金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。
并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。
第7课 第12课 第13课
There are three reasons is not an appropriate insight
教学设计
原书目录规定应先做第7课分组检查再做第12课纵向检查最后做第13课顺序检查
Pearson 公开目录 Part 2 Questioning the order of a grouping Questioning the problem-solving process Questioning the summary statement
relate vertically and horizontally
When ideas are not arranged in a clear and logical order
不得偷偷加码 同一批事实 不确定性
第16课 间隔复习：情景、问题与行动建议
先分组 再纵向 再顺序 核对先后 改稿 改哪里
过去一年晚间多是先练满两小时；大约七点到八点练习者好像更多，但只有六个晚间的手写签到，还不确定能不能代表所有晚间。
上个月试了节次预约两个晚间：有人说交接更清楚，也有人说换节时门口要多等一会儿，还不确定哪种感受更常见。
试做只覆盖两个晚间，约十二个练习位，月均晚间班次大约三十五个，样本好像还不够代表全体。
练习室旁疏散通道有时会堆闲置琴箱；晚间物业巡查时段还没对接，还不确定改预约会不会挡住通道。
有人只能练四十五分钟，也有人更想连练两小时；上个月群里有两条消息说若拆节次可能退出，条数好像太少，还不代表全体意愿。
预约平板也许能拆成多个节次，但班表模板还没试过，还不确定同一晚间能不能拆开登记。
<CaseCompare verbose="下月起必须全面改成按节次预约 有三个理由" conclusion="下月起必须全面改成按节次预约" />
title: '人力与工具：练琴意愿不一。'
title: '合规与通道：晚间物业巡查还没对接，通道有时堆琴箱，应最先核对，以免尚未核对就改预约。'
title: '试点与签到：两次试做样本好像还不够、感受不一，历史签到还不确定能否代表全体，还看不清能否支撑全面改预约。'
compareNotes 两版差不多
除湿盒
<MicroExercise correctId="A" prompt="社区图书馆周末服务台两段对班" explanation="A 够了" options={[
  { id: 'A', text: '必须全面改' },
  { id: 'B', text: '先核对' },
]} />
one_liner: 拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="不同的句子"
localeDate="2026-11-30"
date: 2026-11-30
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson15Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('官方') || e.includes('原书')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('conclusion') || e.includes('逐字')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('重复') || e.includes('前几课')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson15Diagram rejects bad supports and missing revise caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-15-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-15-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '下月起必须全面改成按节次预约'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '试点'},
            {id: 'r2', text: '合规'},
            {id: 'r3', text: '人力'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f4',
              supports: 'r2',
              text: '练习室旁疏散通道有时会堆闲置琴箱；晚间物业巡查时段还没对接，还不确定改预约会不会挡住通道。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson15Diagram(root);
  assert.ok(errors.some((e) => e.includes('三项检查') || e.includes('改稿')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r1')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('六条') || e.includes('虚构')), errors.join('; '));
});

test('validateLesson15Content rejects missing three-step compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '总判断：不宜现在就宣布下月起全面改成按节次预约；应先核对晚间物业巡查与疏散通道堆物，再看清试做样本与签到记录，然后才核对练琴意愿与预约平板能不能拆开登记；其后可再考虑一次限定范围、为期三周的节次预约试做。「三周」为限定试做实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';
  const snippet = `
原创虚构 好像 可能 还不确定
搭好金字塔后，把三项检查按顺序串起来：先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚。
今天只练一件事 把检查步骤应用到草稿上改出一稿
并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。
金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。
并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。
第7课 第12课 第13课
There are three reasons is not an appropriate insight
教学设计 本系列教学设计的检查顺序
Pearson 公开目录 Part 2 顺序是 Questioning the order of a grouping、Questioning the problem-solving process、Questioning the summary statement，与本系列先7再12再13不同
Questioning the order of a grouping
Questioning the problem-solving process
Questioning the summary statement
relate vertically and horizontally
When ideas are not arranged in a clear and logical order
不得偷偷加码 同一批事实 不确定性
第16课 间隔复习：情景、问题与行动建议
先做第7课的分组检查 再做第12课的纵向检查 最后做第13课的横向顺序检查 改稿 改哪里
过去一年晚间多是先练满两小时；大约七点到八点练习者好像更多，但只有六个晚间的手写签到，还不确定能不能代表所有晚间。
上个月试了节次预约两个晚间：有人说交接更清楚，也有人说换节时门口要多等一会儿，还不确定哪种感受更常见。
试做只覆盖两个晚间，约十二个练习位，月均晚间班次大约三十五个，样本好像还不够代表全体。
练习室旁疏散通道有时会堆闲置琴箱；晚间物业巡查时段还没对接，还不确定改预约会不会挡住通道。
有人只能练四十五分钟，也有人更想连练两小时；上个月群里有两条消息说若拆节次可能退出，条数好像太少，还不代表全体意愿。
预约平板也许能拆成多个节次，但班表模板还没试过，还不确定同一晚间能不能拆开登记。
<CaseCompare verbose="下月起必须全面改成按节次预约 见解有三个理由 理由二意愿 理由一签到 除湿盒" conclusion="${conclusion}" />
title: '合规与通道：晚间物业巡查还没对接，通道有时堆琴箱，应最先核对，以免尚未核对就改预约。'
title: '试点与签到：两个晚间的试做样本好像还不够、感受不一，历史签到还不确定能不能代表所有晚间，还看不清能否支撑全面改预约。'
title: '人力与 tool：练琴意愿不一、退出消息好像太少，预约拆节次还没试过，应排在看清试点之后。'
compareNotes 两版用词差不多
除湿盒
<MicroExercise correctId="B" explanation="B 先分组再纵向再顺序 A 只改编号 C 旁支" options={[
  { id: 'B', text: '不宜现在就改；先核对安全时段，再对照试做记录，最后看人力；好像还不够' },
  { id: 'A', text: '理由三纠纷 理由一试开' },
  { id: 'C', text: '记得把胶带剪整齐' },
]} />
one_liner: 拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
localeDate="2026-12-01"
date: 2026-12-01
`;
  const errors = validateLesson15Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('第 7')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('人力与工具') || e.includes('图解一致')), errors.join('; '));
});

test('validateLesson15Content rejects fabricated twice trial and full-line mail window wording', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '总判断：不宜现在就宣布下月起全面改成按节次预约；应先核对晚间物业巡查与疏散通道堆物，再看清试做样本与签到记录，然后才核对练琴意愿与预约平板能不能拆开登记；其后可再考虑一次限定范围、为期三周的节次预约试做。「三周」为限定试做实际开始后的原创教学建议观察窗口，不是已确认可立即开工的承诺。';
  const snippet = `
原创虚构 好像 可能 还不确定
搭好金字塔后，把三项检查按顺序串起来：先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚。
今天只练一件事 改出一稿
并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。
金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。
并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。
第7课 第12课 第13课
There are three reasons is not an appropriate insight
教学设计 本系列教学设计的检查顺序
Pearson 公开目录 Part 2 Questioning the order of a grouping Questioning the problem-solving process Questioning the summary statement
relate vertically and horizontally
When ideas are not arranged in a clear and logical order
不得偷偷加码 同一批事实 不确定性
第16课 间隔复习：情景、问题与行动建议
先分组 再纵向 再顺序 核对先后 改稿 改哪里
过去一年晚间多是先练满两小时；大约七点到八点练习者好像更多，但只有六个晚间的手写签到，还不确定能不能代表所有晚间。
上个月试了节次预约两个晚间：有人说交接更清楚，也有人说换节时门口要多等一会儿，还不确定哪种感受更常见。
试做只覆盖两个晚间，约十二个练习位，月均晚间班次大约三十五个，样本好像还不够代表全体。
练习室旁疏散通道有时会堆闲置琴箱；晚间物业巡查时段还没对接，还不确定改预约会不会挡住通道。
有人只能练四十五分钟，也有人更想连练两小时；上个月群里有两条消息说若拆节次可能退出，条数好像太少，还不代表全体意愿。
预约平板也许能拆成多个节次，但班表模板还没试过，还不确定同一晚间能不能拆开登记。
<CaseCompare verbose="下月起必须全面改成按节次预约 有三个理由" conclusion="${conclusion}" />
title: '合规与通道：晚间物业巡查还没对接，通道有时堆琴箱，应最先核对，以免尚未核对就改预约。'
title: '试点与签到：两次试做样本好像还不够、感受不一，历史签到还不确定能否代表全体，还看不清能否支撑全面改预约。'
title: '人力与工具：练琴意愿不一、退出消息好像太少，预约拆节次还没试过，应排在看清试点之后。'
compareNotes 第7课 第12课 第13课 同一批事实 不确定 除湿盒
<MicroExercise correctId="B" prompt="社区邮政便民服务站包裹自取窗" explanation="B 自取窗全线改" options={[
  { id: 'B', text: '不宜现在就宣布自取窗全线改成分时段预约取件；应先核对后巷装卸车位年检与消防通道是否冲突' },
  { id: 'A', text: '下月起必须全面改 有三个理由' },
  { id: 'C', text: '胶带剪整齐' },
]} />
one_liner: 拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
localeDate="2026-12-01"
date: 2026-12-01
`;
  const errors = validateLesson15Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('两次试做')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('自取窗全线')), errors.join('; '));
});

test('validateLessonFile accepts lesson 15 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-01-lesson-15.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson16Content rejects missing fictional claim and wrong roadmap', () => {
  const badSnippet = `
今天只练一件事 间隔复习
拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
第11课 第8课 第9课
identifying the question in your reader's mind
identify the reader's question
how a problem arose how to resolve it
provoke action lead to change
organise your thinking before you start writing
Define complex problems and set the objective
Questioning the problem-solving process
教学设计 先做第11课 第8课 SCQ 第9课 可执行
第17课 应用：用情景引出问题并写出可执行建议
SCQ Situation Complication Question 情景—变化—问题
sidebar_position: 18
date: 2026-12-03
localeDate="2026-12-03"
好像 可能 还不确定
过去一年工作日午后多是随到随取；大约两点到四点领取者好像更多，但只有十二个午后的手写人数，还不确定能不能代表所有工作日午后。
上个月试了分时段预约两个午后：有人说排队更短，也有人说换时段要多等一会儿，还不确定哪种感受更常见。
试领只覆盖两个午后，约九个领取位，月均午后班次大约二十八个，样本好像还不够代表全体。
布料角旁装卸车位年检时段还没对接物业，还不确定改预约会不会占疏散通道。
有人只能领半小时用量，也有人更想一次领够一周；上个月群里有两条消息说若拆时段可能不再来，条数好像太少，还不代表全体意愿。
登记小程序报价单已收到，但与社区通知栏小程序的联动好像还没试过，还不确定同一午后能不能拆开登记。
<CaseCompare verbose="随便写" conclusion="必须全面改" />
title: '问题界定：先把「现在要不要全面改预约」说清楚，不把「上新登记系统」误当成读者要问的问题。'
compareNotes 差不多
<MicroExercise correctId="A" prompt="四季布料角" options={[{id:'A',text:'x'}]} />
one_liner: 动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。
LessonHero oneLiner="动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。"
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson16Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('原创虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('sidebar_position') || e.includes('17')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('conclusion') || e.includes('逐字')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson16Diagram rejects bad supports and missing interval caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-16-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-16-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '必须全面改预约'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '问题界定'},
            {id: 'r2', text: 'SCQ'},
            {id: 'r3', text: '行动'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f4',
              supports: 'r2',
              text: '布料角旁装卸车位年检时段还没对接物业，还不确定改预约会不会占疏散通道。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson16Diagram(root);
  assert.ok(errors.some((e) => e.includes('11') || e.includes('8') || e.includes('教学设计')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r1')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('八条') || e.includes('虚构')), errors.join('; '));
});

test('validateLesson16Content rejects missing three-step compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '本文要回答：在装卸车位年检还没对接物业、试领感受与手写记录还没对照汇总清楚、登记小程序联动好像还没试过前，现在要不要立刻把边角布料领取全面改成分时段在线预约？总判断：不宜现在就宣布全面改成分时段在线预约；建议当班志愿者在两周内（提议期限，非已承诺上线日）书面核对装卸车位年检与疏散通道是否冲突，并排汇总手写记录与试领感受；待核对清单到位后，再启动一次为期两周的限定范围预约试领，并保留工作日午后随到随取兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试领实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购新登记系统。';
  const snippet = `
原创虚构 好像 可能 还不确定
今天只练一件事 间隔复习
拿到一稿后，按已学的三项检查去改写——先看并列理由是否站得住，再看结论有没有被理由撑住，最后看排列顺序是否清楚；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
第11课 第8课 第9课
identifying the question in your reader's mind
identify the reader's question
how a problem arose how to resolve it
provoke action lead to change
organise your thinking before you start writing
Define complex problems and set the objective
Questioning the problem-solving process
教学设计 先做第11课 第8课 SCQ 第9课 可执行
第17课 应用：用情景引出问题并写出可执行建议
SCQ 情景—变化—问题
sidebar_position: 17
date: 2026-12-02
localeDate="2026-12-02"
过去一年工作日午后多是随到随取；大约两点到四点领取者好像更多，但只有十二个午后的手写人数，还不确定能不能代表所有工作日午后。
上个月试了分时段预约两个午后：有人说排队更短，也有人说换时段要多等一会儿，还不确定哪种感受更常见。
试领只覆盖两个午后，约九个领取位，月均午后班次大约二十八个，样本好像还不够代表全体。
布料角旁装卸车位年检时段还没对接物业，还不确定改预约会不会占疏散通道。
有人只能领半小时用量，也有人更想一次领够一周；上个月群里有两条消息说若拆时段可能不再来，条数好像太少，还不代表全体意愿。
登记小程序报价单已收到，但与社区通知栏小程序的联动好像还没试过，还不确定同一午后能不能拆开登记。
<CaseCompare verbose="下月起必须全面改 建议考虑一下" conclusion="${conclusion}" />
title: '问题界定：先把「现在要不要全面改预约」说清楚，不把「上新登记系统」误当成读者要问的问题。'
title: 'SCQ引读：用读者已接受的随到随取惯例，以及手写人数与试领感受仍不确定的变化，把读者带到这个问题前。'
title: '可执行建议：把总判断写成当班志愿者能核对、能拍板的行动，保留不确定措辞，不宣称必须立刻全面改预约。'
compareNotes 两版差不多
樟木丸
<MicroExercise correctId="B" prompt="单车打气角" explanation="B 界定 SCQ 行动" options={[
  { id: 'B', text: '本文要回答 不宜现在就宣布 好像 还不确定' },
  { id: 'A', text: '必须全面 考虑一下' },
  { id: 'C', text: '旁支' },
]} />
one_liner: 动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。
LessonHero oneLiner="动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。"
`;
  const errors = validateLesson16Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('SCQ')), errors.join('; '));
});

test('validateLessonFile accepts lesson 16 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-02-lesson-16.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson17Content rejects missing fictional claim and wrong roadmap', () => {
  const badSnippet = `
今天只练一件事 改出一稿
动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
第11课 第8课 第9课
identifying the question in your reader's mind
identify the reader's question
how a problem arose how to resolve it
provoke action lead to change
organise your thinking before you start writing
Define complex problems and set the objective
教学设计 先做第11课 第8课 SCQ 第9课 可执行
第18课 阶段复习：从问题引入到检查成稿
第一步（第11课） 第二步（第8课） 第三步（第9课）
改稿 改哪里
sidebar_position: 17
date: 2026-12-02
localeDate="2026-12-02"
好像 可能 还不确定
社区旧书漂流角多年来靠桌面留言本登记，街坊一般也熟悉午后随到随换。
<CaseCompare verbose="随便写" conclusion="必须全面改" />
compareNotes 差不多
<MicroExercise correctId="A" prompt="旧书漂流" options={[{id:'A',text:'x'}]} />
one_liner: 拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson17Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('原创虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('sidebar_position') || e.includes('18')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('conclusion') || e.includes('逐字')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('scq') || e.includes('SCQ')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson17Diagram rejects bad supports and missing revise caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-17-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-17-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '必须全面改预约'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '问题界定'},
            {id: 'r2', text: 'SCQ'},
            {id: 'r3', text: '行动'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f4',
              supports: 'r2',
              text: '漂流角旁消防通道年检时段还没对接物业，还不确定改预约会不会占疏散通道。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson17Diagram(root);
  assert.ok(errors.some((e) => e.includes('11') || e.includes('改稿') || e.includes('教学设计')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r1')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('八条') || e.includes('虚构')), errors.join('; '));
});

test('validateLesson17Content rejects missing three-step compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '本文要回答：在消防通道年检时段还没对接物业、试换感受与手写记录还没对照汇总清楚、登记小程序联动好像还没试过前，现在要不要立刻把旧书漂流换领全面改成分时段在线预约？总判断：不宜现在就宣布全面改成分时段在线预约；建议当班志愿者在两周内（提议期限，非已承诺上线日）书面核对消防通道年检与疏散是否冲突，并排汇总手写记录与试换感受；待核对清单到位后，再启动一次为期两周的限定范围预约试换，并保留工作日午后随到随换兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试换实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购新登记系统。';
  const snippet = `
原创虚构 好像 可能 还不确定
今天只练一件事 改出一稿
动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
第11课 第8课 第9课
identifying the question in your reader's mind
identify the reader's question
how a problem arose how to resolve it
provoke action lead to change
organise your thinking before you start writing
Define complex problems and set the objective
教学设计 先做第11课 第8课 SCQ 第9课 可执行
第18课 阶段复习：从问题引入到检查成稿
第一步（第11课） 第二步（第8课） 第三步（第9课）
改稿 改哪里
sidebar_position: 18
date: 2026-12-03
localeDate="2026-12-03"
社区旧书漂流角多年来靠桌面留言本登记，街坊一般也熟悉午后随到随换。
近月换书记录对不上，有人说要立刻上新登记小程序，也有人只是抱怨留言本难翻，还不确定差错究竟怎样出现。
过去一年工作日午后多是随到随换；大约两点到四点换书者好像更多，但只有十二个午后的手写人数，还不确定能不能代表所有工作日午后。
上个月试了分时段预约两个午后：有人说找书更清楚，也有人说换时段要多等一会儿，还不确定哪种感受更常见。
试换只覆盖两个午后，约八次换书，月均午后班次大约二十六个，样本好像还不够代表全体。
漂流角旁消防通道年检时段还没对接物业，还不确定改预约会不会占疏散通道。
有人只想换一本薄册，也有人更想一次换两三本；上个月群里有两条消息说若拆时段可能不再来，条数好像太少，还不代表全体意愿。
登记小程序报价单已收到，但与社区活动通知小程序的联动好像还没试过，还不确定同一午后能不能拆开登记。
<CaseCompare verbose="下月起必须全面改 建议考虑一下" scq={{ situation: 'x', complication: 'y', question: 'z' }} conclusion="${conclusion}" />
title: '问题界定：先把「现在要不要全面改预约换书」说清楚，不把「上新登记系统」误当成读者要问的问题。'
title: 'SCQ引读：用读者已接受的随到随换惯例，以及手写人数与试换感受仍不确定的变化，把读者带到这个问题前。'
title: '可执行建议：把总判断写成当班志愿者能核对、能拍板的行动，保留不确定措辞，不宣称必须立刻全面改预约。'
compareNotes 两版差不多
干燥剂
<MicroExercise correctId="B" prompt="共享雨具架" explanation="B 界定 SCQ 行动" options={[
  { id: 'B', text: '本文要回答 不宜现在就宣布 好像 还不确定' },
  { id: 'A', text: '必须全面 考虑一下' },
  { id: 'C', text: '旁支' },
]} />
one_liner: 拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
`;
  const errors = validateLesson17Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('SCQ')), errors.join('; '));
});

test('validateLesson17Content rejects weekday inserted in first structured fact', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const verboseLead =
    '社区旧书漂流角多年来靠桌面留言本登记，街坊一般也熟悉午后随到随换——这些读者大概知道。';
  const snippet = `
原创虚构 好像 可能 还不确定
今天只练一件事 改出一稿
动笔前后按本系列教学设计串成一条顺序：先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；事实与原有不确定性保持原样。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
第11课 第8课 第9课
identifying the question in your reader's mind
identify the reader's question
how a problem arose how to resolve it
provoke action lead to change
organise your thinking before you start writing
Define complex problems and set the objective
教学设计 先做第11课 第8课 SCQ 第9课 可执行
第18课 阶段复习：从问题引入到检查成稿
第一步（第11课） 第二步（第8课） 第三步（第9课）
改稿 改哪里 同一批事实 不得偷偷加码
sidebar_position: 18
date: 2026-12-03
localeDate="2026-12-03"
<CaseCompare verbose="${verboseLead} 下月起必须全面改 建议考虑一下 干燥剂" scq={{ situation: '工作日午后', complication: 'x', question: 'z' }} conclusion="x" reasons={[
  { title: '问题界定：先把「现在要不要全面改预约换书」说清楚，不把「上新登记系统」误当成读者要问的问题。', facts: [
    '社区旧书漂流角多年来靠桌面留言本登记，街坊一般也熟悉工作日午后随到随换。',
  ]},
]} compareNotes={['第一步（第11课）','第二步（第8课）','第三步（第9课）','同一批事实','干燥剂']} />
title: '问题界定：先把「现在要不要全面改预约换书」说清楚，不把「上新登记系统」误当成读者要问的问题。'
title: 'SCQ引读：用读者已接受的随到随换惯例，以及手写人数与试换感受仍不确定的变化，把读者带到这个问题前。'
title: '可执行建议：把总判断写成当班志愿者能核对、能拍板的行动，保留不确定措辞，不宣称必须立刻全面改预约。'
<MicroExercise correctId="B" prompt="共享雨具架" explanation="B 界定 SCQ 行动" options={[
  { id: 'B', text: '本文要回答 不宜现在就宣布 好像 还不确定' },
  { id: 'A', text: '必须全面 考虑一下' },
]} />
one_liner: 拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
`;
  const errors = validateLesson17Content(snippet, root);
  assert.ok(
    errors.some((e) => e.includes('工作日') && e.includes('午后随到随换')),
    errors.join('; '),
  );
});

test('validateLessonFile accepts lesson 17 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-03-lesson-17.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson18Content rejects missing fictional claim and wrong roadmap', () => {
  const badSnippet = `
今天只练一件事 阶段复习
拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。
金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。
并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。
先走路径一 11 8 9 问题引入 再走路径二 7 12 13 检查成稿
教学设计 不是原书目录 不是作者官方 不重讲 不代替第14 分项练习
identifying the question in your reader's mind identify the reader's question
how a problem arose how to resolve it provoke action lead to change
relate vertically and horizontally There are three reasons not an appropriate insight
organise your thinking before you start writing Define complex problems and set the objective
When ideas are not arranged in a clear and logical order Check your ideas carefully
Questioning the order of a grouping
第19课 应用：从问题引入写到检查成稿
检修与温控 试点与登记 意愿与联动
sidebar_position: 19
date: 2026-12-04
localeDate="2026-12-04"
好像 可能 还不确定
<CaseCompare verbose="随便" conclusion="必须全面" />
compareNotes 差不多
<MicroExercise correctId="A" prompt="共享冷柜" />
one_liner: 动笔到交稿前，按本系列教学设计走完两条路径：先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿。事实与原有不确定性保持原样。
LessonHero oneLiner="动笔到交稿前，按本系列教学设计走完两条路径：先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿。事实与原有不确定性保持原样。"
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson18Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('原创虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('conclusion') || e.includes('逐字')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('scq') || e.includes('SCQ')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson18Diagram rejects bad supports and missing two-path caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-18-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-18-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {id: 'step', layer: 'top', items: [{id: 's1', text: '必须全面改'}]},
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [{id: 'r1', text: '问题引入'}],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [{id: 'f4', supports: 'r1', text: '冷柜夜间断电检修计划还没对接物业，温度异常自动记录也对不上，还不确定分时段开门会不会错过检修窗口。'}],
        },
      ],
    }),
  );
  const errors = validateLesson18Diagram(root);
  assert.ok(errors.some((e) => e.includes('11') || e.includes('检查成稿') || e.includes('教学设计')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('2 个') || e.includes('并列块')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('八条') || e.includes('虚构')), errors.join('; '));
});

test('validateLesson18Content rejects missing two-path compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '本文要回答：在近月取用记录对不上、差错究竟怎样出现还不确定、冷柜夜间断电检修还没对接物业、温度异常记录也对不上、试开感受与手写人数还没对照汇总清楚、楼栋门禁联动好像还没试过前，现在要不要立刻把邻里共享冷柜夜间取用全面改成分时段扫码开门？总判断：不宜现在就宣布全面改成分时段扫码开门；建议当班志愿者在两周内（提议期限，非已承诺上线日）书面核对夜间断电检修窗口与温度记录是否允许分时段开门，并排汇总手写人数与试开感受；待核对清单到位后，再启动一次为期两周的限定范围分时段试开，并保留晚间随到随取兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试开实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购扫码门禁。';
  const snippet = `
原创虚构 好像 可能 还不确定
今天只练一件事 阶段复习
拿到一稿后，按第16课串好的顺序去改写——先界定本文要回答的问题，再用情景—变化—问题把读者带到问题前，最后把顶端答案写成能推动行动的建议；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。
金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。
并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。
先走路径一 11 8 9 问题引入 再走路径二 7 12 13 检查成稿
教学设计 不是原书目录 不是作者官方 不重讲 不代替第14 分项练习 不是第19课那种应用改稿课
identifying the question in your reader's mind identify the reader's question
how a problem arose how to resolve it provoke action lead to change
relate vertically and horizontally There are three reasons not an appropriate insight
organise your thinking before you start writing Define complex problems and set the objective
When ideas are not arranged in a clear and logical order Check your ideas carefully
Questioning the order of a grouping
第19课 应用：从问题引入写到检查成稿
检修与温控 试点与登记 意愿与联动 不得偷偷加码 同一批事实
sidebar_position: 19
date: 2026-12-04
localeDate="2026-12-04"
社区邻里共享冷柜靠柜台手写登记，街坊一般也熟悉晚间随到随取。
近月取用记录对不上，有人说要立刻上新扫码门禁，也有人只是抱怨登记本难翻，还不确定差错究竟怎样出现。
过去一年晚间多是随到随取；大约八点到九点取用者好像更多，但只有十个晚间的手写人数，还不确定能不能代表所有晚间。
上个月试了分时段开门两个晚间：有人说找货更清楚，也有人说要多等一次开门，还不确定哪种感受更常见。
试开只覆盖两个晚间，约六次取用，月均晚间班次大约二十二个，样本好像还不够代表全体。
冷柜夜间断电检修计划还没对接物业，温度异常自动记录也对不上，还不确定分时段开门会不会错过检修窗口。
有人只想取一小份食材，也有人更想一次取够一周用量；上个月群里有两条消息说若拆时段可能不再来，条数好像太少，还不代表全体意愿。
扫码门禁报价单已收到，但与楼栋门禁小程序的联动好像还没试过，还不确定同一晚间能不能拆开登记。
<CaseCompare verbose="下月起必须全面改 有三个理由 建议考虑一下 上新扫码 除味炭包 冷柜夜间断电检修计划还没对接物业，温度异常自动记录也对不上，还不确定分时段开门会不会错过检修窗口。" scq={{ situation: 'x', complication: 'y', question: 'z' }} conclusion="${conclusion}" />
title: '检修与温控：夜间断电检修还没对接物业，温度异常记录也对不上，应最先核对，以免尚未核对就安排改开门方式。'
title: '试点与登记：两个晚间的试开样本好像还不够、感受不一，历史手写人数还不确定能不能代表所有晚间，还看不清能否支撑全面改版。'
title: '意愿与联动：取用意愿不一、退出消息好像太少，楼栋门禁联动好像还没试过，应排在看清试点之后。'
compareNotes 两版差不多
除味炭包
<MicroExercise correctId="B" prompt="针线缝补角" explanation="B 路径一 路径二 问题引入 检查成稿 界定 SCQ 分组 纵向" options={[
  { id: 'B', text: '本文要回答 不宜现在就宣布 好像 还不确定' },
  { id: 'A', text: '必须全面 有三个理由 考虑一下' },
  { id: 'C', text: '旁支' },
]} />
one_liner: 动笔到交稿前，按本系列教学设计走完两条路径：先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿。事实与原有不确定性保持原样。
LessonHero oneLiner="动笔到交稿前，按本系列教学设计走完两条路径：先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿。事实与原有不确定性保持原样。"
`;
  const errors = validateLesson18Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('路径一')), errors.join('; '));
});

test('validateLessonFile accepts lesson 18 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-04-lesson-18.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson19Content rejects missing fictional claim and wrong one_liner', () => {
  const badSnippet = `
今天只练一件事 改出一稿
动笔到交稿前，按本系列教学设计走完两条路径：先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿。事实与原有不确定性保持原样。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。
金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。
并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。
先走路径一 11 8 9 问题引入 再走路径二 7 12 13 检查成稿
第18课 教学设计 不是原书目录 不是作者官方 改哪里 改稿
第11课： 第8课： 第9课： 第7课 第12课 第13课
identifying the question in your reader's mind identify the reader's question
how a problem arose how to resolve it provoke action lead to change
relate vertically and horizontally There are three reasons not an appropriate insight
organise your thinking before you start writing Define complex problems and set the objective
When ideas are not arranged in a clear and logical order Check your ideas carefully
Questioning the order of a grouping
第20课 间隔复习：先说结论、一个总观点、从上往下讲
检修与配电 试点与登记 意愿与联动
sidebar_position: 20
date: 2026-12-05
localeDate="2026-12-05"
好像 可能 还不确定
<CaseCompare verbose="必须全面 有三个理由 考虑一下 上新预约" conclusion="错" />
compareNotes 差不多
<MicroExercise correctId="A" prompt="慢充角" />
one_liner: 错的
LessonHero oneLiner="错的"
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson19Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('原创虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('one_liner') || e.includes('oneLiner')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('scq') || e.includes('SCQ')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson19Diagram rejects bad supports and missing caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-19-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-19-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {id: 'step', layer: 'top', items: [{id: 's1', text: '必须全面改'}]},
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [{id: 'r1', text: '检修与配电'}],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [
            {
              id: 'f4',
              supports: 'r1',
              text: '棚内配电间夜间计划检修还没对接物业，过载跳闸记录也对不上，还不确定分时段占桩会不会错过检修窗口。',
            },
          ],
        },
      ],
    }),
  );
  const errors = validateLesson19Diagram(root);
  assert.ok(errors.some((e) => e.includes('第18') || e.includes('检查成稿') || e.includes('教学设计')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('三条') || e.includes('虚构')), errors.join('; '));
});

test('validateLesson19Content rejects missing two-path compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '本文要回答：在近月充电登记与电表读数对不上、差错究竟怎样出现还不确定、棚内配电间夜间计划检修还没对接物业、过载跳闸记录也对不上、试占感受与手写人次还没对照汇总清楚、车棚门禁闸机联动好像还没试过前，现在要不要立刻把慢充角晚间使用全面改成分时段在线预约占桩？总判断：不宜现在就宣布全面改成分时段在线预约占桩；建议棚管志愿者在两周内（提议期限，非已承诺上线日）书面核对配电间检修窗口与跳闸记录是否允许分时段占桩，并排汇总手写人次与试占感受；待核对清单到位后，再启动一次为期两周的限定范围分时段试占，并保留晚间插上就充兜底。其中「两周内」是书面核对与汇总的提议完成期限；「为期两周」是试占实际开始后的原创教学建议观察窗口。二者都不是已确认可立即开工的承诺，也不等于已批准采购预约占桩小程序。';
  const snippets = [
    '社区非机动车棚慢充角靠墙上的纸质登记表，骑友一般也熟悉晚间插上就充、充满自停。',
    '近月充电登记与电表读数对不上，有人说要立刻上新预约占桩小程序，也有人只是抱怨登记表难翻，还不确定差错究竟怎样出现。',
    '过去一年晚间多是插上就充；大约七点到九点插电好像更多，但只有九个晚间的手写人次，还不确定能不能代表所有晚间。',
    '上个月试了分时段占桩两个晚间：有人说找桩更清楚，也有人说要多拔插一次，还不确定哪种感受更常见。',
    '试占只覆盖两个晚间，约七次充电，月均晚间班次大约二十四个，样本好像还不够代表全体。',
    '棚内配电间夜间计划检修还没对接物业，过载跳闸记录也对不上，还不确定分时段占桩会不会错过检修窗口。',
    '有人只想充一小时，也有人更想一次充满隔夜；上个月群里有两条消息说若拆时段可能不再来棚里充，条数好像太少，还不代表全体意愿。',
    '预约占桩小程序报价单已收到，但与车棚门禁闸机的联动好像还没试过，还不确定同一晚间能不能拆开登记。',
  ];
  const snippet = `
原创虚构 好像 可能 还不确定
今天只练一件事 改出一稿 也不是第18课那种阶段复习
动笔到交稿前，按本系列教学设计走完两条路径：先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿。事实与原有不确定性保持原样。
动笔前先用一句话说清「本文要回答的问题」，复杂情境里分清「问题怎样出现」与「现在怎样解决」，别把现成方案误当成问题。
用读者已接受的情景与随之出现的变化，把读者带到心里的问题前，再给出顶端答案。SCQ = Situation—Complication—Question（情景—变化—问题）。Complication 中文也常译「复杂情况」，不必是刚发生的坏事。
建议要写成读者能执行或能拍板的行动，而不是题目式空话或停在「建议考虑一下」。
并列理由列出来后，要检查个数、分组与见解是否相称；仅有「有三个理由」不是恰当见解。
金字塔外形搭好后，还要回头检查顶端结论是否真能被下面的理由撑住；撑不住就减弱结论或改结构，不要只保留看起来像金字塔的外形。
并列理由列出来后，还要检查排列顺序是否有清楚原则，避免读者在并列块里迷路。
先走路径一 11 8 9 问题引入 再走路径二 7 12 13 检查成稿
第18课 教学设计 不是原书目录 不是作者官方 改哪里 改稿
第11课： 第8课： 第9课： 第7课 第12课 第13课
identifying the question in your reader's mind identify the reader's question
how a problem arose how to resolve it provoke action lead to change
relate vertically and horizontally There are three reasons not an appropriate insight
organise your thinking before you start writing Define complex problems and set the objective
When ideas are not arranged in a clear and logical order Check your ideas carefully
Questioning the order of a grouping
第20课 间隔复习：先说结论、一个总观点、从上往下讲
检修与配电 试点与登记 意愿与联动 不得偷偷加码 同一批事实
sidebar_position: 20
date: 2026-12-05
localeDate="2026-12-05"
${snippets.join('\n')}
<CaseCompare verbose="下月起必须全面改 有三个理由 建议考虑一下 上新预约 灭火器压力表 棚内配电间夜间计划检修还没对接物业，过载跳闸记录也对不上，还不确定分时段占桩会不会错过检修窗口。" scq={{ situation: 'x', complication: 'y', question: 'z' }} conclusion="${conclusion}" />
title: '检修与配电：配电间夜间计划检修还没对接物业，过载跳闸记录也对不上，应最先核对，以免尚未核对就安排改占桩方式。'
title: '试点与登记：两个晚间的试占样本好像还不够、感受不一，历史手写人次还不确定能不能代表所有晚间，还看不清能否支撑全面改版。'
title: '意愿与联动：充电意愿不一、退出消息好像太少，车棚门禁闸机联动好像还没试过，应排在看清试点之后。'
compareNotes 两版差不多
灭火器压力表
<MicroExercise correctId="B" prompt="乒乓球拍借用柜" explanation="B 路径一 路径二 问题引入 检查成稿 界定 SCQ 分组 纵向" options={[
  { id: 'B', text: '本文要回答 不宜现在就宣布 好像 还不确定' },
  { id: 'A', text: '必须全面 有三个理由 考虑一下' },
  { id: 'C', text: '旁支' },
]} />
one_liner: 拿到一稿后，按第18课串好的端到端顺序去改写——先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按第18课串好的端到端顺序去改写——先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
`;
  const errors = validateLesson19Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('路径一')), errors.join('; '));
});

test('validateLessonFile accepts lesson 19 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-05-lesson-19.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson20Content rejects missing fictional claim and wrong roadmap', () => {
  const badSnippet = `
今天只练一件事 间隔复习
拿到一稿后，按第18课串好的端到端顺序去改写——先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
先把结论说清楚，再给出支撑这个结论的理由。
一篇表达只立一个总观点，其余句子都要为它服务。
表达时从顶端出发，一层一层往下讲，不要让读者自己去爬金字塔。
第1课 第2课 第3课
under a single point guide the reader down the pyramid
organizing your ideas into a pyramid structure
relate vertically and horizontally
organise your thinking before you start writing pyramid structure
教学设计 不是原书目录 不是作者官方固定流程
先做第1课 再说结论 第2课 总观点 第3课 从上往下
第21课 应用：先说结论、一个总观点、从上往下讲
sidebar_position: 21
date: 2026-12-06
localeDate="2026-12-06"
好像 可能 还不确定
<CaseCompare verbose="随便写" conclusion="错误结论" />
compareNotes 差不多
门铃
<MicroExercise correctId="A" prompt="信箱玻璃" options={[{id:'A',text:'x'}]} />
one_liner: 表达时按本系列教学设计串成一条顺序：先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。
LessonHero oneLiner="表达时按本系列教学设计串成一条顺序：先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。"
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson20Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('原创虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('conclusion') || e.includes('逐字')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson20Diagram rejects bad supports and missing interval caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-20-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-20-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '错误结论'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '先说结论'},
            {id: 'r2', text: '总观点'},
            {id: 'r3', text: '从上往下'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [{id: 'f2', supports: 'r2', text: '物业通知本月下周起要对本栋外墙做局部粉刷。'}],
        },
      ],
    }),
  );
  const errors = validateLesson20Diagram(root);
  assert.ok(errors.some((e) => e.includes('1') || e.includes('教学设计') || e.includes('虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r1')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('七条') || e.includes('七')), errors.join('; '));
});

test('validateLesson20Content rejects missing three-step compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '建议先向物业核对脚手架是否占用窗台、以及还不确定的预计遮挡天数，再决定本月是否先暂停把新盆栽放上共享窗台互换；核对完成前，不把「本月暂停」写成已经拍板的承诺。若核对后决定暂停，可等外墙粉刷结束后，由联络人在群里通知再恢复互换。其中「本月」是提议的观察与决定窗口，「粉刷结束后再恢复」是原创教学建议的恢复条件，二者都不是已确认必须执行的承诺。';
  const snippet = `
原创虚构 好像 可能 还不确定
今天只练一件事 间隔复习
拿到一稿后，按第18课串好的端到端顺序去改写——先界定问题、用情景把读者带到问题前、把建议写成可执行行动；稿子成形后再按分组、纵向、顺序检查成稿；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
先把结论说清楚，再给出支撑这个结论的理由。
一篇表达只立一个总观点，其余句子都要为它服务。
表达时从顶端出发，一层一层往下讲，不要让读者自己去爬金字塔。
第1课 第2课 第3课
under a single point guide the reader down the pyramid
organizing your ideas into a pyramid structure
relate vertically and horizontally
organise your thinking before you start writing pyramid structure
教学设计 不是原书目录 不是作者官方固定流程
先做第1课 再说结论 第2课 总观点 第3课 从上往下
第21课 应用：先说结论、一个总观点、从上往下讲
sidebar_position: 21
date: 2026-12-06
localeDate="2026-12-06"
共享窗台三年来邻居习惯把多出来的小盆栽放上去互换，读者大概知道这一背景。
物业通知下周起（仍在本月内）要对本栋外墙做局部粉刷，脚手架好像会占到窗台下沿，还不确定具体遮挡几天。
上个月已有两盆多肉被粉刷粉尘盖住，据说已清理，还不确定会不会再次发生。
有邻居希望暂停上架，也有人说只要包一下盆面就能继续，群里两条意见好像还代表不了全体。
窗台防潮垫去年换过，但边缘胶带好像有点翘，还不确定要不要趁停工一起修。
联络人本周还要出差两天，可能只有周末能当面收登记表。
电梯检修通知是物业另一条群公告里的事，与「本月互换台要不要暂停」不是同一个总观点。
<CaseCompare verbose="想到什么说什么 改不改都行 门铃换电池 电梯检修通知是物业另一条群公告里的事，与「本月互换台要不要暂停」不是同一个总观点。" conclusion="${conclusion}"
  reasons={[{ title: '理由一：物业通知下周起（仍在本月内）要对本栋外墙做局部粉刷，脚手架好像会占到窗台下沿，还不确定具体遮挡几天。', facts: [] }, { title: '理由二：上个月已有两盆多肉被粉刷粉尘盖住，据说已清理，还不确定会不会再次发生。', facts: [] }, { title: '未用来支撑结论（事实仍保留「好像」「还不确定」「可能」等原样措辞）', facts: [] }, { title: '旁支：电梯检修公告（与互换台暂停不是同一总观点，本篇不绑进来）', facts: [] }]}
  compareNotes={['两版差不多']}
/>
门铃
<MicroExercise correctId="B" prompt="信箱玻璃清灰" explanation="B 先说结论 总观点 从上往下" options={[
  { id: 'B', text: '本周先暂停 好像 还不确定' },
  { id: 'A', text: '看着办 灭鼠' },
  { id: 'C', text: '灭鼠旁支' },
]} />
one_liner: 表达时按本系列教学设计串成一条顺序：先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。
LessonHero oneLiner="表达时按本系列教学设计串成一条顺序：先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。"
`;
  const errors = validateLesson20Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('三步')), errors.join('; '));
});

test('validateLessonFile accepts lesson 20 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-06-lesson-20.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson21Content rejects missing fictional claim and wrong roadmap', () => {
  const badSnippet = `
今天只练一件事 改出一稿
第20课把第1、2、3课要点按教学设计串成表达时可走的一条顺序：先说结论，全篇只服务一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。
先把结论说清楚，再给出支撑这个结论的理由。
一篇表达只立一个总观点，其余句子都要为它服务。
表达时从顶端出发，一层一层往下讲，不要让读者自己去爬金字塔。
第1课 第2课 第3课
under a single point guide the reader down the pyramid
organizing your ideas into a pyramid structure
relate vertically and horizontally
organise your thinking before you start writing pyramid structure
教学设计 不是原书目录 不是作者官方固定流程
先做第1课 再说结论 第2课 总观点 第3课 从上往下
改哪里 改稿 不得偷偷加码
第22课 间隔复习：归纳和演绎两种常见推理方式
sidebar_position: 22
date: 2026-12-07
localeDate="2026-12-07"
好像 可能 还不确定
<CaseCompare verbose="随便写" conclusion="错误结论" />
compareNotes 差不多
磁条
<MicroExercise correctId="A" prompt="轮椅坡道" options={[{id:'A',text:'x'}]} />
one_liner: 拿到一稿后，按第20课串好的表达顺序去改写——先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按第20课串好的表达顺序去改写——先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
`;
  const root = path.resolve(import.meta.dirname, '..');
  const errors = validateLesson21Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('原创虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('conclusion') || e.includes('逐字')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('正确答案应为 B')), errors.join('; '));
  assert.ok(errors.length >= 4, `expected multiple errors, got ${errors.length}`);
});

test('validateLesson21Diagram rejects bad supports and missing apply caption', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr-21-'));
  const diagramPath = path.join(root, 'src/data');
  fs.mkdirSync(diagramPath, {recursive: true});
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-21-diagram.json'),
    JSON.stringify({
      caption: '示意图',
      levels: [
        {
          id: 'step',
          layer: 'top',
          items: [{id: 's1', text: '错误结论'}],
        },
        {
          id: 'reasons',
          layer: 'middle',
          label: '理由',
          items: [
            {id: 'r1', text: '先说结论'},
            {id: 'r2', text: '总观点'},
          ],
        },
        {
          id: 'facts',
          layer: 'bottom',
          items: [{id: 'f2', supports: 'r2', text: '物业安排本周四起粉刷。'}],
        },
      ],
    }),
  );
  const errors = validateLesson21Diagram(root);
  assert.ok(errors.some((e) => e.includes('1') || e.includes('教学设计') || e.includes('虚构')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('supports') || e.includes('r1')), errors.join('; '));
  assert.ok(errors.some((e) => e.includes('八条') || e.includes('八')), errors.join('; '));
});

test('validateLesson21Content rejects missing three-step compareNotes', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const conclusion =
    '建议先向物业核对脚手架是否占用登记表张贴处、以及还不确定的预计占用天数，再决定本周是否先暂停收住户送来的灭火毯自查表；核对完成前，不把「本周暂停」写成已经拍板的承诺。若核对后决定暂停，可等楼道粉刷结束后，由联络人在群里通知再恢复收表。其中「本周」是提议的观察与决定窗口，「粉刷结束后再恢复」是原创教学建议的恢复条件，二者都不是已确认必须执行的承诺。';
  const snippet = `
原创虚构 好像 可能 还不确定
今天只练一件事 改出一稿
第20课把第1、2、3课要点按教学设计串成表达时可走的一条顺序：先说结论，全篇只服务一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；事实与原有不确定性保持原样。
先把结论说清楚，再给出支撑这个结论的理由。
一篇表达只立一个总观点，其余句子都要为它服务。
表达时从顶端出发，一层一层往下讲，不要让读者自己去爬金字塔。
第1课 第2课 第3课
under a single point guide the reader down the pyramid
organizing your ideas into a pyramid structure
relate vertically and horizontally
organise your thinking before you start writing pyramid structure
教学设计 不是原书目录 不是作者官方固定流程
先做第1课 再说结论 第2课 总观点 第3课 从上往下
改哪里 改稿 不得偷偷加码
第22课 间隔复习：归纳和演绎两种常见推理方式
sidebar_position: 22
date: 2026-12-07
localeDate="2026-12-07"
三年来邻居习惯每月在楼道张贴处交灭火毯自查表，读者大概知道这一背景。
物业安排本周四起对三层楼道墙面粉刷，移动脚手架好像会占到登记表张贴处，还不确定具体占几天。
上个月有两份登记表边角被粉刷飞沫沾湿，据说已晾干，还不确定本周粉刷时会不会再沾湿。
有住户希望暂停收表，也有人说只要把表装袋就能继续，群里两条意见好像还代表不了全体。
备用灭火毯收纳袋去年补过一次，但拉链好像有点涩，还不确定要不要趁粉刷停工一起换。
联络人本周还要出差两天，可能只有周末能当面收表。
地下车库洗地机错峰运行通知是物业另一条群公告里的事，与「本周自查表要不要暂停收」不是同一个总观点。
对了记得给公告栏磁条除尘，物业还没说具体时间。
<CaseCompare verbose="想到什么说什么 改不改都行 全部停收 对了记得给公告栏磁条除尘，物业还没说具体时间。 地下车库洗地机错峰运行通知是物业另一条群公告里的事，与「本周自查表要不要暂停收」不是同一个总观点。" conclusion="${conclusion}"
  reasons={[{ title: '理由一：物业安排本周四起对三层楼道墙面粉刷，移动脚手架好像会占到登记表张贴处，还不确定具体占几天。', facts: [] }, { title: '理由二：上个月有两份登记表边角被粉刷飞沫沾湿，据说已晾干，还不确定本周粉刷时会不会再沾湿。', facts: [] }, { title: '未用来支撑结论（事实仍保留「好像」「还不确定」「可能」等原样措辞）', facts: [] }, { title: '旁支：地下车库洗地机错峰公告与公告栏磁条除尘（与本周收表暂停不是同一总观点，本篇不绑进来）', facts: ['对了记得给公告栏磁条除尘，物业还没说具体时间。'] }]}
  compareNotes={['两版差不多']}
/>
<MicroExercise correctId="B" prompt="轮椅坡道防滑条" explanation="B 先说结论 总观点 从上往下" options={[
  { id: 'B', text: '本周先暂停 好像 还不确定 建议先向物业核对 核对完成前' },
  { id: 'A', text: '看着办 空调滤网' },
  { id: 'C', text: '空调滤网旁支' },
]} />
one_liner: 拿到一稿后，按第20课串好的表达顺序去改写——先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。
LessonHero oneLiner="拿到一稿后，按第20课串好的表达顺序去改写——先把结论说清楚，全篇只服务这一个总观点，再从上往下按「结论→理由→对应事实」带读者走下金字塔；改完的稿必须仍使用原事实与原有不确定性，不得偷偷加码。"
`;
  const errors = validateLesson21Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('compareNotes') || e.includes('三步')), errors.join('; '));
});

test('validateLessonFile accepts lesson 21 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-07-lesson-21.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson22Content rejects missing fictional claim and wrong roadmap', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 22
sidebar_position: 23
date: 2026-12-08
one_liner: x
---
<PyramidSeriesRoot></PyramidSeriesRoot>`;
  const errors = validateLesson22Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创') || e.includes('路线图')));
});

test('validateLesson22Diagram rejects bad supports and missing interval caption', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-22-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-22-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-22-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson22Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-22-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 22 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-08-lesson-22.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson23Content rejects missing fictional claim and wrong roadmap status', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 23
sidebar_position: 24
date: 2026-12-09
one_liner: x
---
<PyramidSeriesRoot></PyramidSeriesRoot>`;
  const errors = validateLesson23Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创') || e.includes('路线图')));
});

test('validateLesson23Diagram rejects bad supports and missing application caption', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-23-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-23-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-23-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson23Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-23-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 23 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-09-lesson-23.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson24Content rejects missing fictional claim and pearson cite', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 24
sidebar_position: 25
date: 2026-12-10
one_liner: x
---
<PyramidSeriesRoot><a href="https://www.pearson.com/en-gb/subject-catalog/p/the-pyramid-principle/P200000015259/9781292763255">p</a></PyramidSeriesRoot>`;
  const errors = validateLesson24Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创') || e.includes('Pearson')));
});

test('validateLesson24Content rejects previewing lesson 25 title in body', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 24
sidebar_position: 25
date: 2026-12-10
one_liner: x
---
<PyramidSeriesRoot>应用：把相似的事实收成一组，再抽出见解</PyramidSeriesRoot>`;
  const errors = validateLesson24Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('第25课') && e.includes('应用')));
});

test('validateLesson24Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-24-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-24-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-24-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson24Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-24-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 24 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-10-lesson-24.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson25Content rejects missing fictional claim and pearson cite', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 25
sidebar_position: 26
date: 2026-12-11
one_liner: x
---
<PyramidSeriesRoot><a href="https://www.pearson.com/en-gb/subject-catalog/p/the-pyramid-principle/P200000015259/9781292763255">p</a></PyramidSeriesRoot>`;
  const errors = validateLesson25Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创') || e.includes('Pearson')));
});

test('validateLesson25Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-25-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-25-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-25-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson25Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-25-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 25 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-11-lesson-25.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson26Content rejects missing fictional claim and pearson cite', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 26
sidebar_position: 27
date: 2026-12-12
one_liner: x
---
<PyramidSeriesRoot><a href="https://www.pearson.com/en-gb/subject-catalog/p/the-pyramid-principle/P200000015259/9781292763255">p</a></PyramidSeriesRoot>`;
  const errors = validateLesson26Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创') || e.includes('Pearson')));
});

test('validateLesson26Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-26-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-26-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-26-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson26Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-26-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 26 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-12-lesson-26.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson27Content rejects missing fictional claim and pearson cite', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 27
sidebar_position: 28
date: 2026-12-13
one_liner: x
---
<PyramidSeriesRoot><a href="https://www.pearson.com/en-gb/subject-catalog/p/the-pyramid-principle/P200000015259/9781292763255">p</a></PyramidSeriesRoot>`;
  const errors = validateLesson27Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创') || e.includes('Pearson')));
});

test('validateLesson27Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-27-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-27-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-27-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson27Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-27-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 27 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-13-lesson-27.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson28Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 28
sidebar_position: 29
date: 2026-12-14
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson28Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson28Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-28-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-28-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-28-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson28Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-28-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 28 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-14-lesson-28.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson29Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 29
sidebar_position: 30
date: 2026-12-15
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson29Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson29Content rejects reader-visible 等同幕布 phrasing', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 29
sidebar_position: 30
title: 第29课
date: 2026-12-15
one_liner: ${'x'.repeat(20)}
---
<PyramidSeriesRoot>
<MicroExercise prompt="x" options={[{id:'A',text:'领用牌登记后等同幕布不会再有。'}]} correctId="B" explanation="纵向" />
</PyramidSeriesRoot>`;
  const errors = validateLesson29Content(badSnippet, root);
  assert.ok(errors.some((e) => e.includes('等同幕布')));
});

test('validateLesson29Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-29-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-29-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-29-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson29Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-29-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 29 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-15-lesson-29.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson30Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 30
sidebar_position: 31
date: 2026-12-16
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson30Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson30Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-30-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-30-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-30-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson30Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-30-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 30 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-16-lesson-30.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson31Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 31
sidebar_position: 32
date: 2026-12-17
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson31Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson31Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-31-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-31-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-31-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson31Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-31-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 31 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-17-lesson-31.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson32Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 32
sidebar_position: 33
date: 2026-12-18
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson32Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson32Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-32-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-32-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-32-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson32Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-32-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 32 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-18-lesson-32.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson34Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 34
sidebar_position: 35
date: 2026-12-20
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson34Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson34Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-34-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-34-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-34-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson34Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-34-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 34 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-20-lesson-34.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson35Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 35
sidebar_position: 36
date: 2026-12-21
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson35Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson35Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-35-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-35-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-35-diagram.json'),
    JSON.stringify({caption: 'bad', levels: []}),
  );
  const errors = validateLesson35Diagram(root);
  assert.ok(errors.length > 0);
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-35-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 35 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-21-lesson-35.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson36Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 36
sidebar_position: 37
date: 2026-12-22
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson36Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson36Content rejects banned timeline in reader conclusion', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-22-lesson-36.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const text = fs.readFileSync(lesson, 'utf8');
  const bad = text.replace(
    /conclusion="[^"]+"/,
    'conclusion="我建议你今晚先尝试改签到明晚那班城际快线。"',
  );
  const errors = validateLesson36Content(bad, root);
  assert.ok(errors.some((e) => e.includes('明晚')));
});

test('validateLesson36Diagram rejects mixed layers on top', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-36-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-36-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-36-diagram.json'),
    JSON.stringify({
      caption: '读者心里的问题 虚构',
      levels: [
        {layer: 'top', label: '回答读者心里的问题', items: [{id: 'c1', text: 'a'}, {id: 'c2', text: 'b'}]},
        {layer: 'middle', items: []},
        {layer: 'bottom', items: []},
      ],
    }),
  );
  const errors = validateLesson36Diagram(root);
  assert.ok(errors.some((e) => e.includes('只有一条总判断')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-36-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 36 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-22-lesson-36.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson37Content rejects missing fictional claim', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 37
sidebar_position: 38
date: 2026-12-23
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson37Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson37Content rejects forbidden standby phrases', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lessonPath = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-23-lesson-37.mdx',
  );
  if (!fs.existsSync(lessonPath)) {
    return;
  }
  const base = fs.readFileSync(lessonPath, 'utf8');
  const polluted = base.replace('</PyramidSeriesRoot>', '顶班</PyramidSeriesRoot>');
  const errors = validateLesson37Content(polluted, root);
  assert.ok(errors.some((e) => e.includes('顶班')));
});

test('validateLesson37Diagram rejects mixed layers on top', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-37-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-37-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-37-diagram.json'),
    JSON.stringify({
      caption: '读者心里的问题 虚构',
      levels: [
        {layer: 'top', label: '回答读者心里的问题', items: [{id: 'c1', text: 'a'}, {id: 'c2', text: 'b'}]},
        {layer: 'middle', items: []},
        {layer: 'bottom', items: []},
      ],
    }),
  );
  const errors = validateLesson37Diagram(root);
  assert.ok(errors.some((e) => e.includes('只有一条总判断')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-37-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 37 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-23-lesson-37.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson38Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 38
sidebar_position: 39
date: 2026-12-24
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson38Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson38Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-38-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-38-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-38-diagram.json'),
    JSON.stringify({
      caption: '界定本文要回答 虚构',
      levels: [
        {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
        {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
        {layer: 'bottom', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
      ],
    }),
  );
  const errors = validateLesson38Diagram(root);
  assert.ok(errors.some((e) => e.includes('六条事实')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-38-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 38 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-24-lesson-38.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson39Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 39
sidebar_position: 40
date: 2026-12-25
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson39Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson39Content rejects meta-question conclusion', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `<CaseCompare conclusion="本文要回答：现在要不要把立刻全线改迁托管 Kafka、停用 RabbitMQ 当作已经确定要答复的问题？总判断：不宜现在就对外宣布停用 RabbitMQ。" verbose="必须下月全线改迁托管 Kafka，RabbitMQ 一律下线。${'据说 Kafka '}" />`;
  const errors = validateLesson39Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('元问题')));
});

test('validateLesson39Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-39-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-39-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-39-diagram.json'),
    JSON.stringify({
      caption: '界定本文要回答 虚构 应用',
      levels: [
        {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
        {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
        {layer: 'bottom', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
      ],
    }),
  );
  const errors = validateLesson39Diagram(root);
  assert.ok(errors.some((e) => e.includes('六条事实')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-39-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 39 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-25-lesson-39.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson40Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 40
sidebar_position: 41
date: 2026-12-26
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson40Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson40Content rejects lesson 8 skin patterns in body', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `原创虚构
<CaseCompare verbose="全面停用 MT940" conclusion="${'在测试环境据说对三个合成账户返回过成功 ACK、还不确定能否代表生产商户体量，标签对照表好像还在和总行账务中心核对、还没核对完是否全部字段可映射，短信模板试发点击率好像没有可比基线、还不确定的情况下，本季度仍可把 MT940 导出当作默认关账路径，并排做 ISO 只读影子 ingest（原创教学建议：两周样本窗口，不等于已批准对外切换）；不宜现在就通知商户「只认 ISO 对账单」。'}" scq={{ situation: 'x', complication: 'y', question: 'z?' }} />自带餐盒折扣`;
  const errors = validateLesson40Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('第8课骨架')));
});

test('validateLesson40Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-40-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-40-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-40-diagram.json'),
    JSON.stringify({
      caption: '间隔回顾第8课 情景 带到 虚构',
      levels: [
        {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
        {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
        {layer: 'bottom', id: 'facts', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
      ],
    }),
  );
  const errors = validateLesson40Diagram(root);
  assert.ok(errors.some((e) => e.includes('七条事实')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-40-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 40 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-26-lesson-40.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson41Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 41
sidebar_position: 42
date: 2026-12-27
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson41Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson41Content rejects lesson 8 skin patterns in body', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `原创虚构
<CaseCompare verbose="全面改触屏" conclusion="${'在学员肖像授权据说还缺十二份姓名、消防示意图版本好像还没核对是否仍合规、财产险科目好像还没列入本季度采购表的情况下，五一临街橱窗可先延续按月轮换的实体绣片，并在闭馆时段增设互动屏小样试播（原创教学建议：单日不超过三小时、不等于已批准撤下绣片）；不宜现在就对外张贴「全面改触屏、绣片入库」。'}" scq={{ situation: 'x', complication: 'y', question: 'z?' }} />压轴抽奖`;
  const errors = validateLesson41Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('第8课骨架')));
});

test('validateLesson41Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-41-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-41-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-41-diagram.json'),
    JSON.stringify({
      caption: '应用练习 情景 带到 虚构',
      levels: [
        {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
        {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
        {layer: 'bottom', id: 'facts', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
      ],
    }),
  );
  const errors = validateLesson41Diagram(root);
  assert.ok(errors.some((e) => e.includes('六条事实')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-41-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 41 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-27-lesson-41.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson42Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 42
sidebar_position: 43
date: 2026-12-28
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson42Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson42Content rejects lesson 9 skin patterns in body', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `原创虚构
<CaseCompare verbose="x" conclusion="核对条件与排期：十个工作日内由 IT 摸清意愿" />三楼会议室`;
  const errors = validateLesson42Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('第9课行动标题')));
});

test('validateLesson42Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-42-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-42-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-42-diagram.json'),
    JSON.stringify({
      caption: '间隔回顾 推动行动 并列行动 虚构',
      levels: [
        {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
        {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
        {layer: 'bottom', id: 'facts', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
      ],
    }),
  );
  const errors = validateLesson42Diagram(root);
  assert.ok(errors.some((e) => e.includes('六条事实')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-42-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 42 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-28-lesson-42.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson43Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 43
sidebar_position: 44
date: 2026-12-29
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson43Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson43Content rejects lesson 9 skin patterns in body', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const snippet = `原创虚构
<CaseCompare verbose="x" conclusion="核对条件与排期：十个工作日内由 IT 摸清意愿" />前置仓`;
  const errors = validateLesson43Content(snippet, root);
  assert.ok(errors.some((e) => e.includes('第9课行动标题')));
});

test('validateLesson43Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const backup = fs.existsSync(path.join(diagramPath, 'pyramid-lesson-43-diagram.json'))
    ? fs.readFileSync(path.join(diagramPath, 'pyramid-lesson-43-diagram.json'), 'utf8')
    : null;
  if (!backup) {
    return;
  }
  fs.writeFileSync(
    path.join(diagramPath, 'pyramid-lesson-43-diagram.json'),
    JSON.stringify({
      caption: '应用练习 推动行动 并列行动 虚构',
      levels: [
        {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
        {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
        {layer: 'bottom', id: 'facts', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
      ],
    }),
  );
  const errors = validateLesson43Diagram(root);
  assert.ok(errors.some((e) => e.includes('六条事实')));
  fs.writeFileSync(path.join(diagramPath, 'pyramid-lesson-43-diagram.json'), backup);
});

test('validateLessonFile accepts lesson 43 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-29-lesson-43.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson44Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 44
sidebar_position: 45
date: 2026-12-30
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson44Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson44Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const diagramFile = path.join(diagramPath, 'pyramid-lesson-44-diagram.json');
  if (!fs.existsSync(diagramFile)) {
    return;
  }
  const backup = fs.readFileSync(diagramFile, 'utf8');
  try {
    fs.writeFileSync(
      diagramFile,
      JSON.stringify({
        caption: '间隔复习 归纳 演绎 虚构',
        levels: [
          {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
          {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
          {layer: 'bottom', id: 'facts', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
        ],
      }),
    );
    const errors = validateLesson44Diagram(root);
    assert.ok(errors.some((e) => e.includes('六条事实')));
  } finally {
    fs.writeFileSync(diagramFile, backup);
  }
});

test('validateLessonFile accepts lesson 44 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-30-lesson-44.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson45Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 45
sidebar_position: 46
date: 2026-12-31
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson45Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson45Diagram rejects wrong fact count', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const diagramFile = path.join(diagramPath, 'pyramid-lesson-45-diagram.json');
  if (!fs.existsSync(diagramFile)) {
    return;
  }
  const backup = fs.readFileSync(diagramFile, 'utf8');
  try {
    fs.writeFileSync(
      diagramFile,
      JSON.stringify({
        caption: '应用 归纳 演绎 虚构',
        levels: [
          {layer: 'top', label: '顶端', items: [{id: 's1', text: 'x'}]},
          {layer: 'middle', items: [{id: 'r1', text: 'a'}, {id: 'r2', text: 'b'}, {id: 'r3', text: 'c'}]},
          {layer: 'bottom', id: 'facts', items: [{id: 'f1', supports: 'r1', text: 'one'}]},
        ],
      }),
    );
    const errors = validateLesson45Diagram(root);
    assert.ok(errors.some((e) => e.includes('六条事实')));
  } finally {
    fs.writeFileSync(diagramFile, backup);
  }
});

test('validateLessonFile accepts lesson 45 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2026-12-31-lesson-45.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson46Content requires fictional label', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const badSnippet = `---
series: pyramid
lesson: 46
sidebar_position: 47
date: 2027-01-01
one_liner: x
---
<PyramidSeriesRoot>无虚构标注</PyramidSeriesRoot>`;
  const errors = validateLesson46Content(badSnippet, root);
  assert.ok(errors.length > 0);
  assert.ok(errors.some((e) => e.includes('原创')));
});

test('validateLesson46Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const diagramFile = path.join(diagramPath, 'pyramid-lesson-46-diagram.json');
  if (!fs.existsSync(diagramFile)) {
    return;
  }
  const backup = fs.readFileSync(diagramFile, 'utf8');
  try {
    const diagram = JSON.parse(backup);
    const factsLevel = diagram.levels?.find((l) => l.id === 'facts');
    if (factsLevel?.items?.[0]) {
      factsLevel.items[0].supports = 'r99';
    }
    fs.writeFileSync(diagramFile, JSON.stringify(diagram));
    const errors = validateLesson46Diagram(root);
    assert.ok(errors.some((e) => e.includes('supports')));
  } finally {
    fs.writeFileSync(diagramFile, backup);
  }
});

test('validateLessonFile accepts lesson 46 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2027-01-01-lesson-46.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});

test('validateLesson47Content requires fictional label', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pyr47-'));
  try {
    const badSnippet = `---
lesson: 47
sidebar_position: 48
---
上一课（第 46 课）我们练过，拿到一篇汇报或方案草稿后，先判断它主要卡在引入、推理、建议中的哪一环；只卡一环就先修那一环；三环都卡则按「引入 → 推理 → 建议」依次改稿；事实与原有不确定性保持原样。
`;
    const errors = validateLesson47Content(badSnippet, root);
    assert.ok(errors.some((e) => e.includes('虚构')));
  } finally {
    fs.rmSync(root, {recursive: true, force: true});
  }
});

test('validateLesson47Diagram rejects bad supports', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const diagramPath = path.join(root, 'src/data');
  const diagramFile = path.join(diagramPath, 'pyramid-lesson-47-diagram.json');
  if (!fs.existsSync(diagramFile)) {
    return;
  }
  const backup = fs.readFileSync(diagramFile, 'utf8');
  try {
    const diagram = JSON.parse(backup);
    const factsLevel = diagram.levels?.find((l) => l.id === 'facts');
    if (factsLevel?.items?.[0]) {
      factsLevel.items[0].supports = 'r99';
    }
    fs.writeFileSync(diagramFile, JSON.stringify(diagram));
    const errors = validateLesson47Diagram(root);
    assert.ok(errors.some((e) => e.includes('supports')));
  } finally {
    fs.writeFileSync(diagramFile, backup);
  }
});

test('validateLessonFile accepts lesson 47 fixture when present', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const lesson = path.join(
    root,
    'docs/learning/thinking/pyramid-principle-daily/2027-01-02-lesson-47.mdx',
  );
  if (!fs.existsSync(lesson)) {
    return;
  }
  const r = validateLessonFile(lesson, root);
  assert.equal(r.ok, true, r.errors?.join('; '));
});
