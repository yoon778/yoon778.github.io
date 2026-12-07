import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { profile, projects, learning, activity, ideaNotes } from '../dist/data.js';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const identifiers = new Set(projects.map(project => project.id));
assert.equal(identifiers.size, projects.length, 'Project IDs must be unique');
assert.equal(profile.projectCount, projects.length, 'Displayed project count must match data');
// A repository can hold a retired concept and its successor; historical records stay visible.
assert.equal(new Set(projects.filter(p => p.repository && p.currentRepositoryAvailable !== false).map(p => p.repository)).size, profile.repoCount, 'Classified repository count must exclude profile, course drills and duplicate concepts');
assert.ok(!projects.some(p => /^drill/i.test(p.repository || '') || /^drill-/i.test(p.id)), '2D course DRILL repositories must not appear as portfolio projects');
for (const project of projects) {
  assert.ok(['game', 'app', 'study', 'experiment'].includes(project.category), `Invalid category: ${project.id}`);
  assert.ok(['personal', 'team', 'learning', 'experiment'].includes(project.track), `Missing activity track: ${project.id}`);
  if (project.category === 'study' || project.isFork) assert.equal(project.track, 'learning', `Coursework must be separate from personal development: ${project.id}`);
  if (project.track === 'personal') assert.ok(['game', 'web', 'app'].includes(project.kind), `Personal development needs a type: ${project.id}`);
  if (project.track === 'learning') assert.ok(project.subject, `Learning needs a subject: ${project.id}`);
  if (project.development) assert.ok(project.development.reason && ['early', 'unverified'].includes(project.development.phase), `Progress flags need evidence: ${project.id}`);
  for (const key of ['title', 'summary', 'problem', 'role', 'scope']) assert.ok(project[key], `${project.id} needs ${key}`);
  assert.ok(project.activities.length > 0 && project.results.length > 0, `${project.id} needs actual activities and outcomes`);
  for (const url of [project.repoUrl, project.live, project.commitsUrl, ...project.evidence.map(item => item.url)].filter(Boolean)) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, 'https:', `Unsafe URL: ${project.id}`);
    assert.ok(!parsed.username && !parsed.password, 'No credentials in URLs');
  }
  if (project.image) assert.ok(statSync(join(dist, 'assets', project.image)).size > 0, `Missing/empty project image: ${project.image}`);
  assert.ok(['idea', 'active', 'done', 'paused', 'dropped'].includes(project.lifecycle?.state), `Missing project lifecycle: ${project.id}`);
  assert.ok(project.lifecycle.reason && project.lifecycle.checkedOn && project.lifecycle.sourceLabels?.length, `Lifecycle needs dated evidence: ${project.id}`);
  if (project.lifecycle.needsConfirmation) assert.ok(project.lifecycle.confirmationQuestion, `Unknown progress needs a specific question: ${project.id}`);
  if (project.repositoryActivity) {
    const repoActivity = project.repositoryActivity;
    assert.ok(project.repository && project.currentRepositoryAvailable, `GitHub activity needs a current repository: ${project.id}`);
    assert.ok(['recent_code', 'docs_only', 'stale', 'unverified'].includes(repoActivity.recency), `Invalid activity assessment: ${project.id}`);
    assert.ok(repoActivity.summary && repoActivity.checkedOn, `GitHub activity needs scope and date: ${project.id}`);
    if (repoActivity.lastPushedAt) assert.ok(!Number.isNaN(Date.parse(repoActivity.lastPushedAt)), `Invalid push timestamp: ${project.id}`);
  }
  assert.ok(!project.localEvidence, `Internal paths must not be shipped: ${project.id}`);
  if (project.private || project.currentRepositoryAvailable === false) {
    assert.ok(!project.repoUrl && !project.commitsUrl, `Unavailable repository links must not be exposed: ${project.id}`);
    assert.ok(!project.evidence.some(e => e.url?.startsWith('https://github.com/yoon778/')), `Private source links must not be shipped: ${project.id}`);
  }
  for (const picture of project.gallery || []) {
    assert.ok(picture.alt && picture.caption, `Screenshots need context: ${project.id}`);
    assert.ok(!picture.src.includes('..') && existsSync(join(dist, 'assets', picture.src)), `Missing gallery asset: ${picture.src}`);
  }
  if (project.imageKind === 'illustration') assert.ok(project.gallery.some(p => p.caption.includes('실제 플레이 캡처 아님')), `Illustration must not imply gameplay: ${project.id}`);
  if (project.isFork) assert.ok(project.scope.includes('포크'), 'Forked work needs clear attribution');
}
assert.equal(projects.find(project => project.id === 'no-save-love').track, 'team', 'The credited team project must not be presented as personal development');
assert.ok(projects.filter(project => project.track === 'personal').every(project => project.category !== 'study' && !project.isFork), 'No coursework or classroom forks in personal development');
assert.ok(!projects.some(project => project.track === 'learning'), 'Course practice repositories are excluded; only built projects are listed');
for (const project of projects.filter(item => item.course)) assert.ok(typeof project.course === 'string' && project.course.endsWith('수업'), `Course projects need a course label: ${project.id}`);
const boardState = JSON.parse(readFileSync(join(dist, 'board-state.json'), 'utf8'));
assert.equal(boardState.version, 1, 'Board state version');
for (const [stage, ids] of Object.entries(boardState.order || {})) { assert.ok(['idea', 'active', 'done', 'paused', 'dropped'].includes(stage), `Invalid board column: ${stage}`); assert.ok(Array.isArray(ids) && ids.every(id => typeof id === 'string'), `Board order must be ids: ${stage}`); }
for (const card of boardState.custom || []) { assert.ok(card.id?.startsWith('custom-') && card.title && ['idea', 'active', 'done', 'paused', 'dropped'].includes(card.state), `Invalid custom card: ${card.id}`); assert.ok(!identifiers.has(card.id), `Custom card id collides: ${card.id}`); }
assert.equal(projects.find(project => project.id === 'watch').development.phase, 'early', 'The WFF spike is an initial investigation');
for (const id of ['coffee', 'roundhouse', 'friend-pet', 'nbbang', 'run-art']) assert.notEqual(projects.find(project => project.id === id).development?.phase, 'early', 'A working prototype is not just a start');
assert.equal(projects.find(project => project.id === 'good-deeds').previousAttempts[0].label, '보류·보존', 'Documented paused work stays separate from the current service');
for (const entry of learning) assert.ok(identifiers.has(entry.projectId), `Unknown learning project: ${entry.id}`);
for (const moment of activity) for (const id of moment.projectIds) assert.ok(identifiers.has(id), `Unknown timeline project: ${id}`);
assert.equal(new Set(ideaNotes.map(note => note.id)).size, ideaNotes.length, 'Idea note IDs must be unique');
for (const note of ideaNotes) {
  const project = projects.find(item => item.id === note.projectId);
  assert.ok((project?.ideaOrigin || (!note.projectId && note.relationNote)) && note.title && note.summary && note.section, `Idea note needs a project or explicit unresolved relation and source context: ${note.id}`);
}
for (const id of ['watch', 'fortune-shop']) assert.equal(projects.find(project => project.id === id).lifecycle.state, 'dropped', 'Reading an old idea must not reverse a confirmed retirement');
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const app = readFileSync(join(dist, 'app.js'), 'utf8');
const css = readFileSync(join(dist, 'styles.css'), 'utf8');
assert.ok(/<html lang="ko"/.test(html), 'Korean document language');
assert.equal((html.match(/<h1[ >]/g) || []).length, 1, 'One top-level heading');
assert.ok(css.includes('prefers-reduced-motion'), 'Reduced motion support');
assert.ok(css.includes('data-theme=midnight') && css.includes('data-theme=forest'), 'Three complete palettes');
assert.ok(!app.includes('import-notes'), 'No unfinished import control');
for (const match of html.matchAll(/(?:src|href)="\.\/([^"?#]+)"/g)) assert.ok(existsSync(join(dist, match[1])), `Missing HTML asset: ${match[1]}`);
for (const file of readdirSync(join(dist, 'assets'))) assert.ok(statSync(join(dist, 'assets', file)).size > 0, `Empty asset: ${file}`);
for (const file of ['app.js', 'board.js', 'board-editor.js', 'data.js']) execFileSync(process.execPath, ['--check', join(dist, file)]);
const visibleCopy = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '') + projects.map(p => [p.title, p.subtitle, p.summary, ...p.activities, ...p.results].join(' ')).join(' ');
assert.ok(!/[—–]/.test(visibleCopy), 'No em-dash styling');
console.log(`PASS: ${projects.length} activities, ${profile.repoCount} source repositories, attribution, assets, references, syntax, responsive/theme/motion hooks`);
