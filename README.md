# 최윤서 포트폴리오

게임, 웹·앱, 학습과 실험을 소개하는 빌드 없는 정적 웹사이트입니다. Node.js 외 별도 의존성 없이 로컬에서 실행할 수 있습니다.

```powershell
npm start
```

브라우저에서 http://127.0.0.1:4317 접속

```powershell
npm run check
```

- 화면·스타일·동작: `dist/index.html`, `dist/styles.css`, `dist/app.js`
- 편집 가능한 프로젝트·학습·활동 데이터: `dist/data.js`
- 자료 확인일: 2026-10-23
- GitHub 저장소 19개 중 프로필 저장소 1개를 제외한 프로젝트·수업 18개와 로컬 활동 3개 포함
- 프로젝트 상세에서 개인 역할, 원문 근거, 로컬 후속 버전과 확인 범위 표시
- 회고는 현재 브라우저의 localStorage에만 저장하며 Markdown으로 내보내기 지원. 계정 동기화와 사이트 공개 글 자동 반영은 없음
- 개인 정보는 확인한 이름, GitHub, 업무용 이메일만 표시. 학교·전공·지원 직무는 확정 후 추가 가능

`scripts/research.mjs`는 인증된 GitHub CLI로 읽기 전용 자료를 `.local/`에 수집합니다. `scripts/prepare-data.mjs`는 수집 자료와 검토한 설명으로 `dist/data.js`를 다시 생성하므로 직접 편집한 데이터가 있으면 실행 전 비교해야 합니다. 새로운 프로젝트의 결과·개인 감정은 수동 검토 후 추가합니다.

화면 출처는 [SOURCES.md](SOURCES.md) 참조
