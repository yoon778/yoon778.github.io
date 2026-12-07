import { profile, projects, learning, activity, ideaNotes } from './data.js';
import { initBoard, lifecycleNames, repositoryVisibility, repositoryPushDate } from './board.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const categoryNames = { game: '게임', app: '웹·앱', study: '학습', experiment: '실험' };
const kindNames = { game: '게임', web: '웹', app: '앱', all: '전체' };
const trackNames = { personal: '개인 개발', team: '팀 프로젝트', learning: '학습·실습', experiment: '실험', all: '전체 활동' };
const trackDescriptions = {
  personal: '서비스와 게임을 직접 기획하고 구현한 개인 프로젝트입니다. 해결한 문제와 구현 결과를 중심으로 소개합니다. 수업에서 만든 게임은 수업 프로젝트로 표시합니다.',
  team: '함께 만든 프로젝트입니다. 팀의 결과와 내가 담당한 역할을 구분해서 소개합니다.',
  learning: '수업·과제·실습과 수업 저장소 포크입니다. 익힌 개념, 직접 구현한 범위와 원본 출처를 함께 남깁니다.',
  experiment: '기술 검증과 초기 실험 자료입니다. 구현한 범위와 아직 확인하지 못한 부분을 구분합니다.',
  all: '개인 개발, 팀 프로젝트와 실험을 모두 살펴볼 수 있습니다.'
};
const projectLabel = project => [...new Set([trackNames[project.track], project.subject || kindNames[project.kind] || '', project.course ? '수업 프로젝트' : '', project.lifecycle?.needsConfirmation ? '진행 확인 필요' : project.status === '수업·실습' ? '' : project.status])].filter(Boolean).join(' · ');
const external = (url, label) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} <span aria-hidden="true">↗</span></a>`;
const state = { track: 'personal', kind: 'all', subject: 'all', query: '', expanded: false };
const noteKey = 'yoonseo-reflections-v1';
let toastTimer;
let notes = [];
let notesReadable = true;
let activeProject = null;

function toast(message) {
  const element = $('#toast');
  clearTimeout(toastTimer);
  element.textContent = message;
  element.hidden = false;
  toastTimer = setTimeout(() => { element.hidden = true; }, 3800);
}

function syncTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $$('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
  $('meta[name="theme-color"]').content = { silver: '#fbfbfd', midnight: '#111114', forest: '#f8faf8' }[theme];
}

syncTheme(document.documentElement.dataset.theme);
$('#theme-toggle').addEventListener('click', () => {
  const panel = $('#theme-panel');
  panel.hidden = !panel.hidden;
  $('#theme-toggle').setAttribute('aria-expanded', String(!panel.hidden));
});
$$('[data-theme-choice]').forEach(button => button.addEventListener('click', () => {
  syncTheme(button.dataset.themeChoice);
  try { localStorage.setItem('yoonseo-theme', button.dataset.themeChoice); } catch { toast('색상은 적용되었지만 브라우저에 저장하지 못했어요.'); }
}));

const systemTheme = matchMedia('(prefers-color-scheme: dark)');
systemTheme.addEventListener('change', event => {
  let chosen;
  try { chosen = localStorage.getItem('yoonseo-theme'); } catch {}
  if (!chosen) syncTheme(event.matches ? 'midnight' : 'silver');
});

function closeTheme(restoreFocus = false) {
  $('#theme-panel').hidden = true;
  $('#theme-toggle').setAttribute('aria-expanded', 'false');
  if (restoreFocus) $('#theme-toggle').focus();
}

$('#menu-toggle').addEventListener('click', () => {
  const nav = $('#mobile-nav');
  nav.hidden = !nav.hidden;
  $('#menu-toggle').setAttribute('aria-expanded', String(!nav.hidden));
  $('#menu-toggle').setAttribute('aria-label', nav.hidden ? '메뉴 열기' : '메뉴 닫기');
});
$$('#mobile-nav a').forEach(link => link.addEventListener('click', () => {
  $('#mobile-nav').hidden = true;
  $('#menu-toggle').setAttribute('aria-expanded', 'false');
  $('#menu-toggle').setAttribute('aria-label', '메뉴 열기');
}));
document.addEventListener('click', event => {
  if (!event.target.closest('#theme-panel, #theme-toggle')) closeTheme();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!$('#theme-panel').hidden) closeTheme(true);
    if (!$('#mobile-nav').hidden) {
      $('#mobile-nav').hidden = true;
      $('#menu-toggle').setAttribute('aria-expanded', 'false');
      $('#menu-toggle').setAttribute('aria-label', '메뉴 열기');
      $('#menu-toggle').focus();
    }
  }
});

function filteredProjects() {
  const query = state.query.toLocaleLowerCase('ko');
  return projects.filter(project => {
    const trackMatch = state.track === 'all' || project.track === state.track;
    const kindMatch = state.track !== 'personal' || state.kind === 'all' || project.kind === state.kind;
    const subjectMatch = state.track !== 'learning' || state.subject === 'all' || project.subject === state.subject;
    const text = [project.title, project.shortTitle, project.subtitle, project.summary, project.repository, project.subject, kindNames[project.kind], categoryNames[project.category], trackNames[project.track], ...project.tags].join(' ').toLocaleLowerCase('ko');
    return trackMatch && kindMatch && subjectMatch && (!query || text.includes(query));
  });
}

function renderArchive() {
  const results = filteredProjects();
  const visible = state.expanded || state.query ? results : results.slice(0, 6);
  $('#project-grid').innerHTML = visible.map((project, index) => `<button class="archive-card" data-project="${escape(project.id)}" data-track="${escape(project.track)}" data-kind="${escape(project.kind || '')}" data-subject="${escape(project.subject || '')}" style="--item-index:${Math.min(index, 6)}">${project.image ? `<img class="archive-thumbnail" src="./assets/${escape(project.image)}" alt="${escape(project.imageAlt || project.title + ' 개발 화면')}" loading="lazy" width="640" height="360">${project.imageKind === 'illustration' ? '<span class="archive-image-label">소개 이미지</span>' : ''}` : ''}<div><span class="archive-category">${escape(projectLabel(project))}</span><h3>${escape(project.title)}</h3>${project.lifecycle?.needsConfirmation ? '<span class="confirmation-badge">진행 확인 필요</span>' : ''}${project.development ? `<span class="phase-badge">${escape(project.development.label)}</span>` : ''}<p>${escape(project.summary)}</p></div><span class="archive-arrow" aria-hidden="true">↗</span><div class="archive-tags">${project.tags.slice(0, 4).map(tag => `<span>${escape(tag)}</span>`).join('')}</div></button>`).join('');
  $('#personal-kinds').hidden = state.track !== 'personal';
  $('#subject-filter').hidden = state.track !== 'learning';
  const detail = state.track === 'personal' && state.kind !== 'all' ? kindNames[state.kind] : state.track === 'learning' && state.subject !== 'all' ? state.subject : '';
  const label = [trackNames[state.track], detail].filter(Boolean).join(' · ');
  $('#group-description').textContent = trackDescriptions[state.track];
  $('#result-count').textContent = `${label} ${results.length}개${visible.length < results.length ? ` 중 ${visible.length}개 표시` : ''}`;
  $('#archive-empty').hidden = results.length > 0;
  $('#show-more').hidden = visible.length >= results.length;
  $('#show-more').innerHTML = `${label} ${results.length}개 모두 보기 <span aria-hidden="true">＋</span>`;
}

function resetRefinements() {
  state.kind = 'all'; state.subject = 'all';
  $('#subject-select').value = 'all';
  $$('[data-kind-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.kindFilter === 'all')));
}

$$('[data-filter]').forEach(button => button.addEventListener('click', () => {
  state.track = button.dataset.filter;
  state.expanded = false;
  resetRefinements();
  $$('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderArchive();
}));
$$('[data-kind-filter]').forEach(button => button.addEventListener('click', () => {
  state.kind = button.dataset.kindFilter; state.expanded = false;
  $$('[data-kind-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderArchive();
}));
$('#subject-select').addEventListener('change', event => {
  state.subject = event.target.value; state.expanded = false; renderArchive();
});
$('#project-search').addEventListener('input', event => {
  state.query = event.target.value.trim();
  state.expanded = false;
  renderArchive();
});
$('#show-more').addEventListener('click', () => { state.expanded = true; renderArchive(); });
$('#reset-search').addEventListener('click', () => {
  state.track = 'all'; state.query = ''; state.expanded = false;
  resetRefinements();
  $('#project-search').value = '';
  $$('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === 'all')));
  renderArchive();
  $('#project-search').focus();
});

function renderProject(project) {
  const list = (title, values) => values.length ? `<section><h3>${escape(title)}</h3><ul>${values.map(item => `<li>${escape(item)}</li>`).join('')}</ul></section>` : '';
  const isLearning = project.track === 'learning';
  const progress = project.development ? `<section class="scope-note"><h3>개발 현황 · ${escape(project.development.label)}</h3><p>${escape(project.development.reason)}</p><p>진행 범위 확인: ${escape(profile.collectedOn)}</p></section>` : '';
  const previous = project.previousAttempts.length ? `<section><h3>이전에 시도한 작업</h3>${project.previousAttempts.map(attempt => `<h4>${escape(attempt.title)} · ${escape(attempt.label)}</h4><p>${escape(attempt.reason)}</p>${attempt.url && !project.private ? `<div class="evidence-links">${external(attempt.url, '보류 기록 확인')}</div>` : ''}`).join('')}</section>` : '';
  const life = project.lifecycle || {};
  const isIdea = life.state === 'idea';
  const needsConfirmation = life.needsConfirmation || !lifecycleNames[life.state] || life.state === 'unknown';
  const currentStage = needsConfirmation ? 'unknown' : life.state;
  const lifecycle = `<section class="lifecycle-detail" data-stage="${escape(currentStage)}"><h3><span class="status-dot" data-stage="${escape(currentStage)}" aria-hidden="true"></span>${escape(lifecycleNames[currentStage])}</h3>${needsConfirmation && life.state && life.state !== 'unknown' ? `<p><strong>마지막 확인 단계</strong> · ${escape(lifecycleNames[life.state] || life.state)}</p>` : ''}<p>${escape(life.reason || '현재 진행 단계를 확인할 기록이 충분하지 않습니다.')}</p>${needsConfirmation && life.confirmationQuestion ? `<p class="confirmation-question"><strong>확인할 내용</strong><br>${escape(life.confirmationQuestion)}</p>` : ''}${life.next ? `<p><strong>다음 단계</strong> · ${escape(life.next)}</p>` : ''}<p class="lifecycle-meta">${escape((life.sourceLabels || []).join(' · ') || '작업 기록')} · ${escape(life.checkedOn || profile.collectedOn)}</p></section>`;
  const gallery = project.gallery?.length ? `<div class="detail-gallery">${project.gallery.map(shot => `<figure><a href="./assets/${escape(shot.src)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(shot.alt || project.title)} 원본 화면 보기"><img src="./assets/${escape(shot.src)}" alt="${escape(shot.alt || project.title)}" loading="lazy"></a>${shot.caption ? `<figcaption>${escape(shot.caption)}</figcaption>` : ''}</figure>`).join('')}</div>` : '';
  const repositoryActivity = project.repositoryActivity || {};
  const hasCurrentRepository = repositoryVisibility(project) !== 'local';
  const pushDate = repositoryPushDate(project);
  const repositoryFacts = hasCurrentRepository ? `<section class="repository-facts"><h3>GitHub 확인</h3><p class="repository-visibility-label">${project.private ? '비공개 저장소' : '공개 저장소'}</p><dl><div><dt>최근 푸시</dt><dd>${pushDate ? `<time datetime="${escape(repositoryActivity.lastPushedAt)}">${escape(pushDate.replaceAll('-', '.'))}</time> <span>(한국 시간)</span>` : '확인되지 않음'}</dd></div><div><dt>최근 코드 변경</dt><dd>${repositoryActivity.lastCodeChange ? `<time datetime="${escape(repositoryActivity.lastCodeChange)}">${escape(repositoryActivity.lastCodeChange.replaceAll('-', '.'))}</time>` : '확인되지 않음'}</dd></div></dl><p>${escape(repositoryActivity.summary || '저장소 활동의 구체적인 변경 범위는 추가 확인이 필요합니다.')}</p>${repositoryActivity.checkedOn ? `<p class="repository-checked">확인일 ${escape(repositoryActivity.checkedOn.replaceAll('-', '.'))}</p>` : ''}</section>` : '';
  const ideaOrigin = project.ideaOrigin && !isIdea ? `<section class="idea-origin"><h3>처음의 아이디어</h3><p class="idea-origin-meta">Google Docs · ${escape(project.ideaOrigin.section)}</p><p>${escape(project.ideaOrigin.summary)}</p>${project.ideaOrigin.checkedOn ? `<p class="idea-origin-meta">문서 확인일 ${escape(project.ideaOrigin.checkedOn.replaceAll('-', '.'))}</p>` : ''}</section>` : '';
  return `<header class="detail-header"><p class="detail-status">${escape(projectLabel(project))} · ${project.year}</p><h2 id="dialog-title">${escape(project.title)}</h2><p>${escape(project.subtitle)}</p><div class="detail-tags">${project.tags.map(tag => `<span>${escape(tag)}</span>`).join('')}</div></header>
    ${gallery || (project.image ? `<figure class="detail-image"><img src="./assets/${escape(project.image)}" alt="${escape(project.imageAlt)}"></figure>` : '')}
    <div class="detail-body"><div class="detail-quicklinks">${project.repoUrl && !project.private ? `<a class="button secondary" href="${escape(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub에서 보기 <span aria-hidden="true">↗</span></a>` : ''}${project.live ? `<a class="button primary" href="${escape(project.live)}" target="_blank" rel="noopener noreferrer">서비스 열기 <span aria-hidden="true">↗</span></a>` : ''}<button class="button secondary" data-reflect-project="${escape(project.id)}">이 작업 회고하기 <span aria-hidden="true">＋</span></button></div>
    ${lifecycle}
    ${repositoryFacts}
    ${ideaOrigin}
    <section><h3>${isIdea ? '아이디어의 핵심' : isLearning ? '학습 목표와 주제' : '어떤 문제를 다뤘나요?'}</h3><p>${escape(project.problem)}</p></section><section><h3>${isIdea ? '기획 범위' : isLearning ? '실습과 원본 범위' : '역할과 작업 범위'}</h3><p>${escape(project.role)}</p></section>
    ${progress}${list(isIdea ? '구상한 내용' : isLearning ? '학습·실습한 내용' : '한 일', project.activities)}${list(isIdea ? '남긴 기획' : isLearning ? '실습 결과' : '남은 결과', project.results)}${list(isIdea ? '검증할 질문' : isLearning ? '익힌 개념과 개선할 점' : '배움으로 이어지는 주제', project.learning)}${previous}
    <section><h3>기록의 근거</h3>${project.private ? '<p>비공개 작업 기록을 확인해 공개 가능한 구현 범위만 정리했습니다.</p>' : project.evidence.length || project.commitsUrl ? `<div class="evidence-links">${project.evidence.map(item => external(item.url, item.label)).join('')}${project.commitsUrl ? external(project.commitsUrl, '커밋 기록') : ''}</div>` : `<p>${escape((life.sourceLabels || []).join(' · ') || '작업 기록')}에서 확인한 활동 요약입니다. 공개 원문 링크가 없는 기록은 확인 범위에 구분했습니다.</p>`}</section>
    <section class="scope-note"><h3>확인 범위</h3><p>${escape(project.scope)}</p></section></div>`;
}

function openProject(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  activeProject = id;
  const dialog = $('#project-dialog');
  $('#project-detail').innerHTML = renderProject(project);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

document.addEventListener('click', event => {
  const projectButton = event.target.closest('[data-project]');
  if (projectButton) openProject(projectButton.dataset.project);
  const closeButton = event.target.closest('[data-close-dialog]');
  if (closeButton) closeButton.closest('dialog').close();
  const reflectionButton = event.target.closest('[data-reflect-project]');
  if (reflectionButton) {
    $('#project-dialog').close();
    openReflection(reflectionButton.dataset.reflectProject);
  }
});
$$('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
}));

$('#timeline').innerHTML = activity.map(moment => `<article class="timeline-item reveal"><span class="timeline-month">${escape(moment.month)}월</span><div class="timeline-body"><h3>${escape(moment.title)}</h3><p>${escape(moment.text)}</p><div class="timeline-projects">${moment.projectIds.map(id => { const project = projects.find(item => item.id === id); return `<button data-project="${escape(id)}">${escape(project.shortTitle)} <span aria-hidden="true">↗</span></button>`; }).join('')}</div><small>${escape(moment.source)}</small></div></article>`).join('');

$('#learning-list').innerHTML = learning.map(entry => `<button class="learning-item reveal" data-learning="${escape(entry.id)}"><span class="learning-category">${escape(entry.category)}</span><div><h3>${escape(entry.title)}</h3><p>${escape(entry.summary)}</p></div><span class="archive-arrow" aria-hidden="true">↗</span></button>`).join('');
$$('[data-learning]').forEach(button => button.addEventListener('click', () => {
  const entry = learning.find(item => item.id === button.dataset.learning);
  $('#learning-detail').innerHTML = `<article class="learning-detail"><p class="eyebrow">${escape(entry.category)}</p><h2 id="learning-dialog-title">${escape(entry.title)}</h2><p>${escape(entry.body)}</p><p class="source-reference">${escape(entry.reference)}</p><button class="button secondary" id="related-project">관련 작업 살펴보기 <span aria-hidden="true">↗</span></button></article>`;
  $('#related-project').addEventListener('click', () => { $('#learning-dialog').close(); openProject(entry.projectId); });
  $('#learning-dialog').showModal();
}));

function validNote(note) {
  return note && typeof note === 'object' && typeof note.id === 'string' && typeof note.projectId === 'string' && typeof note.activity === 'string' && typeof note.feeling === 'string' && typeof note.learning === 'string' && typeof note.createdAt === 'string' && !Number.isNaN(Date.parse(note.createdAt));
}

try {
  const raw = localStorage.getItem(noteKey);
  const parsed = raw ? JSON.parse(raw) : [];
  if (!Array.isArray(parsed) || !parsed.every(validNote)) throw new Error('invalid notes');
  notes = parsed;
} catch {
  notesReadable = false;
  toast('개인 회고 저장소를 읽지 못했어요. 기존 저장값을 덮어쓰지 않습니다.');
}

function koreanDate(iso) {
  return new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeZone: 'Asia/Seoul' }).format(new Date(iso));
}

function renderNotes() {
  const container = $('#saved-reflections');
  if (!notes.length) { container.innerHTML = ''; return; }
  container.innerHTML = `<div class="notes-heading"><h3>이 브라우저의 개인 회고 ${notes.length}개</h3><div class="note-actions"><button id="export-notes">Markdown 내보내기 ↗</button></div></div>` + [...notes].reverse().map(note => {
    const project = projects.find(item => item.id === note.projectId);
    return `<article class="note-card"><header><p>${escape(project?.shortTitle || '그 밖의 활동')} · ${escape(koreanDate(note.createdAt))}</p><button data-delete-note="${escape(note.id)}">삭제</button></header><h4>${escape(note.activity)}</h4><dl><dt>어려움과 느낀 점</dt><dd>${escape(note.feeling)}</dd>${note.learning ? `<dt>배운 점과 다음 시도</dt><dd>${escape(note.learning)}</dd>` : ''}</dl></article>`;
  }).join('');
  $('#export-notes').addEventListener('click', exportNotes);
  container.querySelectorAll('[data-delete-note]').forEach(button => button.addEventListener('click', () => {
    const remaining = notes.filter(note => note.id !== button.dataset.deleteNote);
    try { localStorage.setItem(noteKey, JSON.stringify(remaining)); notes = remaining; renderNotes(); toast('이 회고를 삭제했어요.'); } catch { toast('삭제하지 못했어요. 기존 회고는 유지됩니다.'); }
  }));
}

function download(content, filename, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url; link.download = filename; document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportNotes() {
  const markdown = '# 최윤서 · 작업 회고\n\n' + notes.map(note => {
    const project = projects.find(item => item.id === note.projectId);
    return `## ${note.activity}\n\n- 작업: ${project?.title || '그 밖의 활동'}\n- 기록일: ${koreanDate(note.createdAt)}\n\n### 어려움과 느낀 점\n\n${note.feeling}\n\n### 배운 점과 다음 시도\n\n${note.learning || '(미작성)'}\n`;
  }).join('\n');
  download(markdown, 'yoonseo-reflections.md', 'text/markdown;charset=utf-8');
}

$('#reflection-project').innerHTML = projects.map(project => `<option value="${escape(project.id)}">${escape(project.title)}</option>`).join('') + '<option value="other">그 밖의 활동</option>';

function openReflection(projectId) {
  if (projectId) $('#reflection-project').value = projectId;
  $('#reflection-error').hidden = true;
  $('#reflection-dialog').showModal();
}

$('#write-reflection').addEventListener('click', () => openReflection(activeProject));
$('#reflection-form').addEventListener('submit', event => {
  event.preventDefault();
  const error = $('#reflection-error');
  if (!notesReadable) {
    error.textContent = '브라우저 저장소를 읽을 수 없어 저장을 중단했어요. 입력 내용은 지우지 않았습니다.';
    error.hidden = false; return;
  }
  const form = new FormData(event.currentTarget);
  const record = { id: crypto.randomUUID(), projectId: form.get('projectId'), activity: String(form.get('activity')).trim(), feeling: String(form.get('feeling')).trim(), learning: String(form.get('learning')).trim(), createdAt: new Date().toISOString() };
  if (!record.activity || !record.feeling) { error.textContent = '작업 내용과 느낀 점을 입력해 주세요.'; error.hidden = false; return; }
  const next = [...notes, record];
  try { localStorage.setItem(noteKey, JSON.stringify(next)); } catch { error.textContent = '브라우저에 저장하지 못했어요. 입력 내용을 복사해 별도로 보관해 주세요.'; error.hidden = false; return; }
  notes = next;
  renderNotes();
  $('#reflection-dialog').close();
  event.currentTarget.reset();
  toast('이 브라우저에 회고를 저장했어요.');
});

$('#copy-email').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(profile.email); toast('이메일 주소를 복사했어요.'); } catch { toast(`이메일: ${profile.email}`); }
});

$('#project-count').textContent = profile.projectCount;
$('#repo-count').textContent = profile.repoCount;
const subjects = [...new Set(projects.filter(project => project.track === 'learning').map(project => project.subject))].sort((a, b) => a.localeCompare(b, 'ko'));
$('#subject-select').innerHTML = '<option value="all">전체 과목</option>' + subjects.map(subject => `<option value="${escape(subject)}">${escape(subject)} (${projects.filter(project => project.subject === subject).length})</option>`).join('');
$$('[data-kind-count]').forEach(element => {
  element.textContent = projects.filter(project => project.track === 'personal' && (element.dataset.kindCount === 'all' || project.kind === element.dataset.kindCount)).length;
});
const auditEntries = projects.flatMap(project => [
  ...(project.development ? [{ projectId: project.id, title: project.title, ...project.development }] : []),
  ...project.previousAttempts.map(attempt => ({ projectId: project.id, ...attempt }))
]);
$('#audit-count').textContent = `${auditEntries.length}건`;
$('#development-items').innerHTML = auditEntries.map(entry => `<article class="audit-item"><div><span class="phase-badge">${escape(entry.label)}</span><h3>${escape(entry.title)}</h3><p>${escape(entry.reason)}</p></div><button class="text-link" data-project="${escape(entry.projectId)}">상세 확인 <span aria-hidden="true">↗</span></button></article>`).join('');
$$('[data-track-count]').forEach(element => {
  element.textContent = element.dataset.trackCount === 'all' ? projects.length : projects.filter(project => project.track === element.dataset.trackCount).length;
});
renderArchive();
renderNotes();
const boardApi = initBoard({ projects, profile, ideaNotes });
loadBoardState();

async function loadBoardState() {
  let published = null;
  try { const response = await fetch('./board-state.json', { cache: 'no-store' }); if (response.ok) published = await response.json(); } catch {}
  let next = published;
  let draft = null;
  try { draft = JSON.parse(localStorage.getItem('yoonseo-board-draft') || 'null'); } catch {}
  if (draft?.saved && draft.state?.updatedAt && (!published?.updatedAt || draft.state.updatedAt > published.updatedAt)) next = draft.state;
  else if (draft?.saved) { try { localStorage.removeItem('yoonseo-board-draft'); } catch {} }
  if (next && boardApi) boardApi.setState(next);
  let owner = false;
  try { owner = Boolean(localStorage.getItem('yoonseo-board-token')); } catch {}
  const wantsEdit = new URLSearchParams(location.search).has('edit');
  if (owner || wantsEdit) {
    const button = $('#board-edit');
    button.hidden = false;
    const start = async () => { const { startEditor } = await import('./board-editor.js'); await startEditor(boardApi, { toast }); };
    button.addEventListener('click', start);
    if (wantsEdit) start();
  }
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -25px 0px' });
  $$('.reveal').forEach(element => { element.classList.add('motion-ready'); observer.observe(element); });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) { $$('.reveal').forEach(element => element.classList.add('is-visible')); observer.disconnect(); }
  });
}

if ('IntersectionObserver' in window) {
  const navigationObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$('.desktop-nav a, #mobile-nav a').forEach(link => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -45% 0px', threshold: 0 });
  $$('main > section[id]').forEach(section => navigationObserver.observe(section));
}

const route = new URLSearchParams(location.search).get('project');
if (route) openProject(route);
