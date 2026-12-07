# 최윤서 포트폴리오

게임, 웹·앱, 실험을 소개하는 빌드 없는 정적 웹사이트입니다. 운영 주소: https://yoon778.github.io/

```powershell
npm start      # http://127.0.0.1:4317
npm run check  # 데이터·링크·개인정보·문법 검사
```

## 구조

- 화면·스타일·동작: `dist/index.html`, `dist/styles.css`, `dist/app.js`, `dist/board.js`
- 프로젝트·배움·타임라인 데이터: `dist/data.js`
- 프로젝트 보드의 소유자 편집 상태: `dist/board-state.json`, 편집 화면: `dist/board-editor.js`
- 화면 출처: [SOURCES.md](SOURCES.md)

## 수록 기준 (2026-12-07)

- 공개·비공개 GitHub 저장소 중 직접 만든 프로젝트만 수록. 비공개 저장소는 공개 가능한 요약과 역할만 표시하고 저장소 링크는 넣지 않음
- 수업 실습·DRILL·과목 저장소는 제외. 수업에서 만든 게임 3개(고백은 세이브 로드가 없다, 나가도 되나요?, Dead Route)는 `course` 필드로 "수업 프로젝트" 배지 표시
- 활동 34개, 분류 저장소 15개(공개 6·비공개 9)

## 프로젝트 보드 편집 (소유자 전용)

방문자는 읽기만 하고, 소유자만 노션처럼 카드를 추가하고 끌어서 옮길 수 있습니다.

1. GitHub → Settings → Developer settings → Fine-grained tokens에서 토큰 생성. Repository access는 `yoon778.github.io` 하나, Permissions는 Contents: Read and write만
2. `https://yoon778.github.io/?edit` 접속 후 토큰 붙여넣기 (그 브라우저에만 저장, 이후 보드 위에 "보드 편집" 버튼 표시)
3. 카드 끌어 옮기기, ↑↓ 순서 변경, 상태 바꾸기, 카드 추가·수정·삭제, 자동 카드 숨기기 → 저장
4. 저장하면 `dist/board-state.json`이 main에 커밋되고 GitHub Pages가 1~2분 안에 다시 배포

`board-state.json`은 `order`(칸별 카드 순서), `states`(자동 카드의 상태 덮어쓰기), `custom`(직접 추가한 카드), `hidden`(숨긴 카드)을 담습니다. 주간 업데이트는 이 파일의 순서와 직접 추가한 카드를 그대로 두고, 새 프로젝트만 `data.js`에 추가합니다.

## 주간 업데이트

매주 월요일(한국 시간) GitHub 활동과 프로젝트 대화를 확인해 `data.js`의 최근 푸시·상태·타임라인과 프로필 README를 갱신합니다.

## 배포

`main`에 push하면 GitHub Actions(`.github/workflows/pages.yml`)가 `npm run check` 후 `dist/`를 GitHub Pages에 배포합니다.
