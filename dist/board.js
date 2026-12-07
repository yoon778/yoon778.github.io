export const lifecycleNames = { active: '작업중', idea: '아이디어', done: '작업완료', paused: '보류', dropped: '포기', unknown: '진행 확인 필요' };
const descriptions = {
  idea: '아직 구현 전인 생각과 계획',
  active: '구현하고 검증하며 다듬는 중',
  done: '명시한 범위의 결과물 완성',
  paused: '잠시 멈추고 다음을 기다리는 작업',
  dropped: '중단을 결정한 시도와 그 이유',
  unknown: '마지막 기록은 있지만 현재 단계는 추가 확인이 필요한 작업'
};
const emptyMessages = {
  idea: '확인된 아이디어 단계의 작업이 없습니다.',
  active: '이 조건에 맞는 진행 중 작업이 없습니다.',
  done: '이 조건에서 완료로 확인된 작업이 없습니다.',
  paused: '이 조건에서 보류로 확인된 작업이 없습니다.',
  dropped: '포기로 확인된 작업이 없습니다. 오래된 기록도 임의로 옮기지 않았습니다.',
  unknown: '이 조건에서 추가 확인이 필요한 작업은 없습니다.'
};
const kindLabels = { game: '게임', web: '웹', app: '앱', learning: '학습', experiment: '실험' };
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const kinds = project => project.track === 'learning' ? 'learning' : project.track === 'experiment' ? 'experiment' : project.kind || project.category;
const visibilityLabels = { public: '공개 저장소', private: '비공개 저장소', local: '로컬 기록' };
export const repositoryVisibility = project => project.currentRepositoryAvailable && project.repository ? (project.private ? 'private' : 'public') : 'local';
export function repositoryPushDate(project) {
  if (repositoryVisibility(project) === 'local' || !project.repositoryActivity?.lastPushedAt) return '';
  const date = new Date(project.repositoryActivity.lastPushedAt);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

export const boardStages = ['active', 'idea', 'done', 'paused', 'dropped'];
export const emptyBoardState = () => ({ version: 1, updatedAt: null, order: {}, states: {}, custom: [], hidden: [] });
export function normalizeBoardState(raw) {
  const base = emptyBoardState();
  if (!raw || typeof raw !== 'object' || raw.version !== 1) return base;
  const order = {};
  for (const stage of boardStages) if (Array.isArray(raw.order?.[stage])) order[stage] = raw.order[stage].filter(id => typeof id === 'string');
  const states = {};
  for (const [id, stage] of Object.entries(raw.states || {})) if (boardStages.includes(stage)) states[id] = stage;
  const custom = (Array.isArray(raw.custom) ? raw.custom : []).filter(card => card && typeof card.id === 'string' && card.id.startsWith('custom-') && typeof card.title === 'string' && boardStages.includes(card.state)).map(card => ({ id: card.id, title: card.title.slice(0, 80), summary: String(card.summary || '').slice(0, 240), link: /^https:\/\//.test(card.link || '') ? card.link : '', kind: ['game', 'web', 'app', 'experiment'].includes(card.kind) ? card.kind : 'game', state: card.state, createdAt: String(card.createdAt || '') }));
  const hidden = (Array.isArray(raw.hidden) ? raw.hidden : []).filter(id => typeof id === 'string');
  return { version: 1, updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : null, order, states, custom, hidden };
}

export function initBoard({ projects, profile, ideaNotes = [], boardState = emptyBoardState() }) {
  const root = document.querySelector('#studio');
  if (!root) return;
  const $ = selector => root.querySelector(selector);
  const state = { status: 'all', kind: 'all', subject: 'all', visibility: 'all', query: '', expanded: new Set() };
  const statuses = Object.keys(lifecycleNames);
  let board = normalizeBoardState(boardState);
  const customProject = card => ({ id: card.id, custom: true, title: card.title, shortTitle: card.title, summary: card.summary, link: card.link, kind: card.kind, track: card.kind === 'experiment' ? 'experiment' : 'personal', tags: [], lifecycle: { state: card.state, lastActivity: (card.createdAt || '').slice(0, 10) } });
  const stageOf = project => board.states[project.id] || (project.lifecycle?.needsConfirmation ? 'unknown' : statuses.includes(project.lifecycle?.state) ? project.lifecycle.state : 'unknown');
  const dateLabel = value => String(value || '').replaceAll('-', '.');
  const dateOf = project => project.custom || repositoryVisibility(project) === 'local' ? project.lifecycle?.lastActivity || '' : repositoryPushDate(project);
  const rank = project => { const list = board.order[stageOf(project)] || []; const index = list.indexOf(project.id); return index < 0 ? Infinity : index; };
  let allProjects = [];
  const rebuild = () => {
    allProjects = [...projects.filter(project => !board.hidden.includes(project.id)), ...board.custom.map(customProject)]
      .sort((a, b) => rank(a) - rank(b) || dateOf(b).localeCompare(dateOf(a)) || a.title.localeCompare(b.title, 'ko'));
  };
  rebuild();
  const editor = { active: false, hooks: null };
  $('#board-updated').textContent = dateLabel(profile.collectedOn);
  document.querySelector('#hero-updated').textContent = dateLabel(profile.collectedOn);
  const subjects = [...new Set(projects.filter(project => project.track === 'learning').map(project => project.subject).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ko'));
  $('#board-subject').innerHTML += subjects.map(subject => `<option value="${escape(subject)}">${escape(subject)}</option>`).join('');
  if (ideaNotes.length) {
    $('#idea-notes').hidden = false;
    $('#idea-notes-summary').textContent = `문서에서 정리한 아이디어 ${ideaNotes.length}개`;
    $('#idea-notes-list').innerHTML = ideaNotes.map(note => {
      const project = projects.find(item => item.id === note.projectId);
      const stage = project ? stageOf(project) : 'unknown';
      return `<article class="idea-note" data-idea-note="${escape(note.id)}"><p class="idea-note-section">${escape(note.section)}</p><h4>${project ? `<button type="button" data-project="${escape(project.id)}">${escape(note.title)}</button>` : escape(note.title)}</h4><span class="idea-note-status"><span class="status-dot" data-stage="${stage}" aria-hidden="true"></span>${project ? `현재 ${lifecycleNames[stage]}` : '연결 확인 필요'}</span><p class="idea-note-summary">${escape(note.summary)}</p>${!project ? `<p class="idea-note-confirmation">${escape(note.confirmationQuestion || '기존 작업과 같은 기획인지 확인 필요')}</p>` : ''}</article>`;
    }).join('');
  }

  function filterByContent(project) {
    const query = state.query.toLocaleLowerCase('ko');
    const text = [project.title, project.shortTitle, project.summary, project.updatedSummary, project.subject, project.lifecycle?.reason, ...(project.tags || [])].join(' ').toLocaleLowerCase('ko');
    return (state.kind === 'all' || kinds(project) === state.kind)
      && (state.kind !== 'learning' || state.subject === 'all' || project.subject === state.subject)
      && (state.visibility === 'all' || repositoryVisibility(project) === state.visibility)
      && (!query || text.includes(query));
  }

  function customCard(project) {
    const kindLabel = kindLabels[project.kind] || '';
    const inner = `<span class="board-card-top"><span>${escape(kindLabel)}</span>${project.link ? '<span aria-hidden="true">↗</span>' : ''}</span><h4>${escape(project.title)}</h4>${project.summary ? `<p>${escape(project.summary)}</p>` : ''}<span class="board-card-bottom"><span>직접 추가한 카드</span>${project.lifecycle.lastActivity ? `<time class="repository-date">${escape(dateLabel(project.lifecycle.lastActivity))}</time>` : ''}</span>`;
    return project.link ? `<a class="board-card is-custom" href="${escape(project.link)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<article class="board-card is-custom">${inner}</article>`;
  }

  function editCard(project) {
    const stage = stageOf(project);
    const options = boardStages.map(value => `<option value="${value}"${value === stage ? ' selected' : ''}>${lifecycleNames[value]}</option>`).join('');
    return `<article class="board-card is-editing${project.custom ? ' is-custom' : ''}" draggable="true" data-edit-id="${escape(project.id)}"><span class="drag-handle" aria-hidden="true">⠿</span><span class="board-card-top"><span>${escape(project.custom ? '직접 추가' : (kindLabels[kinds(project)] || ''))}</span></span><h4>${escape(project.title)}</h4>${project.custom && project.summary ? `<p>${escape(project.summary)}</p>` : ''}<div class="edit-tools"><button type="button" data-edit-move="-1" aria-label="${escape(project.title)} 위로">↑</button><button type="button" data-edit-move="1" aria-label="${escape(project.title)} 아래로">↓</button><label class="sr-only" for="stage-${escape(project.id)}">상태</label><select id="stage-${escape(project.id)}" data-edit-stage>${options}</select>${project.custom ? '<button type="button" data-edit-change>수정</button><button type="button" data-edit-remove>삭제</button>' : '<button type="button" data-edit-hide>숨기기</button>'}</div></article>`;
  }

  function card(project) {
    if (editor.active) return editCard(project);
    if (project.custom) return customCard(project);
    const life = project.lifecycle || {};
    const category = [kindLabels[kinds(project)], project.track === 'team' ? '팀 작업' : '', project.subject].filter(Boolean).join(' · ');
    const sourceLabels = (life.sourceLabels || []).join(' + ');
    const preview = project.image || project.gallery?.[0]?.src;
    const visibility = repositoryVisibility(project);
    const visibilityLabel = visibility === 'local' && life.state === 'idea' ? '아이디어 문서' : visibilityLabels[visibility];
    const date = dateOf(project);
    return `<button type="button" class="board-card" data-project="${escape(project.id)}" aria-label="${escape(project.title)} 상세 보기">${preview ? `<span class="board-card-image"><img src="./assets/${escape(preview)}" alt="${escape(project.imageAlt || project.gallery?.[0]?.alt || project.title + (project.imageKind === 'illustration' ? ' 소개 이미지' : ' 개발 화면'))}" loading="lazy" width="480" height="270">${project.imageKind === 'illustration' ? '<span class="image-kind-label">소개 이미지</span>' : ''}</span>` : ''}<span class="board-card-top"><span>${escape(category)}</span><span aria-hidden="true">↗</span></span><h4>${escape(project.title)}</h4><span class="board-badges"><span class="repository-badge" data-visibility="${visibility}">${visibilityLabel}</span>${project.course ? '<span class="course-badge">수업 프로젝트</span>' : ''}</span>${stageOf(project) === 'unknown' ? '<span class="confirmation-badge">진행 확인 필요</span>' : ''}<p>${escape(project.updatedSummary || project.summary)}</p><span class="board-card-tags">${(project.tags || []).slice(0, 2).map(tag => `<span>${escape(tag)}</span>`).join('')}</span><span class="board-card-bottom"><span>${escape(sourceLabels || '작업 기록')}</span>${date ? `<time class="repository-date" datetime="${escape(visibility === 'local' ? date : project.repositoryActivity.lastPushedAt)}">${visibility === 'local' ? '기록' : '푸시'} ${escape(dateLabel(date))}</time>` : visibility !== 'local' ? '<span class="repository-date">푸시일 미확인</span>' : ''}</span></button>`;
  }

  function render() {
    root.classList.toggle('is-board-editing', editor.active);
    if (editor.active) return renderEditing();
    const matching = allProjects.filter(filterByContent);
    const results = matching.filter(project => state.status === 'all' || stageOf(project) === state.status);
    const groups = state.status === 'all' ? statuses.filter(stage => stage !== 'unknown' || matching.some(project => stageOf(project) === stage)) : [state.status];
    $('#board-status-filters').innerHTML = [['all', '전체'], ...Object.entries(lifecycleNames)].filter(([value]) => value !== 'unknown' || matching.some(project => stageOf(project) === 'unknown')).map(([value, label]) => {
      const count = value === 'all' ? matching.length : matching.filter(project => stageOf(project) === value).length;
      return `<button type="button" data-board-status="${value}" aria-pressed="${value === state.status}">${value !== 'all' ? `<span class="status-dot" data-stage="${value}" aria-hidden="true"></span>` : ''}${label}<span class="board-filter-count">${count}</span></button>`;
    }).join('');
    const board = $('#project-board');
    board.dataset.view = state.status === 'all' ? 'all' : 'single';
    board.innerHTML = groups.map(stage => {
      const items = results.filter(project => stageOf(project) === stage);
      const expanded = state.expanded.has(stage);
      const visible = expanded ? items : items.slice(0, 3);
      return `<section class="board-column" data-stage="${stage}" aria-labelledby="board-heading-${stage}"><header class="board-column-heading"><h3 id="board-heading-${stage}"><span class="status-dot" data-stage="${stage}" aria-hidden="true"></span>${lifecycleNames[stage]}<span>${items.length}</span></h3><p>${descriptions[stage]}</p></header><div class="board-card-list">${visible.map(card).join('') || `<div class="board-column-empty"><span aria-hidden="true">○</span><p>${emptyMessages[stage]}</p></div>`}</div>${items.length > 3 ? `<button type="button" class="board-more" data-board-expand="${stage}" aria-expanded="${expanded}">${expanded ? '접기' : `${items.length - 3}개 더 보기`} <span aria-hidden="true">${expanded ? '−' : '＋'}</span></button>` : ''}</section>`;
    }).join('');
    $('#board-result').textContent = `${results.length}개 작업${state.kind !== 'all' ? ` · ${kindLabels[state.kind]}` : ''}${state.visibility !== 'all' ? ` · ${visibilityLabels[state.visibility]}` : ''}${state.status !== 'all' ? ` · ${lifecycleNames[state.status]}` : ''}${state.query ? ' · 검색 결과' : ''}`;
    $('#board-empty').hidden = results.length > 0 || (state.kind === 'all' && state.visibility === 'all' && !state.query && state.status === 'all');
    $('#board-subject-wrap').hidden = state.kind !== 'learning';
    root.querySelectorAll('[data-board-kind]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.boardKind === state.kind)));
  }

  function renderEditing() {
    const boardElement = $('#project-board');
    boardElement.dataset.view = 'all';
    boardElement.innerHTML = boardStages.map(stage => {
      const items = allProjects.filter(project => stageOf(project) === stage);
      return `<section class="board-column" data-stage="${stage}" data-drop-stage="${stage}" aria-labelledby="board-heading-${stage}"><header class="board-column-heading"><h3 id="board-heading-${stage}"><span class="status-dot" data-stage="${stage}" aria-hidden="true"></span>${lifecycleNames[stage]}<span>${items.length}</span></h3></header><button type="button" class="board-add" data-edit-add="${stage}">＋ 카드 추가</button><div class="board-card-list">${items.map(card).join('')}</div></section>`;
    }).join('');
    const hidden = projects.filter(project => board.hidden.includes(project.id));
    $('#board-result').innerHTML = hidden.length ? `숨긴 카드 ${hidden.length}개: ${hidden.map(project => `<button type="button" class="unhide" data-edit-unhide="${escape(project.id)}">${escape(project.shortTitle || project.title)} 되돌리기</button>`).join(' ')}` : '편집 모드 · 카드를 끌어서 옮기거나 ↑↓로 순서를 바꿔요';
    $('#board-empty').hidden = true;
  }

  // 편집 모드에서 쓰는 조작. 실제 저장은 board-editor.js가 담당.
  const columnIds = stage => allProjects.filter(project => stageOf(project) === stage).map(project => project.id);
  const syncOrder = () => { for (const stage of boardStages) board.order[stage] = columnIds(stage); };
  const setStage = (id, stage) => {
    const custom = board.custom.find(item => item.id === id);
    if (custom) custom.state = stage;
    else { const original = projects.find(project => project.id === id); if (original && original.lifecycle?.state === stage && !original.lifecycle?.needsConfirmation) delete board.states[id]; else board.states[id] = stage; }
  };
  const changed = () => { rebuild(); render(); editor.hooks?.onChange?.(board); };
  function moveCard(id, stage, beforeId) {
    const from = stageOf(allProjects.find(project => project.id === id));
    syncOrder();
    board.order[from] = board.order[from].filter(item => item !== id);
    setStage(id, stage);
    const list = (board.order[stage] || []).filter(item => item !== id);
    const index = beforeId ? list.indexOf(beforeId) : -1;
    list.splice(index < 0 ? list.length : index, 0, id);
    board.order[stage] = list;
    changed();
  }
  const api = {
    get state() { return board; },
    setState(next) { board = normalizeBoardState(next); changed(); },
    enter(hooks) { editor.active = true; editor.hooks = hooks; Object.assign(state, { status: 'all', kind: 'all', subject: 'all', visibility: 'all', query: '' }); render(); },
    exit() { editor.active = false; editor.hooks = null; $('#board-result').textContent = ''; rebuild(); render(); },
    addCard(card) { board.custom.push(card); syncOrder(); board.order[card.state] = [card.id, ...(board.order[card.state] || []).filter(id => id !== card.id)]; changed(); },
    updateCard(id, fields) { Object.assign(board.custom.find(item => item.id === id) || {}, fields); changed(); }
  };

  let dragging = null;
  root.addEventListener('dragstart', event => {
    const item = event.target.closest?.('[data-edit-id]');
    if (!editor.active || !item) return;
    dragging = item.dataset.editId;
    item.classList.add('is-dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', dragging);
  });
  root.addEventListener('dragend', () => { dragging = null; root.querySelectorAll('.is-dragging, .drop-before, .drop-target').forEach(element => element.classList.remove('is-dragging', 'drop-before', 'drop-target')); });
  root.addEventListener('dragover', event => {
    if (!dragging) return;
    const column = event.target.closest('[data-drop-stage]');
    if (!column) return;
    event.preventDefault();
    root.querySelectorAll('.drop-before, .drop-target').forEach(element => element.classList.remove('drop-before', 'drop-target'));
    const before = [...column.querySelectorAll('[data-edit-id]:not(.is-dragging)')].find(element => event.clientY < element.getBoundingClientRect().top + element.offsetHeight / 2);
    if (before) before.classList.add('drop-before'); else column.classList.add('drop-target');
  });
  root.addEventListener('drop', event => {
    if (!dragging) return;
    const column = event.target.closest('[data-drop-stage]');
    if (!column) return;
    event.preventDefault();
    const before = [...column.querySelectorAll('[data-edit-id]:not(.is-dragging)')].find(element => event.clientY < element.getBoundingClientRect().top + element.offsetHeight / 2);
    const id = dragging;
    dragging = null;
    moveCard(id, column.dataset.dropStage, before?.dataset.editId);
  });
  root.addEventListener('change', event => {
    const select = event.target.closest('[data-edit-stage]');
    if (editor.active && select) moveCard(select.closest('[data-edit-id]').dataset.editId, select.value);
  });
  root.addEventListener('click', event => {
    if (!editor.active) return;
    const item = event.target.closest('[data-edit-id]');
    const id = item?.dataset.editId;
    const move = event.target.closest('[data-edit-move]');
    if (move && id) {
      const stage = stageOf(allProjects.find(project => project.id === id));
      syncOrder();
      const list = board.order[stage];
      const index = list.indexOf(id);
      const target = index + Number(move.dataset.editMove);
      if (target >= 0 && target < list.length) { [list[index], list[target]] = [list[target], list[index]]; changed(); root.querySelector(`[data-edit-id="${CSS.escape(id)}"] [data-edit-move="${move.dataset.editMove}"]`)?.focus(); }
    }
    if (event.target.closest('[data-edit-hide]') && id) { board.hidden.push(id); changed(); }
    const unhide = event.target.closest('[data-edit-unhide]');
    if (unhide) { board.hidden = board.hidden.filter(item => item !== unhide.dataset.editUnhide); changed(); }
    if (event.target.closest('[data-edit-remove]') && id) { board.custom = board.custom.filter(card => card.id !== id); changed(); }
    if (event.target.closest('[data-edit-change]') && id) editor.hooks?.onEditCard?.(board.custom.find(card => card.id === id));
    const add = event.target.closest('[data-edit-add]');
    if (add) editor.hooks?.onAddCard?.(add.dataset.editAdd);
  });

  root.addEventListener('click', event => {
    if (editor.active) return;
    const status = event.target.closest('[data-board-status]');
    const kind = event.target.closest('[data-board-kind]');
    const more = event.target.closest('[data-board-expand]');
    if (status) {
      state.status = status.dataset.boardStatus;
      render();
      root.querySelector(`[data-board-status="${state.status}"]`).focus({ preventScroll: true });
    }
    if (kind) {
      state.kind = kind.dataset.boardKind;
      state.subject = 'all';
      $('#board-subject').value = 'all';
      state.expanded.clear();
      render();
    }
    if (more) {
      const key = more.dataset.boardExpand;
      state.expanded.has(key) ? state.expanded.delete(key) : state.expanded.add(key);
      render();
      root.querySelector(`[data-board-expand="${key}"]`).focus({ preventScroll: true });
    }
  });
  $('#board-search').addEventListener('input', event => {
    state.query = event.target.value.trim();
    state.expanded.clear();
    render();
  });
  $('#board-subject').addEventListener('change', event => {
    state.subject = event.target.value;
    state.expanded.clear();
    render();
  });
  $('#board-visibility').addEventListener('change', event => {
    state.visibility = event.target.value;
    state.expanded.clear();
    render();
  });
  $('#board-reset').addEventListener('click', () => {
    Object.assign(state, { status: 'all', kind: 'all', subject: 'all', visibility: 'all', query: '' });
    state.expanded.clear();
    $('#board-search').value = '';
    $('#board-subject').value = 'all';
    $('#board-visibility').value = 'all';
    render();
    $('#board-search').focus();
  });
  render();
  return api;
}
