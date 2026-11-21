// 공개·비공개 GitHub 및 아이디어 문서를 대조한 포트폴리오 스냅샷.
export const profile = {
  "name": "최윤서",
  "english": "Yoonseo Choi",
  "github": "https://github.com/yoon778",
  "email": "choiyoonseo@tukorea.ac.kr",
  "repoCount": 19,
  "projectCount": 43,
  "collectedOn": "2026-11-21",
  "publicRepoCount": 7,
  "privateRepoCount": 12,
  "totalRepoCount": 23,
  "excludedCourseRepoCount": 3
};
export const projects = [
  {
    "id": "no-save-love",
    "repository": "26_WinAPI_No_Save_Love_Project",
    "title": "고백은 세이브 로드가 없다",
    "shortTitle": "No Save Love",
    "category": "game",
    "status": "팀 과제 결과물",
    "subtitle": "선택과 플레이가 이야기가 되는 게임",
    "summary": "다섯 미니게임의 결과와 인물 선택이 일곱 엔딩으로 이어지는 Win32 비주얼노벨.",
    "tags": [
      "C++20",
      "Win32 API",
      "GDI / GDI+"
    ],
    "image": "schoolrun.webp",
    "imageAlt": "등교길 미니게임의 점프와 장애물 플레이 화면",
    "problem": "서로 다른 조작의 미니게임과 대화, 선택, 능력치가 하나의 플레이 흐름으로 이어져야 했습니다.",
    "role": "2인 팀 프로젝트. 크레딧에 명시된 역할은 시나리오, 공동 프로그래밍, 등교길, 유혹피하기입니다.",
    "activities": [
      "분기 시나리오와 인물별 대화 흐름 구성",
      "등교길의 점프·장애물·충돌과 유혹피하기 구현",
      "팀 공동 작업으로 미니게임과 능력치·엔딩 흐름 연결"
    ],
    "results": [
      "다섯 미니게임과 7개 엔딩을 연결한 플레이 구조",
      "4회차 × 3인, 12개 분기 대사 묶음",
      "2026-10-19까지 개화 공연의 조작·튜토리얼 개선 기록"
    ],
    "learning": [
      "상태에 따른 입력 분배와 지연된 장면 전환",
      "프레임 시간, 충돌 판정, 게임 루프의 연결",
      "팀 역할과 공통 시스템 기여 범위의 명확한 구분"
    ],
    "evidence": [
      {
        "label": "팀 역할과 크레딧",
        "url": "https://github.com/yoon778/26_WinAPI_No_Save_Love_Project/blob/main/docs/CREDITS.md"
      },
      {
        "label": "게임 구조와 실행 방법",
        "url": "https://github.com/yoon778/26_WinAPI_No_Save_Love_Project/blob/main/README.md"
      }
    ],
    "scope": "2인 팀의 결과물과 최윤서의 담당을 구분합니다. 11월 7일 변경은 기존 배포 실행 파일 삭제 기록이며 신규 기능이나 현재 다운로드 가능한 실행본을 뜻하지 않습니다.",
    "track": "team",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/26_WinAPI_No_Save_Love_Project",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-11-07",
    "commitsUrl": "https://github.com/yoon778/26_WinAPI_No_Save_Love_Project/commits/main",
    "lifecycle": {
      "state": "done",
      "reason": "미니게임과 엔딩을 연결한 팀 과제 결과물을 완성한 범위입니다. 이후 조작·튜토리얼 수정 이력은 별도로 보존합니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub"
      ],
      "next": "현재 코드의 실행 안내와 개인 기여 사례 보완",
      "lastActivity": "2026-11-07"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "schoolrun.webp",
        "alt": "등교길 미니게임의 점프와 장애물 플레이 화면",
        "caption": "등교길 미니게임 · 기존 발표·튜토리얼 캡처"
      }
    ],
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-11-07T14:47:50Z",
      "lastCodeChange": "2026-10-20",
      "checkedOn": "2026-11-21",
      "recency": "stale",
      "summary": "WinAPI 팀 게임. 최신 11월 커밋은 기존 배포 EXE 삭제 기록이며 기능 코드는 10월 미니게임 개선"
    }
  },
  {
    "id": "giteukhae",
    "repository": "giteukhae",
    "title": "기특해",
    "shortTitle": "기특해",
    "category": "app",
    "status": "토스 출시 · 후속 개선",
    "subtitle": "작은 성취를 다시 꺼내 보는 칭찬일기",
    "summary": "오늘 잘한 일 한 줄에 동물 친구가 칭찬 도장을 찍어주는 Apps in Toss 미니앱.",
    "tags": [
      "React",
      "TypeScript",
      "Apps in Toss"
    ],
    "image": "giteukhae.webp",
    "imageAlt": "기특해의 오늘 기록과 동물 칭찬 도장 화면",
    "live": "https://minion.toss.im/Bw9g6nEe",
    "problem": "긴 일기의 부담을 줄이고, 쉽게 잊히는 작은 성취를 다시 돌아볼 이유를 만들고자 한 서비스입니다.",
    "role": "개인 계정 저장소에서 기획과 구현 기록 확인. 세부 역할과 협업 방식은 소개 문구에서 추가 보완할 항목입니다.",
    "activities": [
      "한 줄 기록·동물별 칭찬·달력 회고 구성",
      "저장·복구·동물 해금과 추억 카드 연결",
      "Apps in Toss 출시와 서버 AI 연결",
      "로컬 후속 작업에서 부정 표현의 고정 칭찬과 저장·재시도 처리 보완"
    ],
    "results": [
      "토스 출시 링크와 동작 가능한 미니앱",
      "기기 저장 복원과 서버 응답 검증",
      "AI 응답 후속 개선의 로컬 빌드·화면 확인 기록"
    ],
    "learning": [
      "AI 응답의 형식 검사와 실패 시 대체 처리",
      "기기 저장 데이터의 복구 가능성과 호환성",
      "기능 구현에서 플랫폼 출시까지 이어지는 흐름"
    ],
    "evidence": [
      {
        "label": "핵심 구현과 출시 안내",
        "url": "https://github.com/yoon778/giteukhae/blob/main/README.md"
      },
      {
        "label": "앱인토스 출시 절차",
        "url": "https://github.com/yoon778/giteukhae/blob/main/docs/RELEASE.md"
      }
    ],
    "scope": "출시는 GitHub 안내와 토스 링크로 확인했습니다. 10월 20일 로컬 AI 응답 개선은 Vercel·AIT 반영을 확인하지 않았습니다. 기존 화면과 최신 로컬 수정은 다를 수 있습니다.",
    "track": "personal",
    "kind": "app",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/giteukhae",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": "https://github.com/yoon778/giteukhae/commits/main",
    "lifecycle": {
      "state": "done",
      "reason": "앱인토스 출시 완료를 기준으로 분류합니다. 최신 AI 응답 수정은 로컬 검수까지이며 운영 반영은 별도입니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "Codex"
      ],
      "next": "로컬 AI 응답 개선의 운영 반영 여부 확인",
      "lastActivity": "2026-10-28"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "giteukhae.webp",
        "alt": "기특해의 오늘 기록과 동물 칭찬 도장 화면",
        "caption": "기특해 UI · 기존 공개 소개 화면 · 최신 수정 반영 여부 별도"
      }
    ],
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:46Z",
      "lastCodeChange": "2026-09-12",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "앱인토스 칭찬 일기. 원격 마지막 기능 변경은 AI 응답 대기 처리, 이후 문서만 변경. 로컬 출시 후 개선과 배포 여부는 별도"
    }
  },
  {
    "id": "mal-sai",
    "repository": "mal-sai",
    "title": "말사이",
    "shortTitle": "말사이",
    "category": "app",
    "status": "토스 출시 · 후속 심사",
    "subtitle": "대화하고, 돌아보고, 다시 시도하는 경험",
    "summary": "캐릭터와 직접 대화를 연습하고, 실제 답장을 근거로 복기하는 AI 대화 앱.",
    "tags": [
      "JavaScript",
      "Node.js",
      "SQLite",
      "OpenAI API"
    ],
    "image": "mal-sai.webp",
    "imageAlt": "말사이 로컬 체험 모드의 상황과 대화 화면",
    "problem": "답장을 대신 만드는 기능을 넘어, 사용자가 직접 답하고 구체적인 행동을 복기할 수 있는 연습 흐름이 필요했습니다.",
    "role": "저장소의 기획·구현·검증 기록을 정리했습니다. 개인별 세부 기여율은 별도 기록이 없습니다.",
    "activities": [
      "상황 선택·대화·복기·재도전 흐름 구성",
      "상대·코칭 역할을 나누고 피드백 근거 검사",
      "암호화 기록 복원과 사용자별 조회 구현",
      "토스 출시 후 새 버전·로고·소개글 검토 접수"
    ],
    "results": [
      "11월 13일 확인 기록에 토스 출시 버전 존재",
      "후속 앱 버전과 소개 정보의 검토 접수",
      "대화 근거 검사와 기록 복원 구현"
    ],
    "learning": [
      "그럴듯한 응답과 검증 가능한 피드백의 차이",
      "배경 대화와 실제 사용자 답장의 근거 분리",
      "외부 AI 없이 재현 가능한 검사와 체험 흐름"
    ],
    "evidence": [
      {
        "label": "구현 포인트와 검증 범위",
        "url": "https://github.com/yoon778/mal-sai/blob/main/README.md"
      },
      {
        "label": "구현 기록",
        "url": "https://github.com/yoon778/mal-sai/blob/main/docs/implementation-status.md"
      }
    ],
    "scope": "11월 13일 Codex 기록에서 토스 출시와 후속 심사를 확인했습니다. 이후 승인 상태는 재조회하지 않았습니다. GitHub와 대표 이미지는 이전 웹 프로토타입·로컬 체험 모드 자료입니다.",
    "track": "personal",
    "kind": "app",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/mal-sai",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": "https://github.com/yoon778/mal-sai/commits/main",
    "lifecycle": {
      "state": "done",
      "reason": "토스 실제 출시 버전을 확인한 기록이 있습니다. 후속 버전과 앱 정보는 11월 13일 기준 심사 중입니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "Codex"
      ],
      "next": "후속 버전 심사 결과와 출시 화면 갱신",
      "lastActivity": "2026-11-13"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "mal-sai.webp",
        "alt": "말사이 로컬 체험 모드의 상황과 대화 화면",
        "caption": "이전 로컬 체험 화면 · 최신 토스 출시 화면과 다를 수 있음"
      }
    ],
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:47Z",
      "lastCodeChange": "2026-09-10",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "원격 웹 프로토타입 마지막 코드는 9월 배포 보안 준비. 이후 토스 출시·후속 심사는 로컬/Codex 기록과 분리"
    }
  },
  {
    "id": "roundhouse",
    "repository": "roundhouse-roblox",
    "title": "ROUNDHOUSE",
    "shortTitle": "ROUNDHOUSE",
    "category": "game",
    "status": "개발 완료 · 후속 진행 보류",
    "subtitle": "판정은 서버에서, 손맛은 화면에서",
    "summary": "세 개의 링에서 대전과 연습을 즐기는 Roblox 아케이드 격투 프로토타입.",
    "tags": [
      "Luau",
      "Roblox Studio",
      "서버 전투"
    ],
    "image": "roundhouse.jpg",
    "imageAlt": "ROUNDHOUSE 로컬 Studio의 공용 광장과 세 링 화면",
    "problem": "타격의 반응성과 경기 규칙의 일관성을 함께 다루는 멀티플레이 구조가 필요했습니다.",
    "role": "GitHub v33의 구현 문서와 로컬 후속 검증 기록 확인. 이미지와 검증 기록은 각각 표시한 시점의 자료입니다.",
    "activities": [
      "서버 경기·피격 판정과 클라이언트 모션 분리",
      "세 링의 경기·재대전·로비 복귀 흐름 구성",
      "R15 보행·가드·필살기·복장과 접지 보정"
    ],
    "results": [
      "Studio 다중 클라이언트의 링별 경기·복귀 확인 기록",
      "v46에서 보행과 하단 공격의 발 접지 개선",
      "온라인 테스트 체험 생성 기록"
    ],
    "learning": [
      "서버 권한 판정과 클라이언트 피드백의 역할 분리",
      "절차적 모션과 카메라 반응의 연결",
      "여러 경기의 상태를 독립적으로 유지하는 구조"
    ],
    "evidence": [],
    "scope": "11월 1일 GitHub v46 기록 기준입니다. 대표 이미지는 이전 Studio 화면입니다. 인터넷 2인 대전과 클라우드 저장·재접속 성공은 확인하지 않았습니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-11-01",
    "commitsUrl": null,
    "lifecycle": {
      "state": "done",
      "reason": "11월 21일 본인이 개발을 끝냈으며 후속 진행은 잠시 미루고 있다고 확인했습니다. 개발 완료 범위이며 공개 출시 여부는 별도입니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "본인 확인"
      ],
      "next": "후속 진행 시점과 공개 범위 결정",
      "lastActivity": "2026-11-01",
      "confirmedOn": "2026-11-21"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "roundhouse.jpg",
        "alt": "ROUNDHOUSE 로컬 Studio의 공용 광장과 세 링 화면",
        "caption": "Roblox Studio 세 링 광장 · 이전 v28 개발 캡처"
      }
    ],
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-11-01T10:36:05Z",
      "lastCodeChange": "2026-11-01",
      "checkedOn": "2026-11-21",
      "recency": "stale",
      "summary": "최근 14일 코드 푸시는 없습니다. 11월 21일 본인이 개발 완료와 후속 진행 보류를 확인했습니다."
    }
  },
  {
    "id": "automoney",
    "repository": "AutoMoney",
    "title": "AutoMoney",
    "shortTitle": "AutoMoney",
    "category": "app",
    "status": "포기 · 이전 기록 보존",
    "subtitle": "알림이 거래 기록이 되기까지",
    "summary": "금융 알림을 파싱하고 중복을 판별해 거래·예산·월간 리포트로 연결하는 Android 가계부.",
    "tags": [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "Coroutines"
    ],
    "problem": "서로 다른 형식의 금융 알림을 기록으로 정리하고, 불확실한 결과는 사용자가 검토할 수 있어야 했습니다.",
    "role": "개인 저장소의 도메인 로직·Android 앱 구현과 협업 규칙 확인. UI와 로직 담당을 나눈 협업 기록이 있습니다.",
    "activities": [
      "금융·증권 알림 파서와 중복 판별·분류 규칙 구성",
      "낮은 신뢰도의 거래를 수정 대기함으로 분리",
      "Room 기록을 월간 리포트·예산 화면에 연결"
    ],
    "results": [
      "수동 기록·수정과 자동 알림 수집을 지원하는 MVP",
      "도메인 로직·저장소·Android 서비스·화면의 역할 분리",
      "월별 화면과 알림 이력의 지연 렌더링 개선 커밋"
    ],
    "learning": [
      "불확실한 자동화에 사용자 확인 단계를 넣는 설계",
      "비동기 데이터 흐름과 로컬 저장소 연결",
      "알림의 중복과 환불·정산 같은 예외 모델링"
    ],
    "evidence": [
      {
        "label": "확인된 기능과 코드 구조",
        "url": "https://github.com/yoon778/AutoMoney/blob/main/README.md"
      }
    ],
    "scope": "금융 알림을 처리하는 Android MVP입니다. 실기기 설치·기록 보존 검수 이력은 있으나 스토어 공개 출시 근거는 없습니다. GitHub의 최근 변경은 소개 문서 정리입니다.",
    "track": "personal",
    "kind": "app",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/AutoMoney",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": "https://github.com/yoon778/AutoMoney/commits/main",
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "Codex",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리",
      "lastActivity": "2026-10-28"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:49Z",
      "lastCodeChange": "2026-08-05",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "Android 가계부 MVP. 마지막 코드는 8월이며 README 업데이트로 개발 재개를 판단할 수 없음. 11/17 본인 포기 확인 유지"
    }
  },
  {
    "id": "fan-check",
    "repository": "fan-check",
    "title": "팬심 체크",
    "shortTitle": "팬심 체크",
    "category": "app",
    "status": "공개 서비스 · 개선 지속",
    "subtitle": "좋아하는 주제를 즐기는 또 하나의 방식",
    "summary": "주제와 난이도를 고르고 사진·단서로 풀어 보는 모바일 팬 퀴즈.",
    "tags": [
      "Next.js",
      "React",
      "TypeScript"
    ],
    "image": "fan-quiz.webp",
    "imageAlt": "팬심 체크의 모바일 4지선다 퀴즈 실제 로컬 화면",
    "live": "https://fansim-check.vercel.app/",
    "problem": "중복 없는 출제와 신뢰할 수 있는 문항 데이터, 저장·공유까지 이어지는 짧은 플레이가 필요했습니다.",
    "activities": [
      "주제·난이도별 문제은행과 출제 규칙 구성",
      "문항·정답·출처 검증과 결과 이미지 생성",
      "랜덤 20문항의 반복을 줄이고 공개 서비스에 반영"
    ],
    "results": [
      "공개 웹 서비스와 모바일 풀이 흐름",
      "11월 14일 공개 브라우저 연속 출제 검수 기록",
      "문제 풀이와 공유 결과의 역할 분리"
    ],
    "learning": [
      "콘텐츠 데이터 검사와 편집 검토의 역할",
      "모바일 플레이와 결과 공유 흐름",
      "운영 서비스·저장소·로컬 검증 버전의 구분"
    ],
    "evidence": [],
    "scope": "11월 14일 Codex 기록에서 공개 반영과 연속 출제를 확인했습니다. 주제 요청함은 외부 DB 비활성으로 조회 오류가 남아 있습니다. 대표 이미지는 10월 12일 로컬 화면입니다.",
    "track": "personal",
    "kind": "web",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": null,
    "lifecycle": {
      "state": "done",
      "reason": "공개 서비스 배포와 후속 출제 개선까지 확인한 범위입니다. 요청함 조회 오류는 남은 운영 과제로 구분합니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "Codex"
      ],
      "next": "주제 요청함의 외부 DB 연결·오류 안내 점검",
      "lastActivity": "2026-11-14"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "fan-quiz.webp",
        "alt": "팬심 체크의 모바일 4지선다 퀴즈 실제 로컬 화면",
        "caption": "로컬 모바일 화면 · 2026.10.12 · 현재 운영 버전과 다를 수 있음"
      }
    ],
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:52Z",
      "lastCodeChange": "2026-10-12",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "Next.js 팬심 퀴즈 웹. 원격 마지막 코드는 10/12 보존본이며 이후 README만 변경. 최신 운영 개선은 로컬/Codex 근거 필요"
    }
  },
  {
    "id": "coffee",
    "repository": "extra-shot-please",
    "branch": "yoon778/coffee-shop-simulator-prototype",
    "title": "Extra Shot, Please!",
    "shortTitle": "Extra Shot, Please!",
    "category": "game",
    "status": "첫 주문·픽업 개선 중",
    "subtitle": "한 잔의 커피에서 하루의 영업까지",
    "summary": "직접 도구를 잡고 커피를 만들며 주문·수령·정산으로 이어지는 Unity 카페 시뮬레이터.",
    "tags": [
      "Unity",
      "C#",
      "URP"
    ],
    "problem": "제조 도구의 상태와 주문·손님의 상태가 엇갈려도 영업 흐름을 회복할 수 있어야 했습니다.",
    "activities": [
      "직접 집기·배치·분쇄·탬핑·추출 구현",
      "주문·손님 수령·정산·저장 연결",
      "첫 플레이 검수로 개점 안내·제조 상호작용·태블릿 개선"
    ],
    "results": [
      "커피 세 종류와 하루 영업 흐름 구현",
      "픽업 예약 자원 소실 시 취소·복구 처리",
      "11월 개발 브랜치에 첫 주문·수령 안정화 반영"
    ],
    "learning": [
      "게임 오브젝트 수명과 주문 상태의 분리",
      "상호작용 중 예외 상황에서의 복구",
      "모델 교체 뒤 기존 게임 로직을 유지하는 연결"
    ],
    "evidence": [],
    "scope": "main의 초기 그레이박스와 후속 개발 브랜치를 구분합니다. 11월 14일 검수는 기존 실행본에 새 DLL을 적용한 범위이며 수정 후 하루 전체 수동 플레이는 미확인입니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": null,
    "lifecycle": {
      "state": "active",
      "reason": "최근 14일에 실제 코드 변경이 푸시되어 개발·실습 중으로 분류합니다. 푸시 시각과 구현 범위는 GitHub 확인 항목에서 구분합니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "Codex"
      ],
      "next": "처음 시작부터 하루 마감까지 수동 플레이 검수",
      "lastActivity": "2026-11-14"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-11-13T17:14:04Z",
      "lastCodeChange": "2026-11-14",
      "checkedOn": "2026-11-21",
      "recency": "recent_code",
      "summary": "최근 개발 브랜치의 주문·픽업 코드 변경 확인. 기본 브랜치보다 최신인 후속 작업입니다."
    }
  },
  {
    "id": "good-deeds",
    "repository": "seonhaengdong",
    "title": "선행동",
    "shortTitle": "선행동",
    "category": "app",
    "status": "웹 배포 결과물",
    "subtitle": "작은 실천이 나무와 숲으로 쌓이는 곳",
    "summary": "기본 비공개 실천 일지와 선택형 공개 나눔, 지역 숲을 연결한 웹 서비스.",
    "tags": [
      "JavaScript",
      "Supabase",
      "Cloudflare Pages"
    ],
    "live": "https://seonhaengdong.pages.dev/",
    "problem": "일상의 실천을 기록하되 공개 여부와 지역 집계 동의를 각각 선택할 수 있어야 했습니다.",
    "activities": [
      "실천 일지·달력·사진 자르기·백업 구성",
      "누적 실천일수 기반 나무와 지역 숲 표현",
      "Google 로그인·Supabase RLS·공개 나눔 흐름 구성"
    ],
    "results": [
      "공개 웹 링크와 2026-09-17 출시 검증 기록",
      "기록 공개와 집계 동의를 분리한 데이터 모델",
      "응원·신고·운영자 검토 흐름"
    ],
    "learning": [
      "사용자 데이터의 기본 비공개 설계",
      "인증·DB 권한 정책과 화면 동작의 연결",
      "기록을 시각적 성장으로 표현하는 방식"
    ],
    "evidence": [],
    "scope": "9월 17일 출시 검증 기록과 서비스 링크를 보존합니다. 이번 갱신에서 실제 로그인·운영 데이터를 다시 검증하지 않았습니다. 나무는 실천 기록의 표현이며 실제 식재 성과가 아닙니다.",
    "track": "personal",
    "kind": "web",
    "subject": null,
    "development": null,
    "previousAttempts": [
      {
        "title": "혜택줍",
        "label": "보류·보존",
        "reason": "선행동 README에 2026-09-10부터 개발을 보류한다고 명시했습니다. 탐색·보관함·로컬 실행 구현이 남아 있어 시작만 한 작업과 구분합니다."
      }
    ],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": null,
    "lifecycle": {
      "state": "done",
      "reason": "실천 일지·지역 숲·선택형 공개 나눔을 배포한 범위입니다. 10월 28일 GitHub 갱신은 소개 문서 정리입니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub"
      ],
      "next": "현재 로그인·기록 저장 흐름 재확인",
      "lastActivity": "2026-10-28"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:54Z",
      "lastCodeChange": "2026-09-17",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "선행동 웹 서비스 코드와 혜택줍 이력 공유. 마지막 코드는 9월 저장 반응·애니메이션. 선행동 배포 완료와 혜택줍 보류는 별도 상태"
    }
  },
  {
    "id": "friend-pet",
    "repository": "campus-survivors",
    "title": "친구고찌",
    "shortTitle": "친구고찌",
    "category": "game",
    "status": "기획 종료 · 원본 보존",
    "subtitle": "직접 만지고 반응을 보는 2D 놀이터",
    "summary": "사진 캐릭터를 움직이고 행동을 선택하면 표정·모션·소리로 반응하는 자유놀이 웹앱.",
    "tags": [
      "React",
      "TypeScript",
      "Canvas 2D",
      "Web Audio"
    ],
    "image": "friend-pet.jpg",
    "imageAlt": "친구고찌의 사진 없는 자체 데모 캐릭터 화면",
    "problem": "사진 교체와 저장 실패, 반복 입력 중에도 캐릭터 놀이가 일관되게 이어져야 했습니다.",
    "activities": [
      "직접 잡기와 다섯 행동의 반응 흐름 구성",
      "브라우저 사진 크롭·좌표 보정·IndexedDB 저장",
      "Web Audio 효과음과 모바일 도구함 구성"
    ],
    "results": [
      "GitHub의 2026-10-12 프로토타입과 자체 데모 화면",
      "로컬 후속 작업에서 말랑 2D 캐릭터와 로컬 사진 처리 구성",
      "저장 성공 후 화면을 교체하고 실패 시 기존 상태 보존"
    ],
    "learning": [
      "Pointer Events와 캐릭터 반응의 연결",
      "사진 데이터의 로컬 처리와 저장 호환성",
      "반복 입력에 따라 이전 행동을 대체하는 시간축"
    ],
    "evidence": [],
    "scope": "후속 로컬 README에서 다마고찌·친구 사진 게임을 종료된 기획으로 명시했습니다. 기존 소스와 사진 저장 영역은 보존하며 학점 서바이버와 분리합니다. 대표 이미지는 이전 자체 데모입니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": null,
    "historical": true,
    "lifecycle": {
      "state": "dropped",
      "reason": "후속 프로젝트 문서에 친구 사진 게임의 기획 종료가 명시되어 있습니다. 과거 구현과 저장 자료는 보존합니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "로컬 문서"
      ],
      "next": "종료 이력과 배운 점 정리"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "friend-pet.jpg",
        "alt": "친구고찌의 사진 없는 자체 데모 캐릭터 화면",
        "caption": "종료한 기획의 자체 데모 · 2026.10.12 · 실제 친구 사진 아님"
      }
    ],
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:55Z",
      "lastCodeChange": "2026-10-12",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "이 저장소는 학점 서바이버와 계보를 공유하지만 이 카드는 종료한 친구고찌 기록입니다. 저장소 활동으로 종료된 기획을 재개 처리하지 않습니다."
    }
  },
  {
    "id": "nbbang",
    "repository": "nbbang-battle",
    "title": "N빵배틀",
    "shortTitle": "N빵배틀",
    "category": "game",
    "status": "포기 · 이전 기록 보존",
    "subtitle": "한 대의 휴대폰으로 즐기는 식사비 게임",
    "summary": "한 대의 휴대폰에서 세 가지 짧은 게임을 번갈아 즐기고 식사비 분담액을 확인하는 게임.",
    "tags": [
      "React",
      "TypeScript",
      "PWA",
      "Vitest"
    ],
    "problem": "게임 전에 금액을 이해하고, 새로고침해도 여러 사람의 진행을 이어갈 수 있어야 했습니다.",
    "activities": [
      "참가자·금액 설정과 납부액 미리보기",
      "스타트 라이트·병뚜껑·5초 연타 연결",
      "동점 재대결·공동 순위·진행 복구 구성"
    ],
    "results": [
      "최신 로컬 문서의 미니게임 세 종류와 결과 흐름",
      "같은 코드의 모바일 PWA·Android 구성",
      "경기 시작 전 금액 확인과 순위 계산 분리"
    ],
    "learning": [
      "금액 계산의 예외와 사용자 사전 확인",
      "한 기기에서 이어가는 다인 플레이 상태",
      "PWA 캐시와 세션 복구"
    ],
    "evidence": [],
    "scope": "GitHub README는 스타트 라이트 한 종류, 최신 로컬 문서는 세 종류 기준입니다. 최신 구성의 공개 출시·실기기 검증은 이번 갱신에서 확인하지 않았습니다. 실제 결제·송금은 수행하지 않습니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": null,
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "로컬 문서",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:57Z",
      "lastCodeChange": "2026-08-19",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "원격 PWA 미니게임 마지막 코드는 8월. 로컬 3종 구성과 원격 시점 구분. 11/17 본인 포기 확인 유지"
    }
  },
  {
    "id": "run-art",
    "repository": "appintoss_runningapp",
    "title": "런아트",
    "shortTitle": "런아트",
    "category": "app",
    "status": "포기 · 이전 기록 보존",
    "subtitle": "달리는 길이 그림이 되는 실험",
    "summary": "도안과 최대 거리를 바탕으로 보행 가능한 러닝 경로를 찾는 토스 미니앱 실험.",
    "tags": [
      "React",
      "TypeScript",
      "Kakao 지도"
    ],
    "problem": "거리만 채우는 경로보다 도안의 모양과 보행 가능성을 함께 고려해야 했습니다.",
    "activities": [
      "하트·별·삼각형 도안의 경로 후보 탐색",
      "위치 권한·정확도·기기 방향 표시",
      "도안 품질 우선 선택과 대안 도안 구분"
    ],
    "results": [
      "최대 거리 3~15km 내 경로 요청 흐름",
      "샘플 코스 지도·아트 화면과 PNG 포스터 저장",
      "시작·끝점을 강제로 잇지 않는 경로 개선 커밋"
    ],
    "learning": [
      "거리 제약과 도형 품질의 절충",
      "위치·경로 API 실패에 대한 사용자 안내",
      "샘플 코스와 실제 활동 기록의 구분"
    ],
    "evidence": [],
    "scope": "이전 경로 탐색 프로토타입 기록을 보존합니다. 현재 GitHub에서 저장소를 확인할 수 없어 최신 소스·운영 상태는 재확인해야 합니다. 샘플 코스는 실제 완주 성과가 아닙니다.",
    "track": "personal",
    "kind": "app",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": null,
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리"
    },
    "currentRepositoryAvailable": false
  },
  {
    "id": "windows-study",
    "repository": "26_2_1_WindowProgramming",
    "title": "Windows 프로그래밍",
    "shortTitle": "Windows 프로그래밍",
    "category": "study",
    "status": "실습 결과물",
    "subtitle": "창과 메시지에서 게임 도구까지",
    "summary": "Win32 메시지·입력·GDI·대화상자를 익히고 맵 도구로 확장한 C++ 실습.",
    "tags": [
      "C++",
      "Win32 API",
      "GDI"
    ],
    "activities": [
      "키보드·마우스·타이머 메시지 실습",
      "대화상자와 자식 창·목록·버튼 구성",
      "연결된 맵과 발판·배경 선택 도구 실습"
    ],
    "results": [
      "날짜별 실습과 맵 도구 소스 보관"
    ],
    "learning": [
      "이벤트 기반 프로그램의 실행 흐름",
      "메시지·리소스·화면 갱신의 역할"
    ],
    "evidence": [],
    "scope": "수업 실습 모음입니다. 전체 예제의 빌드·실행을 이번 포트폴리오 작업에서 재검증하지 않았습니다.",
    "track": "learning",
    "kind": null,
    "subject": "Windows 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": null,
    "lifecycle": {
      "state": "done",
      "reason": "메시지·GDI·대화상자와 맵 도구를 구현한 과거 실습 산출물 기준입니다. 과목 전체 학습 종료를 뜻하지 않습니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub"
      ],
      "next": "실습에서 재사용한 패턴과 게임 연결 사례 정리",
      "lastActivity": "2026-10-14"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-10-14T00:28:36Z",
      "lastCodeChange": "2026-06-08",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "WinAPI 수업 실습. 마지막 코드 변경은 6월이며 10월 변경은 README만"
    }
  },
  {
    "id": "data-structures",
    "repository": "26_2_1_DataStructures",
    "title": "자료구조",
    "shortTitle": "자료구조",
    "category": "study",
    "status": "실습·회고 결과물",
    "subtitle": "자료를 다루는 방식부터 되돌리기까지",
    "summary": "배열·연결 리스트·이진 트리와 오목의 저장·되돌리기를 C++로 구현한 학습 기록.",
    "tags": [
      "C++",
      "연결 리스트",
      "BST"
    ],
    "activities": [
      "배열·환형 연결 리스트의 조회·삽입·삭제·정렬",
      "오목의 상태 저장과 스택 기반 Undo/Redo",
      "대용량 데이터 처리와 이진 트리 탐색"
    ],
    "results": [
      "실습 소스와 재사용 패턴을 Obsidian 회고로 정리",
      "환형 리스트 병합 정렬·균형 BST 구축 패턴 기록"
    ],
    "learning": [
      "자료구조의 불변식과 메모리 수명",
      "출력·캐시가 성능 측정에 미치는 영향",
      "스냅샷과 명령 기록 방식의 차이"
    ],
    "evidence": [],
    "scope": "코드 회고를 바탕으로 정리한 학습입니다. 성능 향상 배수나 모든 과제의 통과를 주장하지 않습니다.",
    "track": "learning",
    "kind": null,
    "subject": "자료구조",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": null,
    "lifecycle": {
      "state": "done",
      "reason": "연결 리스트·트리·저장·되돌리기 실습과 코드 회고 결과물을 정리한 범위입니다. 모든 과제의 평가 통과를 뜻하지 않습니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "로컬 문서"
      ],
      "next": "자료구조 선택 이유와 구현 개선점 정리",
      "lastActivity": "2026-10-14"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-10-14T00:28:32Z",
      "lastCodeChange": "2026-06-10",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "C++ 자료구조 수업 실습. 마지막 코드 변경은 6월이며 10월 변경은 README만"
    }
  },
  {
    "id": "graphics-study",
    "repository": "26_2_computer-graphics",
    "title": "컴퓨터그래픽스",
    "shortTitle": "컴퓨터그래픽스",
    "category": "study",
    "status": "학습 자료 · 최근 사용 뜸",
    "subtitle": "좌표 변환을 직접 그려 보며 익히기",
    "summary": "행렬과 좌표 변환을 OpenGL 실습·그네 구현·문제 풀이로 연결하는 학습 기록.",
    "tags": [
      "C++",
      "OpenGL",
      "행렬·좌표 변환"
    ],
    "activities": [
      "기초 행렬·좌표 계산과 OpenGL 실습",
      "실습 12~23 변환 함수 정리와 그네 구현",
      "기준점 확대·시험용 함수와 학습 웹 설명 보강"
    ],
    "results": [
      "좌표 변환을 재사용하는 실습 함수",
      "학습 웹 배포 및 수학 기호 설명 개선 기록",
      "그네와 기준점 확대의 구현·사용법 정리"
    ],
    "learning": [
      "수학 연산을 자료 표현과 연결",
      "독립 진입점과 과제별 빌드 구성"
    ],
    "evidence": [],
    "scope": "11월 4일 GitHub 실습과 Codex 학습 웹 기록 기준입니다. 수업 코드와 학습용 구현을 상용 렌더러 제작 성과로 확대하지 않습니다. 학습 웹 접근 권한은 별도입니다.",
    "track": "learning",
    "kind": null,
    "subject": "컴퓨터그래픽스",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-11-04",
    "commitsUrl": null,
    "lifecycle": {
      "state": "paused",
      "reason": "11월 21일 본인이 학습 자료를 최근 거의 사용하지 않는다고 확인해 보류로 분류했습니다. 학습 완료나 프로젝트 포기를 뜻하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "Codex",
        "본인 확인"
      ],
      "next": "필요한 과목 학습 때 자료 활용 재개",
      "lastActivity": "2026-11-04",
      "confirmedOn": "2026-11-21"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-11-04T02:48:05Z",
      "lastCodeChange": "2026-11-04",
      "checkedOn": "2026-11-21",
      "recency": "stale",
      "summary": "최근 14일 푸시는 없습니다. 11월 21일 본인이 학습 자료를 최근 거의 사용하지 않는다고 확인했습니다."
    }
  },
  {
    "id": "star-catcher",
    "repository": "26_2_2d-programming",
    "title": "별 받기",
    "shortTitle": "별 받기",
    "category": "study",
    "status": "포기 · 이전 기록 보존",
    "subtitle": "입력·진행·다시 시작을 연결한 첫 흐름",
    "summary": "바구니를 움직여 별 다섯 개를 받는 Python·pico2d 2D 게임.",
    "tags": [
      "Python",
      "pico2d"
    ],
    "activities": [
      "시작·이동·성공·재시작 상태 구성",
      "창 전환 시 일시정지 처리"
    ],
    "results": [
      "방향키로 조작하는 작은 2D 게임과 실행 환경 보관"
    ],
    "learning": [
      "입력 처리와 게임 상태 갱신",
      "포커스 변경 시 게임의 안전한 정지"
    ],
    "evidence": [],
    "track": "learning",
    "kind": null,
    "subject": "2D 게임 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": null,
    "scope": "저장소의 학습·구현 기록을 기준으로 정리했습니다. 이번 작업에서 원본 프로젝트의 전체 실행을 재검증한 것은 아닙니다. 현재 GitHub에서는 저장소를 확인하지 못해 이전 기록만 보존합니다.",
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리"
    },
    "currentRepositoryAvailable": false
  },
  {
    "id": "2d-course",
    "repository": "2DGP-2023184034",
    "title": "2D 게임 프로그래밍",
    "shortTitle": "2D 게임 프로그래밍",
    "category": "study",
    "status": "수업 포크 · 학습 중",
    "subtitle": "수업 예제를 따라 읽고 확장한 기록",
    "summary": "한국공학대학교 2D 게임 프로그래밍 수업 저장소를 포크한 학습 기록.",
    "tags": [
      "Python",
      "pico2d",
      "수업 포크"
    ],
    "activities": [
      "수업 예제·교수 코드와 개인 수정 범위 구분",
      "게임 루프·프레임 시간·애니메이션 실습",
      "LEC17 충돌·공 획득·발사·재획득과 좀비 표시 구현"
    ],
    "results": [
      "11월 16일까지 이어진 수업 실습·정리",
      "공 획득·재획득과 여러 좀비의 실행 확인 기록"
    ],
    "learning": [
      "기존 게임 코드의 구조 파악",
      "포크와 원본 저장소의 변경 이력 관리"
    ],
    "evidence": [
      {
        "label": "수업 원본",
        "url": "https://github.com/unreal-class/2026-2DGP"
      }
    ],
    "scope": "수업 원본에서 포크한 저장소입니다. 전체 코드나 원본 커밋을 개인의 독자적 구현 성과로 계산하지 않습니다.",
    "track": "learning",
    "kind": null,
    "subject": "2D 게임 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/2DGP-2023184034",
    "private": false,
    "isFork": true,
    "lastCommit": "2026-11-16",
    "commitsUrl": "https://github.com/yoon778/2DGP-2023184034/commits/main",
    "lifecycle": {
      "state": "active",
      "reason": "최근 14일에 실제 코드 변경이 푸시되어 개발·실습 중으로 분류합니다. 푸시 시각과 구현 범위는 GitHub 확인 항목에서 구분합니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "Codex"
      ],
      "next": "충돌·상태·객체 간 역할을 다음 과제에 적용",
      "lastActivity": "2026-11-16"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-11-16T09:30:47Z",
      "lastCodeChange": "2026-11-16",
      "checkedOn": "2026-11-21",
      "recency": "recent_code",
      "summary": "최근 수업 실습 코드 변경 확인. 독자 프로젝트와 수업 원본의 범위를 구분합니다."
    }
  },
  {
    "id": "lec-11",
    "repository": "2023184034_lec11",
    "title": "LEC 11 · 공 움직임",
    "shortTitle": "LEC 11",
    "category": "study",
    "status": "포기 · 이전 기록 보존",
    "subtitle": "작은 움직임을 반복해서 조정하기",
    "summary": "공의 생성 위치와 크기, 출렁거림을 조정한 Python 수업 활동.",
    "tags": [
      "Python",
      "2D 실습"
    ],
    "activities": [
      "공 생성 위치·크기 수정",
      "공의 출렁거림 표현 조정"
    ],
    "results": [
      "2026-10-14의 변경 커밋 4건에서 활동 확인"
    ],
    "learning": [
      "움직임을 작은 변경 단위로 조정하는 실습"
    ],
    "evidence": [],
    "scope": "README가 없어 최근 커밋 메시지로 확인한 범위만 정리했습니다. 상세 과제 목표와 개인 회고는 보완할 항목입니다. 현재 GitHub에서는 저장소를 확인하지 못해 이전 기록만 보존합니다.",
    "track": "learning",
    "kind": null,
    "subject": "2D 게임 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": null,
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리"
    },
    "currentRepositoryAvailable": false
  },
  {
    "id": "arcade",
    "repository": "after-school-arcade",
    "title": "방과후 오락실",
    "shortTitle": "방과후 오락실",
    "category": "game",
    "status": "포기 · 이전 기록 보존",
    "subtitle": "팬을 움직이는 손맛을 실험하다",
    "summary": "팬으로 요리를 뒤집고 물수제비 타이밍을 맞추는 짧은 브라우저 게임 모음.",
    "tags": [
      "JavaScript",
      "3D 프로토타입",
      "Web Audio"
    ],
    "activities": [
      "요리 선택·3D 게임 진입·복귀와 기록 저장",
      "팬 접촉·투척·착지와 계란의 물리 반응 조정",
      "물수제비의 도약 타이밍·콤보·점수 보너스 구현"
    ],
    "results": [
      "두 요리 게임과 물수제비 당구 프로토타입",
      "콤보·초기화·재시작의 브라우저 확인 기록",
      "모션 감소 설정과 음식별 기록 유지"
    ],
    "learning": [
      "물리 판정과 시각적 변형의 분리",
      "조작 반응과 효과음을 함께 다듬는 과정"
    ],
    "evidence": [],
    "scope": "10월 29일 GitHub·Codex 기록 기준입니다. PC 마우스 조작 프로토타입이며 공개 서비스 출시와 3D 터치 지원을 뜻하지 않습니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-29",
    "commitsUrl": null,
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub",
        "Codex",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리",
      "lastActivity": "2026-10-29"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T18:40:11Z",
      "lastCodeChange": "2026-10-29",
      "checkedOn": "2026-11-21",
      "recency": "stale",
      "summary": "Stone Skip 타이밍 콤보 마지막 코드는 한국 시간 10/29. 11/17 본인 포기 확인 이후 새 코드 푸시 없음"
    }
  },
  {
    "id": "operating-systems",
    "title": "운영체제 학습실",
    "shortTitle": "운영체제",
    "category": "study",
    "status": "기말 학습 웹 배포",
    "subtitle": "스케줄링과 주소 변환을 따라 읽고 계산하기",
    "summary": "OSTEP 교재의 개념·숙제 해설과 CPU 스케줄링·페이징·페이지 교체 실험을 정리한 학습 자료.",
    "tags": [
      "운영체제",
      "OSTEP",
      "스케줄링",
      "메모리"
    ],
    "activities": [
      "교재 개념과 공식 숙제의 풀이·출처 정리",
      "스케줄링·주소 변환·교체 정책의 계산 실험",
      "문제 풀이와 오답 복습용 학습실 구성"
    ],
    "results": [
      "개념·숙제·상태 변화·복습을 연결한 기말 학습 웹",
      "공식 코드 실행 결과와 해설 대조 기록",
      "채점·명령어·코드 연결 및 숙제 설명 보강"
    ],
    "learning": [
      "CPU 가상화와 프로세스 실행 흐름",
      "페이징·TLB·페이지 교체 정책의 차이",
      "공식 실험과 단순화한 학습 모델의 구분"
    ],
    "evidence": [],
    "scope": "10월 26일 기말 학습 웹 배포 기록 기준입니다. 교재와 공식 코드는 출처를 구분하며 과목 전체 학습 완료를 뜻하지 않습니다. 학습 사이트의 접근 권한은 별도입니다.",
    "track": "learning",
    "kind": null,
    "subject": "운영체제",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "로컬 자료에서 확인한 활동입니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "lifecycle": {
      "state": "done",
      "reason": "기말 학습 웹의 배포를 마친 결과물 기준입니다. 운영체제 과목을 모두 학습했다는 의미는 아닙니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex"
      ],
      "next": "학습하며 생긴 오답·추가 해설 누적",
      "lastActivity": "2026-10-26"
    },
    "currentRepositoryAvailable": false
  },
  {
    "id": "algorithms",
    "title": "알고리즘 학습실",
    "shortTitle": "알고리즘",
    "category": "study",
    "status": "알고리즘 구현 · 학습 중",
    "subtitle": "코드의 실행 순서와 비용을 함께 살펴보기",
    "summary": "수업 코드의 개념·실행 추적·호출 횟수·연습 문제와 오답을 정리한 알고리즘 학습 자료.",
    "tags": [
      "알고리즘",
      "Python",
      "실행 추적",
      "복잡도"
    ],
    "activities": [
      "정렬·분할정복·탐욕·그래프 코드 실행 추적",
      "문제 풀이·출력 예측·오답 재도전 구성",
      "Prim·Dijkstra·A*의 heapdict와 실행 환경 원인 분석"
    ],
    "results": [
      "단원별 개념·연습을 담은 학습실",
      "우선순위 자료구조와 알고리즘 실행 환경의 연결 정리"
    ],
    "learning": [
      "알고리즘의 실행 흐름과 연산 횟수",
      "시각화 함수 호출과 실제 비교·교환의 구분"
    ],
    "evidence": [],
    "scope": "교수 코드와 개인 학습을 구분합니다. 11월 3일 환경 진단은 원인·해결 방법 설명이며 패키지 설치 완료로 기록하지 않았습니다.",
    "track": "learning",
    "kind": null,
    "subject": "알고리즘",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "로컬 자료에서 확인한 활동입니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "lifecycle": {
      "state": "active",
      "reason": "그래프 알고리즘과 실행 환경의 원인을 살피는 학습이 이어지고 있습니다. 원본 수업 코드는 개인 독자 구현과 구분합니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex",
        "로컬 문서"
      ],
      "next": "자료구조·알고리즘의 선택 이유와 실행 추적 정리",
      "lastActivity": "2026-11-03"
    },
    "currentRepositoryAvailable": false
  },
  {
    "id": "game-math",
    "title": "게임수학",
    "shortTitle": "게임수학",
    "category": "study",
    "status": "벡터·카메라 학습 중",
    "subtitle": "수식을 좌표와 움직임으로 이해하기",
    "summary": "매개변수 곡선 발표 준비에서 벡터·외적·정규화·카메라 좌표계로 이어지는 학습.",
    "tags": [
      "게임수학",
      "매개변수 곡선",
      "발표 준비"
    ],
    "activities": [
      "매개변수 곡선의 설명 순서와 발표 대본 정리",
      "카메라 기저 벡터의 외적·정규화 계산",
      "외적 순서와 부호를 실제 예제로 확인"
    ],
    "results": [
      "발표 준비 자료와 계산 과정 기록",
      "UP 벡터와 시선 방향으로 카메라 기저를 구하는 학습"
    ],
    "learning": [
      "매개변수에 따른 곡선 표현",
      "수식·풀이·화면 전환의 설명 순서"
    ],
    "evidence": [],
    "scope": "11월 11일 카메라·벡터 계산 학습 기록까지 반영했습니다. 발표 촬영·과제 제출·평가 결과는 확인하지 않았습니다.",
    "track": "learning",
    "kind": null,
    "subject": "게임수학",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "로컬 자료에서 확인한 활동입니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "lifecycle": {
      "state": "active",
      "reason": "곡선 설명과 카메라 기저 계산을 이어가는 과목 학습입니다. 계산을 이해하고 설명하는 과정을 기록합니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex",
        "로컬 문서"
      ],
      "next": "좌표계와 벡터 연산을 그래픽스 장면에 적용",
      "lastActivity": "2026-11-11"
    },
    "currentRepositoryAvailable": false
  },
  {
    "id": "watch",
    "title": "Watch Animation",
    "shortTitle": "Watch Animation",
    "category": "experiment",
    "status": "포기 · 이전 기록 보존",
    "subtitle": "손목 위에서 곁을 지키는 캐릭터",
    "summary": "Wear OS의 상시 표시와 깨어남 전환을 실험한 반려 캐릭터 워치페이스.",
    "tags": [
      "Wear OS",
      "WFF v4",
      "XML"
    ],
    "activities": [
      "WFF v4 리소스형 워치페이스 스파이크",
      "AOD의 정적 포즈와 손목을 들었을 때의 전환",
      "배터리 비교 절차와 기술 위험 문서화"
    ],
    "results": [
      "빌드·설치 절차가 있는 워치페이스 기술 검증 코드"
    ],
    "learning": [
      "웨어러블의 표현·상시 표시·배터리 제약",
      "실제 측정으로 확인해야 하는 기술 가설의 분리"
    ],
    "evidence": [],
    "scope": "기술 검증 단계입니다. 배터리 목표 달성, Apple Watch 구현, 제품 출시를 확인한 것은 아닙니다.",
    "track": "experiment",
    "kind": "app",
    "subject": null,
    "development": {
      "phase": "early",
      "label": "포기 전 초기 착수",
      "reason": "WFF 워치페이스의 AOD·깨어남 전환 검증만 확인했습니다. 캐릭터 선택·활동 감지·쓰다듬기를 연결하는 일반 앱 구현은 확인되지 않았습니다."
    },
    "previousAttempts": [],
    "year": "2026",
    "role": "로컬 자료에서 확인한 활동입니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "로컬 문서",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리",
      "lastActivity": "2026-10-25"
    },
    "currentRepositoryAvailable": false,
    "ideaOrigin": {
      "section": "웹·앱 아이디어",
      "summary": "숫자 대신 움직임으로 시간을 보여주는 워치 구상. 디자인과 대상 기기는 문서에서 미정입니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "video",
    "title": "콩령 V2 · AI 숏폼 제작",
    "shortTitle": "콩령 V2",
    "category": "experiment",
    "status": "영상 편집본 · 후속 연출 기획",
    "subtitle": "대사 없이 반전이 전해지는 짧은 이야기",
    "summary": "3D 햄스터 캐릭터의 일관성과 연속 장면을 다듬는 무언 반전 코미디 영상 실험.",
    "tags": [
      "AI 영상",
      "캐릭터",
      "편집"
    ],
    "activities": [
      "콩령 V2의 외형 기준과 공통 장면 프롬프트 정리",
      "연속 장면을 연결한 세로 영상 편집",
      "실사풍 배경·사람과 콩령 캐릭터를 결합하는 후속 연출 계획"
    ],
    "results": [
      "12초 세로 MP4 최종 편집본 확인",
      "캐릭터 기준 도안과 장면 제작 지침 정리"
    ],
    "learning": [
      "장면마다 캐릭터 외형과 행동을 유지하는 기준",
      "생성 시안·최종 편집·실제 공개 성과의 구분"
    ],
    "evidence": [],
    "scope": "11월 17일 로컬 문서·최종 MP4 존재와 최신 Codex 계획을 대조했습니다. 실제 청취와 SNS 게시는 미확인입니다. 실사풍 후속 연출은 계획 단계이며 새로운 영상 생성 완료를 뜻하지 않습니다.",
    "track": "experiment",
    "kind": null,
    "subject": null,
    "development": null,
    "previousAttempts": [
      {
        "title": "오수달 콘텐츠 운영",
        "label": "운영 종료",
        "reason": "로컬 프로젝트 지침에 종료가 명시되어 있으며, 현재 콩령 V2 작업과 구분합니다."
      }
    ],
    "year": "2026",
    "role": "캐릭터와 연출 방향을 정하고 AI 제작 도구로 장면 생성·편집을 조정하는 개인 콘텐츠 실험입니다.",
    "problem": "짧은 장면에서도 같은 캐릭터와 이야기 흐름이 유지되고 대사 없이 반전이 전달되어야 합니다.",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "lifecycle": {
      "state": "active",
      "reason": "12초 편집본을 만든 뒤 캐릭터와 실사풍 배경을 결합하는 다음 연출을 계획 중입니다. 오수달 운영은 종료한 이전 시도입니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex",
        "로컬 문서"
      ],
      "next": "후속 연출의 생성·편집과 실제 청취 검수",
      "lastActivity": "2026-11-17"
    },
    "currentRepositoryAvailable": false
  },
  {
    "shortTitle": "Out of Scale",
    "category": "game",
    "status": "2인 팀 · 구현 중",
    "tags": [
      "C++",
      "OpenGL",
      "3D 퍼즐"
    ],
    "evidence": [
      {
        "label": "게임 기획·현재 범위",
        "url": "https://github.com/yoon778/out-of-scale/blob/main/illusion-escape-game-plan.md"
      },
      {
        "label": "팀 역할",
        "url": "https://github.com/yoon778/out-of-scale/blob/main/docs/TEAM.md"
      }
    ],
    "previousAttempts": [],
    "development": null,
    "track": "team",
    "kind": "game",
    "subject": "컴퓨터그래픽스",
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/out-of-scale",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-11-20",
    "commitsUrl": "https://github.com/yoon778/out-of-scale/commits/main",
    "id": "out-of-scale",
    "repository": "out-of-scale",
    "title": "나가도 되나요?",
    "subtitle": "보이는 것의 규칙을 바꾸는 방 탈출",
    "summary": "학교·군대·회사·내 방을 연결하며 원근 착시와 달빛·그림자 퍼즐을 푸는 1인칭 3D 게임.",
    "problem": "그림이 물건이 되고 보이는 크기가 실제 크기로 이어지는 착시를, 직접 걸으며 풀 수 있는 퍼즐 규칙으로 연결하는 과제입니다.",
    "role": "2인 컴퓨터그래픽스 팀 과제. 최윤서: 군대·내 방, 집기·놓기, 원근 크기 변경 API, 연결 복도·엔딩 전환. 전체 동선과 통합 검수는 공동 담당입니다.",
    "activities": [
      "원근 크기 변경과 물건 집기·놓기 연결",
      "달빛으로 반사띠를 비추고 그림자 다리를 만드는 군대 구간 구현",
      "통합 동선과 암흑 동굴 연결 보완"
    ],
    "results": [
      "군대 구간의 그림자 다리 완료 커밋",
      "OpenGL 장면·퍼즐 검사와 Release 빌드 기록",
      "팀별 담당과 공통 인터페이스 문서화"
    ],
    "learning": [
      "카메라 시점과 물체 크기를 퍼즐 규칙으로 변환",
      "팀별 공간과 공통 API의 책임 분리"
    ],
    "scope": "군대 구간의 한 이정표와 전체 게임 완성을 구분합니다. 11월 17일 동굴 연결은 진행 중이고 내 방의 새 구성은 구현 예정입니다. 직접 조작 검수는 별도입니다.",
    "lifecycle": {
      "state": "active",
      "reason": "최근 14일에 실제 코드 변경이 푸시되어 개발·실습 중으로 분류합니다. 푸시 시각과 구현 범위는 GitHub 확인 항목에서 구분합니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "Codex"
      ],
      "next": "동굴 연결·내 방 구성·팀 통합 플레이 검수",
      "lastActivity": "2026-11-21"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-11-20T15:39:11Z",
      "lastCodeChange": "2026-11-21",
      "checkedOn": "2026-11-21",
      "recency": "recent_code",
      "summary": "최근 개인 개발 브랜치의 실제 코드 변경 확인. 기본 브랜치 문서 갱신과 구분합니다."
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "1인칭에서 물건을 잡고 놓는 거리에 따라 크기가 달라지는 착시 퍼즐. 초기에는 확대·축소 총과 1~4번 인벤토리도 구상했습니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "shortTitle": "Dead Route",
    "category": "study",
    "status": "과제 게임 · 개선 중",
    "tags": [
      "Python",
      "pico2d",
      "2.5D"
    ],
    "evidence": [
      {
        "label": "게임 소개",
        "url": "https://github.com/yoon778/2D_project/blob/planning/first-presentation/README.md"
      },
      {
        "label": "개발 순서",
        "url": "https://github.com/yoon778/2D_project/blob/planning/first-presentation/plans/development-roadmap.md"
      }
    ],
    "previousAttempts": [],
    "development": null,
    "track": "learning",
    "kind": "game",
    "subject": "2D 게임 프로그래밍",
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/2D_project",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-11-18",
    "commitsUrl": "https://github.com/yoon778/2D_project/commits/planning/first-presentation",
    "id": "dead-route",
    "repository": "2D_project",
    "title": "Dead Route",
    "subtitle": "소음을 남기지 않고, 배달을 끝내기",
    "summary": "좀비가 있는 골목에서 빛·소음·회피 동선을 활용해 택배를 배달하는 2D 잠입 게임.",
    "problem": "이동·전투·소음·조명·배달을 한 판의 읽기 쉬운 선택으로 연결하고자 한 과제 게임입니다.",
    "role": "게임 기획과 단계별 요구·검수를 진행하고 AI 도구로 UI·로직 구현을 분담한 수업 프로젝트입니다.",
    "activities": [
      "8방향 캐릭터 보행과 전투·소음 위험 연결",
      "택배 계약·상점 왕복과 열쇠·셔터·회로 퍼즐 확장",
      "지도 확대·손전등 가림과 계약별 맵 보완"
    ],
    "results": [
      "실행 가능한 제출용 패키지 기록",
      "배달·재시작·무전투 경로 검수 기록",
      "소음과 동선을 선택하는 플레이 구조"
    ],
    "learning": [
      "화면 좌표·지면 좌표·발 접지점의 구분",
      "시야·소음·경로 탐색을 읽을 수 있는 게임으로 연결"
    ],
    "scope": "11월 15일 GitHub R9 기록과 11월 17일 Codex의 지도·조명 후속 작업을 함께 반영했습니다. 실행 패키지 제작과 전체 과제 제출·완성은 구분합니다.",
    "lifecycle": {
      "state": "active",
      "reason": "최근 14일에 실제 코드 변경이 푸시되어 개발·실습 중으로 분류합니다. 푸시 시각과 구현 범위는 GitHub 확인 항목에서 구분합니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "Codex"
      ],
      "next": "계약별 맵·조명 보정과 처음부터 끝까지 플레이 검수",
      "lastActivity": "2026-11-18"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "screenshot-dead-route-delivery.png",
        "alt": "Dead Route 상점 앞에서 택배를 전달하는 실제 게임 화면",
        "caption": "상점 앞 배달과 좀비 회피 · 저장된 개발 화면 · 촬영일 미상"
      },
      {
        "src": "screenshot-dead-route-map.png",
        "alt": "Dead Route의 배달 지도와 현재 위치 및 다음 목표",
        "caption": "배달 구역 지도와 다음 목표 · 저장된 개발 화면 · 촬영일 미상"
      }
    ],
    "image": "screenshot-dead-route-delivery.png",
    "imageAlt": "Dead Route 상점 앞에서 택배를 전달하는 실제 게임 화면",
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-11-18T14:08:36Z",
      "lastCodeChange": "2026-11-18",
      "checkedOn": "2026-11-21",
      "recency": "recent_code",
      "summary": "최근 배달 게임의 코드 변경 확인. 과제 전체 제출·완료 여부와 구분합니다."
    }
  },
  {
    "shortTitle": "Academy Ranking",
    "category": "game",
    "status": "Roblox 비공개 테스트",
    "tags": [
      "Luau",
      "Roblox Studio"
    ],
    "evidence": [],
    "previousAttempts": [],
    "development": null,
    "track": "personal",
    "kind": "game",
    "subject": null,
    "year": "2026",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "id": "academy-ranking",
    "title": "Academy Ranking",
    "subtitle": "학교에서 마주치는 대결과 추격",
    "summary": "학교 공간에서 학생과 대결하고 유령을 피하며 진행하는 Roblox 게임.",
    "problem": "학교 공간의 탐색과 짧은 대결·추격을 화면에서 읽기 쉽게 연결하는 작업입니다.",
    "role": "기획 방향과 플레이 피드백을 바탕으로 공간·로직·UI를 반복 조정하고 검수합니다.",
    "activities": [
      "복도·정원과 이동 동선 보완",
      "학생 머리 위 대결 게이지와 카메라 개선",
      "유령 간격·추적 규칙 조정"
    ],
    "results": [
      "비공개 QA 맵과 화면별 자동 검증 기록",
      "대결·추격 상태를 공간 안에서 표시하는 UI"
    ],
    "learning": [
      "상태 정보를 캐릭터와 공간에 연결",
      "추적 규칙과 이동 간격이 만드는 난이도 조절"
    ],
    "scope": "11월 17일 Codex 기록 기준입니다. 최신 로컬 패치는 게시되지 않았고 실제 플레이 확인이 남아 있습니다. ROUNDHOUSE와 별도 프로젝트입니다.",
    "lifecycle": {
      "state": "active",
      "reason": "비공개 테스트 맵에서 대결·추격과 공간 구성을 개선 중입니다. 최신 패치의 게시와 직접 플레이 확인은 남아 있습니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex"
      ],
      "next": "최신 패치 직접 플레이와 게시본 일치 확인",
      "lastActivity": "2026-11-17"
    },
    "currentRepositoryAvailable": false,
    "gallery": [
      {
        "src": "screenshot-academy-cover.png",
        "alt": "Academy Ranking 눈빛 대결을 표현한 소개용 일러스트",
        "caption": "눈빛 대결 소개용 제작 이미지 · 실제 플레이 캡처 아님"
      }
    ],
    "image": "screenshot-academy-cover.png",
    "imageAlt": "Academy Ranking 눈빛 대결을 표현한 소개용 일러스트",
    "imageKind": "illustration"
  },
  {
    "shortTitle": "학점 서바이버",
    "category": "game",
    "status": "계속 업데이트 중 · 본인 확인",
    "tags": [
      "TypeScript",
      "Android",
      "웹 게임"
    ],
    "evidence": [],
    "previousAttempts": [
      {
        "title": "친구고찌",
        "label": "기획 종료·보존",
        "reason": "친구 사진 게임은 종료하고 기존 소스·사진 저장 영역은 별도로 보존했습니다.",
        "projectId": "friend-pet"
      }
    ],
    "development": null,
    "track": "personal",
    "kind": "game",
    "subject": null,
    "year": "2026",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": null,
    "id": "campus-survivors",
    "repository": "campus-survivors",
    "title": "학점 서바이버",
    "subtitle": "몰려오는 문제를 뚫고 종강까지",
    "summary": "전공과 무기를 선택하고 몰려오는 문제를 해결하며 살아남는 대학 테마 도트 액션 게임.",
    "problem": "전공·시험·족보 같은 익숙한 대학 소재를 짧은 생존 플레이와 성장 선택으로 표현합니다.",
    "role": "게임 방향을 정하고 웹·Android 공통 전투와 입력·화면을 구현·검수하는 개인 개발입니다.",
    "activities": [
      "자동 무기·아이템·진화와 전공 선택 구현",
      "Android 이동 패드·회피·저장과 화면 연결",
      "시작 무기 해금·전공 카드 스크롤과 작은 화면 개선"
    ],
    "results": [
      "웹 공통 전투와 로컬 Android APK",
      "에뮬레이터·실기기의 입력·반응형 화면 검수 기록",
      "전공·시작 무기 선택을 유지하는 진행 저장"
    ],
    "learning": [
      "웹과 Android의 공통 전투·플랫폼 입력 분리",
      "짧은 화면의 선택 정보와 진행 저장 설계"
    ],
    "scope": "최신 내용은 로컬 README와 11월 14일 Codex 검수 기록 기준입니다. 같은 저장소의 GitHub README는 이전 친구고찌 자료입니다. 최신 검수에서 교수전·3분 완주는 확인하지 않았으며 공개 배포 근거는 없습니다.",
    "lifecycle": {
      "state": "active",
      "reason": "11월 21일 본인이 계속 업데이트 중이라고 확인했습니다. 원격에 남은 이전 친구고찌 코드와 현재 로컬 학점 서바이버 구현을 구분합니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Codex",
        "로컬 문서",
        "본인 확인"
      ],
      "next": "로컬 후속 수정 검수와 원격 코드 동기화",
      "lastActivity": "2026-11-14",
      "confirmedOn": "2026-11-21"
    },
    "currentRepositoryAvailable": true,
    "gallery": [
      {
        "src": "screenshot-campus-combat.png",
        "alt": "학점 서바이버 캠퍼스 전투 화면과 무기 슬롯",
        "caption": "캠퍼스 전투와 조작 안내 · 저장된 개발 화면 · 촬영일 미상"
      },
      {
        "src": "screenshot-campus-title.png",
        "alt": "학점 서바이버의 타이틀과 전공 및 시작 무기 선택 화면",
        "caption": "전공·시작 무기 선택 · 저장된 개발 화면 · 촬영일 미상"
      }
    ],
    "image": "screenshot-campus-combat.png",
    "imageAlt": "학점 서바이버 캠퍼스 전투 화면과 무기 슬롯",
    "imageKind": "screenshot",
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:55Z",
      "lastCodeChange": "2026-10-12",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "원격에는 이전 친구고찌 코드가 남아 있습니다. 학점 서바이버의 지속 업데이트는 11월 21일 본인 확인을 기준으로 합니다."
    }
  },
  {
    "shortTitle": "철학 재판소",
    "category": "app",
    "status": "로컬 AI 프로토타입",
    "tags": [
      "AI 대화",
      "웹",
      "반응형 UI"
    ],
    "evidence": [],
    "previousAttempts": [],
    "development": null,
    "track": "personal",
    "kind": "web",
    "subject": null,
    "year": "2026",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "id": "philosophy-court",
    "title": "철학 재판소",
    "subtitle": "판결을 읽고, 다시 반론하기",
    "summary": "철학자의 관점에서 판결을 받고 반론·재심을 이어가는 대화 웹.",
    "problem": "철학적 관점을 일방적인 설명이 아닌 판결·반론·재심의 짧은 대화로 경험하게 하는 실험입니다.",
    "role": "대화 흐름과 화면 방향을 정하고 AI 연결·응답·반응형 UI를 구현·검수합니다.",
    "activities": [
      "판결·반론·재심의 대화 흐름 구현",
      "큰 판결문·타이핑 대사·직접 입력과 법봉 연출",
      "작은 화면과 동작 줄이기 확인"
    ],
    "results": [
      "실제 AI 판결·재심을 확인한 로컬 웹",
      "모바일 화면과 모션 감소 검수 기록"
    ],
    "learning": [
      "대화의 역할을 화면 흐름과 연결",
      "애니메이션을 줄여도 유지되는 핵심 상호작용"
    ],
    "scope": "11월 14일 Codex 작업 기록 기준입니다. 공개 배포를 확인하지 않았으며 AI 판결은 철학적 관점을 체험하는 콘텐츠입니다.",
    "lifecycle": {
      "state": "active",
      "reason": "로컬에서 실제 AI 판결과 재심을 검수한 프로토타입입니다. 공개 서비스로 배포되지는 않았습니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex"
      ],
      "next": "대화 시나리오·오류 복구와 공개 범위 정리",
      "lastActivity": "2026-11-14"
    },
    "currentRepositoryAvailable": false,
    "gallery": [
      {
        "src": "screenshot-philosophy-verdict.jpg",
        "alt": "철학 재판소의 예시 사건 판결과 철학자 대화 화면",
        "caption": "예시 사건의 판결·대화 화면 · 저장된 개발 화면"
      },
      {
        "src": "screenshot-philosophy-selection.jpg",
        "alt": "철학 재판소의 철학자 선택 화면",
        "caption": "철학자 선택 화면 · 이전 UI 개발 캡처"
      }
    ],
    "image": "screenshot-philosophy-verdict.jpg",
    "imageAlt": "철학 재판소의 예시 사건 판결과 철학자 대화 화면",
    "imageKind": "screenshot",
    "ideaOrigin": {
      "section": "웹·앱 아이디어",
      "summary": "철학자나 위인을 선택해 고민을 전하면, 실제 발언과 사상에 근거해 AI가 의견이나 판결을 내리는 서비스.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "shortTitle": "해 지기 전에",
    "category": "game",
    "status": "로컬 스토리 게임",
    "tags": [
      "AI 대화",
      "스토리 게임",
      "웹"
    ],
    "evidence": [],
    "previousAttempts": [],
    "development": null,
    "track": "personal",
    "kind": "game",
    "subject": null,
    "year": "2026",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "id": "some-story",
    "title": "해 지기 전에",
    "subtitle": "약속에서 고백까지 이어지는 대화",
    "summary": "약속을 잡고 만나고 고백하는 과정이 대화에 따라 이어지는 AI 스토리 게임.",
    "problem": "대화가 반복 질문에 갇히지 않고 장소·활동·감정·결말로 자연스럽게 이어지도록 만드는 실험입니다.",
    "role": "스토리 흐름과 대화 규칙을 정하고 실제 브라우저 플레이로 결과를 확인합니다.",
    "activities": [
      "약속·만남·고백과 결말 흐름 연결",
      "장소·활동 재합의와 누락 정보만 묻는 대화 보완",
      "독립 브라우저 플레이와 회귀 확인"
    ],
    "results": [
      "새 플레이에서 고백 수락·복기까지 확인한 기록",
      "중복 질문을 줄이고 대화 맥락을 잇는 규칙"
    ],
    "learning": [
      "선형 스토리와 자유 입력의 접점 설계",
      "한 번의 성공 플레이와 반복 가능한 품질 검증 구분"
    ],
    "scope": "11월 14일 Codex의 로컬 웹 플레이 기록 기준입니다. 공개 배포·Android 출시와 모든 대화 결과의 품질을 보장하는 범위는 아닙니다.",
    "lifecycle": {
      "state": "active",
      "reason": "로컬에서 약속부터 고백·복기까지 플레이한 기록이 있는 AI 스토리 게임입니다. 공개 배포는 미확인입니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex"
      ],
      "next": "다양한 대화 선택과 결말·재시작 흐름 검수",
      "lastActivity": "2026-11-14"
    },
    "currentRepositoryAvailable": false
  },
  {
    "shortTitle": "FortuneShop",
    "category": "game",
    "status": "포기 · 이전 기록 보존",
    "tags": [
      "Unity",
      "게임 기획"
    ],
    "evidence": [],
    "previousAttempts": [],
    "development": {
      "phase": "early",
      "label": "포기 전 구현 전",
      "reason": "콘셉트와 환경 준비 기록만 있으며 게임 실행 결과는 확인되지 않았습니다."
    },
    "track": "personal",
    "kind": "game",
    "subject": null,
    "year": "2026",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "id": "fortune-shop",
    "title": "FortuneShop",
    "subtitle": "단서와 선택으로 운영하는 점술집",
    "summary": "손님의 단서를 읽고 선택에 따라 돈과 평판이 달라지는 점술집 게임 구상.",
    "problem": "정보를 읽고 판단하는 과정을 짧은 손님 응대와 운영 선택으로 연결하려는 아이디어입니다.",
    "role": "게임 콘셉트와 Unity 프로젝트 준비 방향을 정리한 단계입니다.",
    "activities": [
      "단서·선택·돈·평판의 게임 콘셉트 정리",
      "Unity Universal 3D 프로젝트 준비 안내"
    ],
    "results": [
      "게임 구상과 개발 환경 준비 기록"
    ],
    "learning": [
      "아이디어를 작은 첫 플레이 범위로 나누기"
    ],
    "scope": "7월 18일 기록에서 기획과 환경 준비만 확인했습니다. 실행 가능한 게임 구현은 확인하지 않았으며 오래된 기록을 포기로 처리하지 않았습니다.",
    "lifecycle": {
      "state": "dropped",
      "reason": "2026년 11월 17일 본인 확인으로 포기한 작업입니다. 이전 구현·실습·기획 기록은 배운 점과 함께 남깁니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "Codex",
        "본인 확인"
      ],
      "next": "종료한 시도에서 배운 점 정리",
      "lastActivity": "2026-07-18"
    },
    "currentRepositoryAvailable": false
  },
  {
    "shortTitle": "최후의 방어선",
    "category": "game",
    "status": "Roblox 프로토타입",
    "tags": [
      "Luau",
      "Roblox Studio",
      "타워 디펜스"
    ],
    "evidence": [],
    "previousAttempts": [],
    "development": null,
    "track": "personal",
    "kind": "game",
    "subject": null,
    "year": "2026",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null,
    "id": "tower-defense",
    "title": "최후의 방어선",
    "subtitle": "채굴하고, 고치고, 방어선을 키우기",
    "summary": "폐광에서 자원을 모아 포탑과 정비소를 배치하고 방어·경쟁을 이어가는 Roblox 게임.",
    "problem": "같은 자원을 설치·수리·강화에 나누는 선택과 전초기지 성장을 한 플레이 흐름으로 연결합니다.",
    "role": "기획·단계별 구현과 Studio 검수를 진행하는 개인 게임 프로젝트입니다.",
    "activities": [
      "광장·채굴장·강화소·폐광 동선 연결",
      "포탑·정비소와 시대별 무기·채굴 보상 구현",
      "중세 2인·산업 4인 경쟁과 주간 순위표 구성"
    ],
    "results": [
      "Studio 다중 클라이언트의 경기·순위·광장 복귀 기록",
      "가상 저장소의 기록 복원·실패 보호 검수",
      "채굴·설치·강화가 이어지는 전초기지 흐름"
    ],
    "learning": [
      "기지 자원과 전투 자원의 책임 분리",
      "로컬 저장 검사와 실제 클라우드 재접속 검증의 구분"
    ],
    "scope": "11월 13일까지 기록된 로컬 구현·Studio 자동 플레이 문서 기준입니다. 비공개 체험 게시와 Roblox 서버 저장·재접속 검증은 대기 중입니다.",
    "lifecycle": {
      "state": "active",
      "reason": "기획을 넘어 채굴·방어·경쟁과 저장 보호를 구현하고 Studio에서 검수했습니다. 클라우드 검증은 남아 있습니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "로컬 문서"
      ],
      "next": "게시 체험의 저장·재접속과 사람 간 경쟁 플레이 검수",
      "lastActivity": "2026-11-13"
    },
    "currentRepositoryAvailable": false
  },
  {
    "shortTitle": "혜택줍",
    "category": "app",
    "status": "개발 보류 · 자료 보존",
    "tags": [
      "웹",
      "프로토타입"
    ],
    "evidence": [],
    "previousAttempts": [],
    "development": null,
    "track": "personal",
    "kind": "web",
    "subject": null,
    "year": "2026",
    "repoUrl": null,
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-28",
    "commitsUrl": null,
    "id": "benefitjup",
    "repository": "seonhaengdong",
    "title": "혜택줍",
    "historical": true,
    "subtitle": "방향을 바꾸며 남겨 둔 이전 시도",
    "summary": "혜택 탐색과 보관함을 구성한 뒤 선행동으로 중심을 옮기며 보류한 웹 앱 후보.",
    "problem": "초기 앱 후보를 구현해 보고 현재 집중할 서비스를 결정하는 과정이었습니다.",
    "role": "후보 기획과 프로토타입을 만들고 선행동에 집중하도록 개발 방향을 전환했습니다.",
    "activities": [
      "혜택 탐색·보관함과 로컬 실행 구성",
      "선행동과 코드·데이터·저장 키 분리",
      "이전 기획·코드·데이터 보존"
    ],
    "results": [
      "재개 가능한 후보 코드와 결정 기록 보관"
    ],
    "learning": [
      "이전 시도를 지우지 않고 현재 집중할 범위 정하기"
    ],
    "scope": "저장소 README에 개발 보류와 별도 요청 시 재개가 명시되어 있습니다. 기획 포기·완전 종료로 분류하지 않았습니다.",
    "lifecycle": {
      "state": "paused",
      "reason": "선행동을 메인으로 정하며 개발을 보류했다고 문서에 명시했습니다. 코드와 기록은 보존하고 별도 요청 시 재개하는 상태입니다.",
      "checkedOn": "2026-11-17",
      "sourceLabels": [
        "GitHub"
      ],
      "next": "재개 여부를 정하기 전 기존 결정과 후보 가치 검토",
      "lastActivity": "2026-10-28"
    },
    "currentRepositoryAvailable": true,
    "repositoryActivity": {
      "lastPushedAt": "2026-10-28T06:23:54Z",
      "lastCodeChange": "2026-09-17",
      "checkedOn": "2026-11-21",
      "recency": "docs_only",
      "summary": "선행동과 같은 저장소의 이전 시도입니다. 저장소 푸시가 혜택줍 재개를 의미하지 않으며 문서의 보류 결정을 유지합니다."
    }
  },
  {
    "id": "school-dominion",
    "repository": "roblox_school_dominion",
    "title": "일진 키우기 · School Dominion",
    "shortTitle": "School Dominion",
    "status": "Roblox 성장 게임 · 개발 중",
    "subtitle": "운동과 권투로 학교의 다음 구역을 열기",
    "summary": "운동으로 성장하고 학생 NPC와 권투해 구역을 해금하는 Roblox 학교 성장 게임.",
    "tags": [
      "Luau",
      "Roblox Studio",
      "성장 게임"
    ],
    "problem": "운동·권투·재화·구역 해금이 반복 가능한 성장 흐름으로 이어져야 합니다.",
    "role": "학교 성장 게임의 방향을 정하고 전투·성장·저장과 구역 확장을 구현·검수하는 개인 작업입니다.",
    "activities": [
      "자동 운동·권투와 재화 성장 흐름 구현",
      "저장·서버 랭킹과 구역 해금 연결",
      "로컬에서 학교 타워와 이동 공간 확장"
    ],
    "results": [
      "학교 타워 6층 확장까지의 GitHub 코드 기록",
      "로컬에서 21층 광장·셔틀로 확장한 후속 구현 기록"
    ],
    "learning": [
      "서버가 관리하는 전투·성장·저장의 역할 구분",
      "모의 검증과 실제 Studio 플레이 검수의 차이"
    ],
    "scope": "11월 18일 비공개 저장소의 코드와 11월 21일 로컬 후속 작업을 구분합니다. 21층 확장은 미커밋 변경을 포함하며 원격 푸시·공개 출시 완료를 뜻하지 않습니다. 최신 Studio 플레이는 별도 확인이 필요합니다. 기존 눈빛 학원·격투·타워디펜스와 별도 프로젝트입니다.",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "evidence": [],
    "year": "2026",
    "private": true,
    "isFork": false,
    "repoUrl": null,
    "commitsUrl": null,
    "currentRepositoryAvailable": true,
    "lifecycle": {
      "state": "active",
      "reason": "최근 14일 코드 푸시와 11월 21일 로컬 후속 구현이 확인된 작업입니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "로컬 문서"
      ],
      "next": "최신 로컬 변경의 Studio 플레이 검수와 정리·푸시",
      "lastActivity": "2026-11-21"
    },
    "lastCommit": "2026-11-18",
    "repositoryActivity": {
      "lastPushedAt": "2026-11-18T07:40:19Z",
      "lastCodeChange": "2026-11-18",
      "checkedOn": "2026-11-21",
      "recency": "recent_code",
      "summary": "최근 학교 타워 코드 푸시 확인. 11월 21일 로컬 후속 구현은 아직 원격 범위와 다릅니다."
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "운동으로 능력치를 반자동 성장시키고 학생 NPC를 상대해 돈을 벌면서 여러 학교를 정복하는 게임 구상.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "magic-on-shift",
    "repository": "magic-on-shift",
    "title": "마법 영업 중 · Magic on Shift",
    "shortTitle": "Magic on Shift",
    "status": "Unity 카페 디펜스 · 개발 중",
    "subtitle": "직원과 장비를 조합해 손님 러시를 버티기",
    "summary": "직원과 장비를 뽑고 합성해 손님 러시를 버티는 카페 랜덤 디펜스.",
    "tags": [
      "Unity",
      "C#",
      "Phaser"
    ],
    "problem": "직원·장비의 편성과 합성·배치 선택이 자동 영업의 결과로 이어져야 합니다.",
    "role": "카페 디펜스를 기획하고 웹 비교판과 Unity 게임의 영업 흐름·UI를 구현·검수하는 개인 작업입니다.",
    "activities": [
      "Phaser 기반 초기 웹 프로토타입 구성",
      "Unity에서 직원·장비 편성, 합성과 자동 영업 구현",
      "로컬에서 3챕터와 주문 접수·캐셔 동작 개선"
    ],
    "results": [
      "11월 18일 초기 웹 프로토타입 푸시 기록",
      "11월 21일 Unity 후속 구현과 주문 접수 검수 기록"
    ],
    "learning": [
      "웹 비교판과 Unity 구현의 역할 구분",
      "배치·합성 선택과 자동 진행을 이해하기 쉬운 UI로 연결"
    ],
    "scope": "GitHub에는 11월 18일 초기 Phaser 버전이 확인됩니다. 최신 Unity·3챕터 구현은 로컬 미커밋 변경을 포함하므로 푸시·배포 완료로 표시하지 않습니다. 이번 자료 감사에서 게임을 새로 실행하거나 전체 챕터 완주를 검증하지 않았습니다. 웹 비교판과 Unity는 같은 프로젝트입니다.",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "evidence": [],
    "year": "2026",
    "private": true,
    "isFork": false,
    "repoUrl": null,
    "commitsUrl": null,
    "currentRepositoryAvailable": true,
    "lifecycle": {
      "state": "active",
      "reason": "최근 14일 코드 푸시와 11월 21일 로컬 후속 구현이 확인된 작업입니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "GitHub",
        "로컬 문서"
      ],
      "next": "Unity 플레이 흐름 검수와 로컬 변경 정리·푸시",
      "lastActivity": "2026-11-21"
    },
    "lastCommit": "2026-11-18",
    "repositoryActivity": {
      "lastPushedAt": "2026-11-18T07:24:58Z",
      "lastCodeChange": "2026-11-18",
      "checkedOn": "2026-11-21",
      "recency": "recent_code",
      "summary": "최근 초기 Phaser 프로토타입 푸시 확인. 최신 Unity 버전은 로컬 후속 작업입니다."
    }
  },
  {
    "id": "idea-firefighter",
    "title": "소방관 게임",
    "shortTitle": "소방관 게임",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "의태화한 불을 몬스터로 표현하고 원념을 풀어 주는 소방관 액션 게임 구상.",
    "tags": [
      "소방관",
      "액션",
      "서사"
    ],
    "problem": "의태화한 불을 몬스터로 표현하고 원념을 풀어 주는 소방관 액션 게임 구상.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "물·불·신성의 개념을 나누고, 빌딩 구조 출동에서 주인공이 죽음을 맞는 도입부를 구상했습니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "구조 활동과 불 몬스터의 원념 해소를 어떤 조작으로 연결할지 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 구조 활동과 불 몬스터의 원념 해소를 어떤 조작으로 연결할지 결정"
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "의태화한 불을 몬스터로 표현하고 원념을 풀어 주는 소방관 액션 게임 구상. 물·불·신성의 개념을 나누고, 빌딩 구조 출동에서 주인공이 죽음을 맞는 도입부를 구상했습니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-pet-snacks",
    "title": "반려동물 간식 찾기",
    "shortTitle": "반려동물 간식 찾기",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "강아지나 고양이가 간식을 찾아 몰래 꺼내는 과정을 게임으로 만드는 아이디어.",
    "tags": [
      "강아지·고양이",
      "탐색",
      "몰래 찾기"
    ],
    "problem": "강아지나 고양이가 간식을 찾아 몰래 꺼내는 과정을 게임으로 만드는 아이디어.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "반려동물의 간식 찾기와 몰래 꺼내는 행동을 핵심 경험으로 적었습니다. 구체적인 조작과 진행 방식은 아직 정하지 않았습니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "간식을 발견하고 몰래 꺼내는 한 장면의 규칙 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 간식을 발견하고 몰래 꺼내는 한 장면의 규칙 결정"
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "강아지나 고양이가 간식을 찾아 몰래 꺼내는 과정을 게임으로 만드는 아이디어. 반려동물의 간식 찾기와 몰래 꺼내는 행동을 핵심 경험으로 적었습니다. 구체적인 조작과 진행 방식은 아직 정하지 않았습니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-first-person-defense",
    "title": "1인칭 타워 디펜스",
    "shortTitle": "1인칭 타워 디펜스",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "1인칭 시점의 타워 디펜스라는 초기 게임 방향.",
    "tags": [
      "1인칭",
      "타워 디펜스"
    ],
    "problem": "1인칭 시점의 타워 디펜스라는 초기 게임 방향.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "문서에는 제목만 기록되어 있으며 구체적인 규칙은 미정입니다. 기존 3인칭 최후의 방어선과는 별도 아이디어로 정리합니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "1인칭 시점에서 직접 할 행동과 방어 규칙 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 1인칭 시점에서 직접 할 행동과 방어 규칙 결정"
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "1인칭 시점의 타워 디펜스라는 초기 게임 방향. 문서에는 제목만 기록되어 있으며 구체적인 규칙은 미정입니다. 기존 3인칭 최후의 방어선과는 별도 아이디어로 정리합니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-blacksmith",
    "title": "대장장이 시뮬레이션",
    "shortTitle": "대장장이 시뮬레이션",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "재료를 모아 무기를 만들고 용사에게 팔아 공방을 키우는 대장장이 시뮬레이션.",
    "tags": [
      "시뮬레이션",
      "무기 제작",
      "공방"
    ],
    "problem": "재료를 모아 무기를 만들고 용사에게 팔아 공방을 키우는 대장장이 시뮬레이션.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "채광이나 몬스터 사냥으로 재료를 모으고 제작·판매·공방 업그레이드로 연결합니다. 최종 목표의 키워드는 용이며, 용의 역할은 미정입니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "재료 수집·제작·판매의 최소 흐름과 용의 역할 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 재료 수집·제작·판매의 최소 흐름과 용의 역할 결정"
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "재료를 모아 무기를 만들고 용사에게 팔아 공방을 키우는 대장장이 시뮬레이션. 채광이나 몬스터 사냥으로 재료를 모으고 제작·판매·공방 업그레이드로 연결합니다. 최종 목표의 키워드는 용이며, 용의 역할은 미정입니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-first-person-mafia",
    "title": "1인칭 마피아",
    "shortTitle": "1인칭 마피아",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "낮에는 돌아다니며 대화하고, 밤에는 마피아만 움직일 수 있는 1인칭 마피아 게임.",
    "tags": [
      "1인칭",
      "대화",
      "추리"
    ],
    "problem": "낮에는 돌아다니며 대화하고, 밤에는 마피아만 움직일 수 있는 1인칭 마피아 게임.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "밤이 되기 전 자기 방에 돌아가지 못하면 그 자리에서 잠듭니다. 마피아는 밤에도 움직일 수 있다는 시간·이동 규칙을 적었습니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "낮의 대화와 밤의 이동이 추리에 미치는 규칙 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 낮의 대화와 밤의 이동이 추리에 미치는 규칙 결정"
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "낮에는 돌아다니며 대화하고, 밤에는 마피아만 움직일 수 있는 1인칭 마피아 게임. 밤이 되기 전 자기 방에 돌아가지 못하면 그 자리에서 잠듭니다. 마피아는 밤에도 움직일 수 있다는 시간·이동 규칙을 적었습니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-food-discovery",
    "title": "게임처럼 즐기는 주변 맛집 추천",
    "shortTitle": "게임처럼 즐기는 주변 맛집 추천",
    "category": "app",
    "kind": "app",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "주변 맛집을 찾는 과정을 게임처럼 즐기는 서비스 아이디어.",
    "tags": [
      "맛집 추천",
      "게임화",
      "서비스 구상"
    ],
    "problem": "주변 맛집을 찾는 과정을 게임처럼 즐기는 서비스 아이디어.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "맛집 탐색의 게임화를 콘셉트로 적었습니다. 적용할 게임 방식과 구체적인 기능은 미정입니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "맛집 탐색에 적용할 게임 규칙 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 맛집 탐색에 적용할 게임 규칙 결정"
    },
    "ideaOrigin": {
      "section": "웹·앱 아이디어",
      "summary": "주변 맛집을 찾는 과정을 게임처럼 즐기는 서비스 아이디어. 맛집 탐색의 게임화를 콘셉트로 적었습니다. 적용할 게임 방식과 구체적인 기능은 미정입니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-walking-growth",
    "title": "걸으면 업그레이드되는 앱",
    "shortTitle": "걸으면 업그레이드되는 앱",
    "category": "app",
    "kind": "app",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "걸을수록 앱 속 무언가가 성장하는 걷기 앱 아이디어.",
    "tags": [
      "걷기",
      "성장",
      "앱 구상"
    ],
    "problem": "걸을수록 앱 속 무언가가 성장하는 걷기 앱 아이디어.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "걷기와 성장의 연결을 적었습니다. 무엇을 성장시킬지는 미정입니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "성장 대상과 걷기 보상의 의미 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 성장 대상과 걷기 보상의 의미 결정"
    },
    "ideaOrigin": {
      "section": "웹·앱 아이디어",
      "summary": "걸을수록 앱 속 무언가가 성장하는 걷기 앱 아이디어. 걷기와 성장의 연결을 적었습니다. 무엇을 성장시킬지는 미정입니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-animal-care",
    "title": "작은 동물 친구들의 마음 돌봄 앱",
    "shortTitle": "작은 동물 친구들의 마음 돌봄 앱",
    "category": "app",
    "kind": "app",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "작은 동물 캐릭터가 마음을 돌봐주는 앱 콘셉트.",
    "tags": [
      "동물 캐릭터",
      "마음 돌봄",
      "앱 구상"
    ],
    "problem": "작은 동물 캐릭터가 마음을 돌봐주는 앱 콘셉트.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "작은 동물 친구들의 마음 돌봄이라는 방향을 적었습니다. 구체적인 기능과 방식은 미정이며 기특해와 동일한 서비스로 단정하지 않습니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "캐릭터의 돌봄 방식과 사용자가 남길 기록 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 캐릭터의 돌봄 방식과 사용자가 남길 기록 결정"
    },
    "ideaOrigin": {
      "section": "웹·앱 아이디어",
      "summary": "작은 동물 캐릭터가 마음을 돌봐주는 앱 콘셉트. 작은 동물 친구들의 마음 돌봄이라는 방향을 적었습니다. 구체적인 기능과 방식은 미정이며 기특해와 동일한 서비스로 단정하지 않습니다.",
      "checkedOn": "2026-11-21"
    }
  },
  {
    "id": "idea-fortune-judgement",
    "title": "점술가 인상 판정 게임",
    "shortTitle": "점술가 인상 판정 게임",
    "category": "game",
    "kind": "game",
    "track": "personal",
    "subject": null,
    "status": "아이디어 · 구현 전",
    "subtitle": "문서에 남긴 다음 작업의 씨앗",
    "summary": "점술가가 손님을 보고 판정하며, 결과가 뒤늦게 드러나거나 하루 점수로 나오는 게임. 실제 점술을 배우는 방향과 손님을 속이는 방향을 함께 구상했습니다.",
    "tags": [
      "점술",
      "판정",
      "사후 결과"
    ],
    "problem": "점술가가 손님을 보고 판정하며, 결과가 뒤늦게 드러나거나 하루 점수로 나오는 게임. 실제 점술을 배우는 방향과 손님을 속이는 방향을 함께 구상했습니다.",
    "role": "공유한 아이디어 문서의 콘셉트와 초기 규칙을 정리한 기획 단계입니다.",
    "activities": [
      "손님 판정의 결과를 나중에 확인하거나 하루 점수로 보여주는 방향입니다. 실제 점술을 배우는 방식과 손님을 속이는 방식을 함께 구상했습니다."
    ],
    "results": [
      "아이디어 문서에 콘셉트와 미정 항목 기록"
    ],
    "learning": [
      "판정의 기준과 결과를 확인하는 하루의 흐름 결정"
    ],
    "evidence": [],
    "scope": "Google Docs 아이디어 문서에 적힌 구상만 반영했습니다. 구현·실행·배포 결과는 확인되지 않았으며 대상 플랫폼과 세부 기능은 기획 과정에서 정할 항목입니다.",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "private": false,
    "isFork": false,
    "currentRepositoryAvailable": false,
    "lifecycle": {
      "state": "idea",
      "reason": "문서에 콘셉트를 남긴 아이디어 단계이며 구현 결과로 표시하지 않습니다.",
      "checkedOn": "2026-11-21",
      "sourceLabels": [
        "Google Docs"
      ],
      "next": "기획할 내용 · 판정의 기준과 결과를 확인하는 하루의 흐름 결정"
    },
    "ideaOrigin": {
      "section": "게임 아이디어",
      "summary": "점술가가 손님을 보고 판정하며, 결과가 뒤늦게 드러나거나 하루 점수로 나오는 게임. 실제 점술을 배우는 방향과 손님을 속이는 방향을 함께 구상했습니다. 손님 판정의 결과를 나중에 확인하거나 하루 점수로 보여주는 방향입니다. 실제 점술을 배우는 방식과 손님을 속이는 방식을 함께 구상했습니다.",
      "checkedOn": "2026-11-21"
    }
  }
];
export const learning = [
  {
    "id": "state",
    "title": "상태를 나누면 흐름이 보인다",
    "category": "게임 구조",
    "projectId": "no-save-love",
    "summary": "장면 전환을 지연하고 입력을 현재 장면에 전달하는 구조. 복잡한 게임 흐름을 상태 단위로 읽는 학습.",
    "body": "WinAPI 게임 노트에는 입력·업데이트·렌더링을 현재 장면으로 전달하고, 페이드 아웃이 끝난 뒤 장면을 교체하는 흐름이 정리되어 있습니다. 게임을 하나의 큰 함수로 읽기보다, 현재 상태와 전환 시점을 나누어 이해할 수 있는 사례입니다.",
    "reference": "학습 노트 · 상태 머신과 지연된 장면 전환"
  },
  {
    "id": "data",
    "title": "잘 돌아가는 코드에서, 다시 쓸 수 있는 패턴으로",
    "category": "자료구조",
    "projectId": "data-structures",
    "summary": "환형 리스트의 병합 정렬, 두 스택의 Undo/Redo, 정렬 리스트에서 균형 BST를 만드는 패턴 정리.",
    "body": "구현 코드 회고에는 환형 리스트를 선형으로 끊어 병합 정렬한 뒤 다시 연결하는 방식이 정리되어 있습니다. 출력 시간을 제거한 성능 측정, 빈 리스트의 불변식, 저장 파일 검증처럼 다시 작성할 때 고칠 점도 함께 기록되어 있습니다.",
    "reference": "학습 노트 · 자료구조 구현 회고"
  },
  {
    "id": "ai",
    "title": "AI 피드백에도 근거가 필요하다",
    "category": "AI 서비스",
    "projectId": "mal-sai",
    "summary": "평가가 실제 사용자 답장에 근거하는지 검사하고, 모의 응답과 실제 품질 검증의 경계를 구분.",
    "body": "말사이는 배경 대화와 사용자가 직접 보낸 답장을 분리합니다. 평가의 메시지 ID와 점수 범위·중복 항목을 검사하고, AI가 없는 체험 모드에서는 점수를 만들어내지 않습니다. 자동 검사 통과와 실제 학습 효과는 따로 확인해야 하는 항목으로 기록되어 있습니다.",
    "reference": "GitHub · 말사이 구현 포인트"
  },
  {
    "id": "perspective",
    "title": "보이는 크기를 규칙으로 만들기",
    "category": "컴퓨터그래픽스",
    "projectId": "out-of-scale",
    "summary": "원근·시점·그림자를 플레이어가 실험할 수 있는 퍼즐 규칙으로 연결.",
    "body": "원근 크기 변경 API와 달빛의 그림자 다리를 통해 좌표·카메라 계산을 직접 조작 가능한 게임으로 연결합니다. 군대 구간의 완료와 전체 방 구성은 구분해 기록합니다.",
    "reference": "GitHub · 게임 기획·팀 역할 / Codex · 구현 기록"
  },
  {
    "id": "noise-route",
    "title": "어둠 속에서도 읽을 수 있는 동선",
    "category": "2D 게임 프로그래밍",
    "projectId": "dead-route",
    "summary": "빛·소음·벽 가림과 배달 동선을 함께 설계하며 선택을 만들기.",
    "body": "손전등에 비친 부분과 벽 가림, 소음에 반응하는 좀비를 배달 경로에 연결합니다. 지도와 화면 사이의 정보가 어긋나지 않도록 실제 경로와 재시작 흐름을 검수합니다.",
    "reference": "GitHub · 개발 순서 / Codex · 지도·조명 작업"
  },
  {
    "id": "first-player",
    "title": "첫 플레이가 막히는 지점을 찾기",
    "category": "게임 검수",
    "projectId": "coffee",
    "summary": "처음 보는 플레이어의 주문·제조·수령 동선을 기준으로 안내와 상호작용을 보완.",
    "body": "독립 첫 플레이 검수에서 개점 안내와 제조 도구·태블릿의 막힘을 찾고 수정했습니다. 자동 검수와 하루 전체 수동 플레이를 같은 완료로 묶지 않고 남은 확인을 기록합니다.",
    "reference": "Codex · 독립 플레이와 수정 기록"
  },
  {
    "id": "web-android",
    "title": "같은 게임, 다른 입력과 화면",
    "category": "모바일 게임",
    "projectId": "campus-survivors",
    "summary": "웹과 Android의 공통 전투를 유지하면서 터치·선택 화면·저장을 따로 점검.",
    "body": "작은 가로 화면에서 전공 카드를 탐색하고 시작 무기를 선택하는 과정을 보완했습니다. 에뮬레이터 화면 검수와 실제 휴대전화의 완주 검수는 별도로 남깁니다.",
    "reference": "로컬 문서 · 구현 범위 / Codex · 웹·Android 검수"
  }
];
export const activity = [
  {
    "month": "03",
    "title": "창과 자료구조에서 출발",
    "text": "Windows 메시지 처리와 C++ 자료구조 실습을 저장소에 쌓기 시작했습니다.",
    "projectIds": [
      "windows-study",
      "data-structures"
    ],
    "source": "저장소 생성·실습 기록"
  },
  {
    "month": "05",
    "title": "배운 기초를 팀 게임으로",
    "text": "Win32 비주얼노벨에서 시나리오와 두 미니게임을 맡고, 팀 공동 프로그래밍을 진행했습니다.",
    "projectIds": [
      "no-save-love"
    ],
    "source": "저장소·팀 크레딧"
  },
  {
    "month": "07",
    "title": "일상과 맞닿은 앱으로 확장",
    "text": "금융 알림을 정리하는 Android 가계부와 1인칭 카페 게임 프로토타입을 개발했습니다.",
    "projectIds": [
      "automoney",
      "coffee"
    ],
    "source": "저장소·개발 브랜치"
  },
  {
    "month": "09",
    "title": "웹 서비스와 플랫폼을 경험",
    "text": "기특해의 토스 출시, 말사이의 AI 연습 흐름, 선행동과 팬 퀴즈의 웹 서비스 작업을 이어갔습니다.",
    "projectIds": [
      "giteukhae",
      "mal-sai",
      "good-deeds",
      "fan-check"
    ],
    "source": "출시 안내·구현 기록"
  },
  {
    "month": "10",
    "title": "상호작용을 더 깊이",
    "text": "Roblox 격투와 2D 친구 놀이터를 정리하고, 게임 조작·모션·효과음을 로컬 작업으로 다듬었습니다.",
    "projectIds": [
      "roundhouse",
      "friend-pet",
      "arcade"
    ],
    "source": "GitHub·로컬 후속 기록"
  },
  {
    "month": "11",
    "title": "기초를 플레이 가능한 장면으로",
    "text": "Dead Route의 배달·잠입과 팀 게임의 원근 착시 퍼즐을 개발하며, 수업에서 배운 좌표·카메라·충돌을 실제 장면에 연결했습니다.",
    "projectIds": [
      "dead-route",
      "out-of-scale"
    ],
    "source": "GitHub · Codex · 11월 구현·검수 기록"
  },
  {
    "month": "11",
    "title": "출시 이후와 새로운 방향",
    "text": "말사이의 토스 출시·후속 심사, 팬심 체크의 출제 개선을 확인했습니다. 친구고찌 기획은 종료·보존하고 학점 서바이버의 웹·Android 검수를 이어갔습니다.",
    "projectIds": [
      "mal-sai",
      "fan-check",
      "friend-pet",
      "campus-survivors"
    ],
    "source": "Codex · 로컬 문서 · 출시와 방향 전환 기록"
  },
  {
    "month": "11",
    "title": "대화와 경쟁의 새 프로토타입",
    "text": "철학 재판소와 해 지기 전에의 AI 대화, Academy Ranking과 최후의 방어선의 공간·경쟁 흐름을 개발했습니다.",
    "projectIds": [
      "philosophy-court",
      "some-story",
      "academy-ranking",
      "tower-defense"
    ],
    "source": "Codex · 로컬 구현·검수 문서"
  },
  {
    "month": "11",
    "title": "비공개 작업도 하나의 기록으로",
    "text": "School Dominion의 성장·권투와 Magic on Shift의 카페 디펜스를 별도 게임으로 정리했습니다. 최근 푸시와 로컬 후속 구현을 구분해 다음 작업을 기록합니다.",
    "projectIds": [
      "school-dominion",
      "magic-on-shift"
    ],
    "source": "GitHub · 로컬 문서 · 2026.11.21 확인"
  }
];
export const ideaNotes = [
  {
    "id": "doc-idea-1",
    "title": "소방관 게임",
    "projectId": "idea-firefighter",
    "summary": "의태화한 불을 몬스터로 표현하고 원념을 풀어 주는 소방관 액션 게임 구상.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-2",
    "title": "반려동물 간식 찾기",
    "projectId": "idea-pet-snacks",
    "summary": "강아지나 고양이가 간식을 찾아 몰래 꺼내는 과정을 게임으로 만드는 아이디어.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-3",
    "title": "1인칭 타워 디펜스",
    "projectId": "idea-first-person-defense",
    "summary": "1인칭 시점의 타워 디펜스라는 초기 게임 방향.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-4",
    "title": "대장장이 시뮬레이션",
    "projectId": "idea-blacksmith",
    "summary": "재료를 모아 무기를 만들고 용사에게 팔아 공방을 키우는 대장장이 시뮬레이션.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-5",
    "title": "점술가 인상 판정 게임",
    "projectId": "idea-fortune-judgement",
    "summary": "점술가가 손님을 보고 판정하며, 결과가 뒤늦게 드러나거나 하루 점수로 나오는 게임. 실제 점술을 배우는 방향과 손님을 속이는 방향을 함께 구상했습니다.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-6",
    "title": "1인칭 마피아",
    "projectId": "idea-first-person-mafia",
    "summary": "낮에는 돌아다니며 대화하고, 밤에는 마피아만 움직일 수 있는 1인칭 마피아 게임.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-7",
    "title": "물건 크기를 바꾸는 3D 착시 게임",
    "projectId": "out-of-scale",
    "summary": "1인칭에서 물건을 잡고 놓는 거리에 따라 크기가 달라지는 착시 퍼즐. 초기에는 확대·축소 총과 1~4번 인벤토리도 구상했습니다.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-8",
    "title": "로블록스 학교 정복 게임",
    "projectId": "school-dominion",
    "summary": "운동으로 능력치를 반자동 성장시키고 학생 NPC를 상대해 돈을 벌면서 여러 학교를 정복하는 게임 구상.",
    "section": "게임 아이디어"
  },
  {
    "id": "doc-idea-9",
    "title": "철학 재판소",
    "projectId": "philosophy-court",
    "summary": "철학자나 위인을 선택해 고민을 전하면, 실제 발언과 사상에 근거해 AI가 의견이나 판결을 내리는 서비스.",
    "section": "웹·앱 아이디어"
  },
  {
    "id": "doc-idea-10",
    "title": "게임처럼 즐기는 주변 맛집 추천",
    "projectId": "idea-food-discovery",
    "summary": "주변 맛집을 찾는 과정을 게임처럼 즐기는 서비스 아이디어.",
    "section": "웹·앱 아이디어"
  },
  {
    "id": "doc-idea-11",
    "title": "걸으면 업그레이드되는 앱",
    "projectId": "idea-walking-growth",
    "summary": "걸을수록 앱 속 무언가가 성장하는 걷기 앱 아이디어.",
    "section": "웹·앱 아이디어"
  },
  {
    "id": "doc-idea-12",
    "title": "시간을 애니메이션으로 보여주는 워치",
    "projectId": "watch",
    "summary": "숫자 대신 움직임으로 시간을 보여주는 워치 구상. 디자인과 대상 기기는 문서에서 미정입니다.",
    "section": "웹·앱 아이디어"
  },
  {
    "id": "doc-idea-13",
    "title": "작은 동물 친구들의 마음 돌봄 앱",
    "projectId": "idea-animal-care",
    "summary": "작은 동물 캐릭터가 마음을 돌봐주는 앱 콘셉트.",
    "section": "웹·앱 아이디어"
  }
];
