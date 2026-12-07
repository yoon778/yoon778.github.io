// 프로젝트 보드 소유자 편집. 방문자는 이 파일을 받지 않습니다(편집을 켤 때만 불러옴).
// 저장 방식: 소유자의 GitHub 토큰으로 이 저장소의 dist/board-state.json을 커밋 → GitHub Pages가 다시 배포.
const repo = 'yoon778/yoon778.github.io';
const path = 'dist/board-state.json';
const tokenKey = 'yoonseo-board-token';
const draftKey = 'yoonseo-board-draft';
const api = `https://api.github.com/repos/${repo}`;
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const readToken = () => { try { return localStorage.getItem(tokenKey) || ''; } catch { return ''; } };
const headers = token => ({ Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' });
const toBase64 = text => { const bytes = new TextEncoder().encode(text); let binary = ''; bytes.forEach(byte => { binary += String.fromCharCode(byte); }); return btoa(binary); };

export function readDraft() {
  try { const draft = JSON.parse(localStorage.getItem(draftKey) || 'null'); return draft && draft.state ? draft : null; } catch { return null; }
}
const writeDraft = (state, saved) => { try { localStorage.setItem(draftKey, JSON.stringify({ state, saved, at: new Date().toISOString() })); } catch {} };
const clearDraft = () => { try { localStorage.removeItem(draftKey); } catch {} };

async function verify(token) {
  const response = await fetch(api, { headers: headers(token) });
  if (!response.ok) throw new Error(response.status === 401 ? '토큰이 맞지 않거나 만료됐어요.' : `저장소를 확인하지 못했어요 (${response.status}).`);
  const data = await response.json();
  if (!data.permissions?.push) throw new Error('이 토큰에는 저장소 쓰기 권한이 없어요. Contents: Read and write 권한이 필요해요.');
}

async function save(token, state) {
  const body = JSON.stringify({ ...state, updatedAt: new Date().toISOString() }, null, 2) + '\n';
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const current = await fetch(`${api}/contents/${path}?ref=main`, { headers: headers(token), cache: 'no-store' });
    const sha = current.ok ? (await current.json()).sha : undefined;
    const response = await fetch(`${api}/contents/${path}`, { method: 'PUT', headers: headers(token), body: JSON.stringify({ message: 'board: 프로젝트 보드 편집 (웹)', content: toBase64(body), sha, branch: 'main' }) });
    if (response.ok) return JSON.parse(body);
    if (response.status !== 409 && response.status !== 422) throw new Error(`저장하지 못했어요 (${response.status}).`);
  }
  throw new Error('다른 변경과 겹쳐 저장하지 못했어요. 새로고침 후 다시 시도해 주세요.');
}

function cardDialog() {
  let dialog = document.querySelector('#board-card-dialog');
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.id = 'board-card-dialog';
  dialog.className = 'reflection-dialog';
  dialog.setAttribute('aria-labelledby', 'board-card-title');
  dialog.innerHTML = `<button class="dialog-close" data-close-dialog aria-label="닫기">×</button><form method="dialog" id="board-card-form"><h2 id="board-card-title">카드 추가</h2><p class="form-note">보드에 바로 보이는 카드예요. 저장을 눌러야 방문자에게도 반영돼요.</p><label for="board-card-name">이름</label><input id="board-card-name" name="title" maxlength="80" required placeholder="예: 새 Roblox 게임"><label for="board-card-summary">한 줄 설명</label><textarea id="board-card-summary" name="summary" rows="2" maxlength="240" placeholder="무엇을 만들고 있는지"></textarea><label for="board-card-kind">분야</label><select id="board-card-kind" name="kind"><option value="game">게임</option><option value="web">웹</option><option value="app">앱</option><option value="experiment">실험</option></select><label for="board-card-link">링크 (선택)</label><input id="board-card-link" name="link" type="url" placeholder="https://"><button type="submit" class="button primary">확인</button></form>`;
  document.body.append(dialog);
  dialog.addEventListener('click', event => { if (event.target.closest('[data-close-dialog]')) dialog.close(); });
  return dialog;
}

function askCard(initial = {}) {
  const dialog = cardDialog();
  const form = dialog.querySelector('form');
  form.reset();
  dialog.querySelector('#board-card-title').textContent = initial.id ? '카드 수정' : '카드 추가';
  for (const key of ['title', 'summary', 'kind', 'link']) if (initial[key]) form.elements[key].value = initial[key];
  dialog.showModal();
  return new Promise(resolve => {
    const done = event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const link = String(data.link || '').trim();
      if (link && !link.startsWith('https://')) { form.elements.link.setCustomValidity('https:// 로 시작하는 주소만 쓸 수 있어요.'); form.reportValidity(); return; }
      form.elements.link.setCustomValidity('');
      cleanup(); dialog.close();
      resolve({ title: String(data.title).trim(), summary: String(data.summary || '').trim(), kind: data.kind, link });
    };
    const cancel = () => { cleanup(); resolve(null); };
    const cleanup = () => { form.removeEventListener('submit', done); dialog.removeEventListener('close', cancel); };
    form.addEventListener('submit', done);
    dialog.addEventListener('close', cancel, { once: true });
  });
}

export async function startEditor(board, { toast }) {
  let token = readToken();
  if (!token) {
    token = (prompt('보드 편집용 GitHub 토큰을 붙여넣어 주세요.\n(yoon778.github.io 저장소의 Contents 읽기·쓰기 권한만 있는 fine-grained 토큰)') || '').trim();
    if (!token) return;
  }
  try { await verify(token); } catch (error) {
    try { localStorage.removeItem(tokenKey); } catch {}
    toast(error.message); return;
  }
  try { localStorage.setItem(tokenKey, token); } catch {}

  const original = JSON.stringify(board.state);
  let dirty = false;
  const bar = document.createElement('div');
  bar.className = 'board-edit-bar';
  bar.innerHTML = `<p><strong>편집 모드</strong> <span id="board-edit-status">변경 없음</span></p><div><button type="button" class="button secondary" data-bar="cancel">되돌리기</button><button type="button" class="button primary" data-bar="save">저장</button><button type="button" class="button secondary" data-bar="exit">나가기</button><button type="button" class="text-link" data-bar="logout">토큰 지우기</button></div>`;
  document.querySelector('#studio .studio-shell').prepend(bar);
  const status = bar.querySelector('#board-edit-status');
  const mark = state => { dirty = JSON.stringify(state) !== original; status.textContent = dirty ? '저장하지 않은 변경 있음' : '변경 없음'; if (dirty) writeDraft(state, false); };
  const leave = () => { bar.remove(); board.exit(); window.removeEventListener('beforeunload', guard); };
  const guard = event => { if (dirty) { event.preventDefault(); event.returnValue = ''; } };
  window.addEventListener('beforeunload', guard);

  board.enter({
    onChange: mark,
    async onAddCard(stage) {
      const fields = await askCard();
      if (fields) board.addCard({ id: `custom-${Date.now().toString(36)}`, state: stage, createdAt: new Date().toISOString().slice(0, 10), ...fields });
    },
    async onEditCard(card) {
      const fields = await askCard(card);
      if (fields) board.updateCard(card.id, fields);
    }
  });

  bar.addEventListener('click', async event => {
    const action = event.target.closest('[data-bar]')?.dataset.bar;
    if (action === 'save') {
      const button = event.target.closest('button');
      button.disabled = true; status.textContent = '저장 중…';
      try {
        const saved = await save(token, board.state);
        writeDraft(saved, true);
        dirty = false;
        status.textContent = '저장됨 · 1~2분 뒤 모든 방문자에게 보여요';
        toast('저장했어요. GitHub Pages 배포가 끝나면 방문자 화면에도 반영돼요.');
      } catch (error) { status.textContent = '저장 실패'; toast(error.message); }
      button.disabled = false;
    }
    if (action === 'cancel') { board.setState(JSON.parse(original)); clearDraft(); dirty = false; status.textContent = '변경 없음'; }
    if (action === 'exit') { if (!dirty || confirm('저장하지 않은 변경이 있어요. 그래도 나갈까요?')) leave(); }
    if (action === 'logout') { try { localStorage.removeItem(tokenKey); } catch {} toast('이 브라우저에서 토큰을 지웠어요.'); leave(); }
  });
}

export const hasToken = () => Boolean(readToken());
export { escape };
