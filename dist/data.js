// GitHub와 로컬 문서를 확인하여 정리한 포트폴리오 스냅샷.
export const profile = {
  "name": "최윤서",
  "english": "Yoonseo Choi",
  "github": "https://github.com/yoon778",
  "email": "choiyoonseo@tukorea.ac.kr",
  "repoCount": 20,
  "projectCount": 24,
  "collectedOn": "2026-10-25"
};
export const projects = [
  {
    "id": "no-save-love",
    "repository": "26_WinAPI_No_Save_Love_Project",
    "title": "고백은 세이브 로드가 없다",
    "shortTitle": "No Save Love",
    "category": "game",
    "status": "팀 프로젝트",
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
    "scope": "팀 전체 구현과 개인 담당을 구분했습니다. 공통 시스템의 파일별 기여율은 확정하지 않았습니다.",
    "track": "team",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/26_WinAPI_No_Save_Love_Project",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-19",
    "commitsUrl": "https://github.com/yoon778/26_WinAPI_No_Save_Love_Project/commits/main"
  },
  {
    "id": "giteukhae",
    "repository": "giteukhae",
    "title": "기특해",
    "shortTitle": "기특해",
    "category": "app",
    "status": "토스 출시",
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
      "80자 기록과 동물별 말투의 칭찬 생성 흐름 구성",
      "기기 저장·백업·복구와 기록 기반 동물 해금",
      "월간 추억 카드와 단계별 가족사진 구성",
      "Apps in Toss 출시와 Vercel API 구성"
    ],
    "results": [
      "토스에서 열 수 있는 출시 링크 확보",
      "저장 실패·복원·기록 삭제에 대한 처리 코드와 테스트",
      "클라이언트 대체 응답과 서버 JSON Schema 검사"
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
    "scope": "출시 상태는 저장소의 공개 출시 안내와 토스 링크를 기준으로 정리했습니다. 이용자 수나 유지율은 집계 자료가 없습니다.",
    "track": "personal",
    "kind": "app",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/giteukhae",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-13",
    "commitsUrl": "https://github.com/yoon778/giteukhae/commits/main"
  },
  {
    "id": "mal-sai",
    "repository": "mal-sai",
    "title": "말사이",
    "shortTitle": "말사이",
    "category": "app",
    "status": "프로토타입",
    "subtitle": "대화하고, 돌아보고, 다시 시도하는 경험",
    "summary": "상황별 AI 대화와 힌트, 근거가 있는 피드백으로 표현을 연습하는 웹앱.",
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
      "상황 선택부터 대화·힌트·복기·재도전까지 구현",
      "대화 상대와 코칭 역할 분리, 근거 메시지 검사",
      "암호화한 SQLite 기록과 사용자별 조회·웹 세션 구성",
      "AI가 없는 체험 모드와 자동 검사 구성"
    ],
    "results": [
      "2026-10-13 기록 기준 자동 테스트 80개 통과",
      "5개 상황 × 3유형의 평가 기준 사례 30개 데이터 검사",
      "웹·토스 실행 구성과 배포 준비 문서"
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
    "scope": "테스트 수는 2026-10-13 저장소 기록입니다. 실제 AI 품질·학습 효과나 공개 서비스 출시를 뜻하지 않습니다. 화면은 로컬 체험 모드입니다.",
    "track": "personal",
    "kind": "web",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/mal-sai",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-13",
    "commitsUrl": "https://github.com/yoon778/mal-sai/commits/main"
  },
  {
    "id": "roundhouse",
    "repository": "roundhouse-roblox",
    "title": "ROUNDHOUSE",
    "shortTitle": "ROUNDHOUSE",
    "category": "game",
    "status": "프로토타입",
    "subtitle": "판정은 서버에서, 손맛은 화면에서",
    "summary": "연습부터 대전까지 연결한 Roblox 1:1 아케이드 격투 프로토타입.",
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
      "서버의 경기·피격 판정과 클라이언트 모션 분리",
      "입장·연습·라운드·재대전 흐름 구성",
      "로컬 후속 작업으로 3개 링·필살기·코스튬·효과음 확장"
    ],
    "results": [
      "GitHub에 v33 프로토타입과 재현 문서 보관",
      "2026-10-20 로컬 기록에 6클라이언트와 세 링 동시 경기 검사",
      "서버가 확인한 접촉에 타격음을 연결한 구현 기록"
    ],
    "learning": [
      "서버 권한 판정과 클라이언트 피드백의 역할 분리",
      "절차적 모션과 카메라 반응의 연결",
      "여러 경기의 상태를 독립적으로 유지하는 구조"
    ],
    "evidence": [
      {
        "label": "GitHub 구현과 실행 범위",
        "url": "https://github.com/yoon778/roundhouse-roblox/blob/main/README.md"
      }
    ],
    "localEvidence": "Projects/make_map_roblox/README.md · docs/analysis/v28-multi-ring/README.md · v31-audio/README.md",
    "scope": "2026-10-25 확인한 GitHub README는 v33입니다. 이미지는 이전 로컬 v28 Studio 화면이며, 검증 기록은 각 문서의 시점에 해당합니다. 공개 Roblox 출시를 의미하지 않습니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/roundhouse-roblox",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-24",
    "commitsUrl": "https://github.com/yoon778/roundhouse-roblox/commits/main"
  },
  {
    "id": "automoney",
    "repository": "AutoMoney",
    "title": "AutoMoney",
    "shortTitle": "AutoMoney",
    "category": "app",
    "status": "Android MVP",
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
    "scope": "Android MVP 구현 범위입니다. 실제 금융 계좌 연동이나 스토어 출시, 파싱 정확도 수치는 확인되지 않았습니다.",
    "track": "personal",
    "kind": "app",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "repoUrl": "https://github.com/yoon778/AutoMoney",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-13",
    "commitsUrl": "https://github.com/yoon778/AutoMoney/commits/main"
  },
  {
    "id": "fan-check",
    "repository": "f1-fan-check",
    "title": "팬심 체크",
    "shortTitle": "팬심 체크",
    "category": "app",
    "status": "공개 웹 링크",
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
      "문제은행과 무작위 출제·결과 이미지 생성을 분리",
      "문항 ID·보기·정답·출처·난이도 검사",
      "웹과 토스 어댑터 구성"
    ],
    "results": [
      "공개 서비스 링크와 로컬 재현 문서",
      "2026-10-12 기록 기준 14개 테스트·653문항 문제은행",
      "실제 로컬 풀이와 결과 화면 캡처"
    ],
    "learning": [
      "콘텐츠 데이터 검사와 편집 검토의 역할",
      "모바일 플레이와 결과 공유 흐름",
      "운영 서비스·저장소·로컬 검증 버전의 구분"
    ],
    "evidence": [
      {
        "label": "구현과 재현 범위",
        "url": "https://github.com/yoon778/f1-fan-check/blob/main/README.md"
      },
      {
        "label": "화면 촬영 조건",
        "url": "https://github.com/yoon778/f1-fan-check/blob/main/docs/images/README.md"
      }
    ],
    "scope": "문항 수와 화면은 2026-10-12 로컬 기록입니다. 현재 운영 서비스와 동일한 버전이라고 확인한 것은 아닙니다.",
    "track": "personal",
    "kind": "web",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": "https://github.com/yoon778/f1-fan-check",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/f1-fan-check/commits/main"
  },
  {
    "id": "coffee",
    "repository": "extra-shot-please",
    "branch": "yoon778/coffee-shop-simulator-prototype",
    "title": "Extra Shot, Please!",
    "shortTitle": "Extra Shot, Please!",
    "category": "game",
    "status": "개발 브랜치",
    "subtitle": "한 잔의 커피에서 하루의 영업까지",
    "summary": "직접 도구를 잡고 커피를 만들며 주문·수령·정산으로 이어지는 Unity 카페 시뮬레이터.",
    "tags": [
      "Unity",
      "C#",
      "URP"
    ],
    "problem": "제조 도구의 상태와 주문·손님의 상태가 엇갈려도 영업 흐름을 회복할 수 있어야 했습니다.",
    "activities": [
      "1인칭 집기·배치·분쇄·탬핑·추출 흐름",
      "주문 접수와 손님 이동·수령·매출 반영",
      "영업 마감·결과·저장과 다음 영업일 연결"
    ],
    "results": [
      "개발 브랜치에 커피 3종과 하루 영업 흐름 구현",
      "픽업 직전 컵이 사라지는 상황의 취소·복구 처리",
      "2026-10-12 Unity 촬영·회귀 검사 기록"
    ],
    "learning": [
      "게임 오브젝트 수명과 주문 상태의 분리",
      "상호작용 중 예외 상황에서의 복구",
      "모델 교체 뒤 기존 게임 로직을 유지하는 연결"
    ],
    "evidence": [
      {
        "label": "후속 개발 브랜치의 구현·검증",
        "url": "https://github.com/yoon778/extra-shot-please/blob/yoon778/coffee-shop-simulator-prototype/README.md"
      }
    ],
    "scope": "main의 초기 그레이박스와 후속 개발 브랜치는 다릅니다. 상세 내용은 개발 브랜치 기준이며 공개 출시 상태가 아닙니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": "https://github.com/yoon778/extra-shot-please/tree/yoon778/coffee-shop-simulator-prototype",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/extra-shot-please/commits/yoon778/coffee-shop-simulator-prototype"
  },
  {
    "id": "good-deeds",
    "repository": "seonhaengdong",
    "title": "선행동",
    "shortTitle": "선행동",
    "category": "app",
    "status": "공개 웹 링크",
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
    "evidence": [
      {
        "label": "서비스 구성과 검증 기록",
        "url": "https://github.com/yoon778/seonhaengdong/blob/main/README.md"
      }
    ],
    "scope": "나무와 숲은 기록을 표현한 것입니다. 실제 식재·탄소 절감 성과나 사용자 수로 해석하지 않습니다.",
    "track": "personal",
    "kind": "web",
    "subject": null,
    "development": null,
    "previousAttempts": [
      {
        "title": "혜택줍",
        "label": "보류·보존",
        "reason": "선행동 README에 2026-09-10부터 개발을 보류한다고 명시했습니다. 탐색·보관함·로컬 실행 구현이 남아 있어 시작만 한 작업과 구분합니다.",
        "url": "https://github.com/yoon778/seonhaengdong/blob/main/README.md"
      }
    ],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": "https://github.com/yoon778/seonhaengdong",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/seonhaengdong/commits/main"
  },
  {
    "id": "friend-pet",
    "repository": "damagojji",
    "title": "친구고찌",
    "shortTitle": "친구고찌",
    "category": "game",
    "status": "로컬 후속 작업",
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
    "evidence": [
      {
        "label": "GitHub 프로토타입",
        "url": "https://github.com/yoon778/damagojji/blob/main/README.md"
      }
    ],
    "localEvidence": "Projects/damagojji/README.md",
    "scope": "이미지는 GitHub 문서용 자체 데모입니다. 최신 로컬 구현과 다르며, 실제 친구 사진이나 AI 생성 결과가 아닙니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": "https://github.com/yoon778/damagojji",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/damagojji/commits/main"
  },
  {
    "id": "nbbang",
    "repository": "nbbang-battle",
    "title": "N빵배틀",
    "shortTitle": "N빵배틀",
    "category": "game",
    "status": "프로토타입",
    "subtitle": "한 대의 휴대폰으로 즐기는 식사비 게임",
    "summary": "2~8명이 차례로 반응속도 게임을 하고 순위별 예상 납부액을 확인하는 PWA.",
    "tags": [
      "React",
      "TypeScript",
      "PWA",
      "Vitest"
    ],
    "problem": "게임 전에 금액을 이해하고, 새로고침해도 여러 사람의 진행을 이어갈 수 있어야 했습니다.",
    "activities": [
      "참가자·금액 설정과 시작 전 납부액 미리보기",
      "반응시간·부정 출발·동점 처리",
      "탭 내 상태 복구와 앱 셸 캐시"
    ],
    "results": [
      "금액 확인부터 플레이·순위 결과까지 연결",
      "동점 재대결·공동 순위 분담 규칙 구현",
      "모바일 반응형 개선 커밋"
    ],
    "learning": [
      "금액 계산의 예외와 사용자 사전 확인",
      "한 기기에서 이어가는 다인 플레이 상태",
      "PWA 캐시와 세션 복구"
    ],
    "evidence": [
      {
        "label": "플레이 흐름과 구현",
        "url": "https://github.com/yoon778/nbbang-battle/blob/main/README.md"
      }
    ],
    "scope": "예상 분담액을 계산하는 게임입니다. 실제 결제·송금은 수행하지 않습니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": "https://github.com/yoon778/nbbang-battle",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/nbbang-battle/commits/main"
  },
  {
    "id": "run-art",
    "repository": "appintoss_runningapp",
    "title": "런아트",
    "shortTitle": "런아트",
    "category": "app",
    "status": "프로토타입",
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
    "evidence": [
      {
        "label": "구현과 실행 조건",
        "url": "https://github.com/yoon778/appintoss_runningapp/blob/main/README.md"
      }
    ],
    "scope": "경로 탐색 프로토타입입니다. 샘플 코스는 실제 완주 성과를 의미하지 않습니다.",
    "track": "personal",
    "kind": "app",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "repoUrl": "https://github.com/yoon778/appintoss_runningapp",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/appintoss_runningapp/commits/main"
  },
  {
    "id": "windows-study",
    "repository": "26_2_1_WindowProgramming",
    "title": "Windows 프로그래밍",
    "shortTitle": "Windows 프로그래밍",
    "category": "study",
    "status": "수업·실습",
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
    "evidence": [
      {
        "label": "실습 범위와 실행 안내",
        "url": "https://github.com/yoon778/26_2_1_WindowProgramming/blob/main/README.md"
      }
    ],
    "scope": "수업 실습 모음입니다. 전체 예제의 빌드·실행을 이번 포트폴리오 작업에서 재검증하지 않았습니다.",
    "track": "learning",
    "kind": null,
    "subject": "Windows 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/26_2_1_WindowProgramming",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/26_2_1_WindowProgramming/commits/main"
  },
  {
    "id": "data-structures",
    "repository": "26_2_1_DataStructures",
    "title": "자료구조",
    "shortTitle": "자료구조",
    "category": "study",
    "status": "수업·실습",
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
    "evidence": [
      {
        "label": "실습 구성",
        "url": "https://github.com/yoon778/26_2_1_DataStructures/blob/main/README.md"
      }
    ],
    "localEvidence": "Knowledge/My Second Brain/10 University/2_1_datastrucer/자료구조 - 구현 코드 회고.md",
    "scope": "코드 회고를 바탕으로 정리한 학습입니다. 성능 향상 배수나 모든 과제의 통과를 주장하지 않습니다.",
    "track": "learning",
    "kind": null,
    "subject": "자료구조",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/26_2_1_DataStructures",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/26_2_1_DataStructures/commits/main"
  },
  {
    "id": "graphics-study",
    "repository": "26_2_computer-graphics",
    "title": "컴퓨터그래픽스 기초",
    "shortTitle": "컴퓨터그래픽스 기초",
    "category": "study",
    "status": "수업·실습",
    "subtitle": "행렬과 좌표를 코드로 다루기",
    "summary": "행렬·문자열·3차원 좌표와 간단한 게임 규칙을 다룬 C++ 기초 실습.",
    "tags": [
      "C++",
      "행렬",
      "좌표"
    ],
    "activities": [
      "행렬 곱·행렬식과 문자열 처리",
      "3차원 점의 거리 계산·정렬",
      "카드 게임과 문자 격자의 도형 명령 처리"
    ],
    "results": [
      "과제별 소스와 규칙 검사 코드 보관"
    ],
    "learning": [
      "수학 연산을 자료 표현과 연결",
      "독립 진입점과 과제별 빌드 구성"
    ],
    "evidence": [
      {
        "label": "과제와 확인 범위",
        "url": "https://github.com/yoon778/26_2_computer-graphics/blob/main/README.md"
      }
    ],
    "scope": "현재 저장소의 기초 계산·자료 처리 범위입니다. 고급 렌더러 제작 경험으로 확대하지 않습니다.",
    "track": "learning",
    "kind": null,
    "subject": "컴퓨터그래픽스",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/26_2_computer-graphics",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/26_2_computer-graphics/commits/main"
  },
  {
    "id": "star-catcher",
    "repository": "26_2_2d-programming",
    "title": "별 받기",
    "shortTitle": "별 받기",
    "category": "study",
    "status": "수업·실습",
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
    "evidence": [
      {
        "label": "조작과 실행",
        "url": "https://github.com/yoon778/26_2_2d-programming/blob/main/README.md"
      }
    ],
    "track": "learning",
    "kind": null,
    "subject": "2D 게임 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/26_2_2d-programming",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/26_2_2d-programming/commits/main",
    "scope": "저장소의 학습·구현 기록을 기준으로 정리했습니다. 이번 작업에서 원본 프로젝트의 전체 실행을 재검증한 것은 아닙니다."
  },
  {
    "id": "2d-course",
    "repository": "2DGP-2023184034",
    "title": "2D 게임 프로그래밍",
    "shortTitle": "2D 게임 프로그래밍",
    "category": "study",
    "status": "수업 저장소 포크",
    "subtitle": "수업 예제를 따라 읽고 확장한 기록",
    "summary": "한국공학대학교 2D 게임 프로그래밍 수업 저장소를 포크한 학습 기록.",
    "tags": [
      "Python",
      "pico2d",
      "수업 포크"
    ],
    "activities": [
      "수업 예제와 강의별 소스 정리",
      "원본 수업 저장소의 변경 사항 병합"
    ],
    "results": [
      "수업 예제와 개인 정리 커밋 보관"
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
    "lastCommit": "2026-10-13",
    "commitsUrl": "https://github.com/yoon778/2DGP-2023184034/commits/main"
  },
  {
    "id": "drill-09",
    "repository": "DRILL_09",
    "title": "DRILL 09",
    "shortTitle": "DRILL 09",
    "category": "study",
    "status": "수업·실습",
    "subtitle": "움직임을 입력과 시간으로 나누기",
    "summary": "방향키 이동·스프라이트 애니메이션·화면 경계를 익힌 pico2d 과제.",
    "tags": [
      "Python",
      "pico2d",
      "애니메이션"
    ],
    "activities": [
      "대각선·동시 입력을 집합으로 관리",
      "경과 시간에 따른 이동과 애니메이션 갱신",
      "경계 제한과 포커스 상실 시 입력 초기화"
    ],
    "results": [
      "실행 코드·이미지 경로·오류 안내를 갖춘 과제"
    ],
    "learning": [
      "입력 상태와 실제 이동의 분리",
      "프레임 속도에 덜 의존하는 움직임"
    ],
    "evidence": [
      {
        "label": "구현과 조작",
        "url": "https://github.com/yoon778/DRILL_09/blob/main/README.md"
      }
    ],
    "track": "learning",
    "kind": null,
    "subject": "2D 게임 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/DRILL_09",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/DRILL_09/commits/main",
    "scope": "저장소의 학습·구현 기록을 기준으로 정리했습니다. 이번 작업에서 원본 프로젝트의 전체 실행을 재검증한 것은 아닙니다."
  },
  {
    "id": "lec-11",
    "repository": "2023184034_lec11",
    "title": "LEC 11 · 공 움직임",
    "shortTitle": "LEC 11",
    "category": "study",
    "status": "수업·실습",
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
    "scope": "README가 없어 최근 커밋 메시지로 확인한 범위만 정리했습니다. 상세 과제 목표와 개인 회고는 보완할 항목입니다.",
    "track": "learning",
    "kind": null,
    "subject": "2D 게임 프로그래밍",
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/2023184034_lec11",
    "private": false,
    "isFork": false,
    "lastCommit": "2026-10-14",
    "commitsUrl": "https://github.com/yoon778/2023184034_lec11/commits/main"
  },
  {
    "id": "arcade",
    "repository": "after-school-arcade",
    "title": "방과후 오락실",
    "shortTitle": "방과후 오락실",
    "category": "game",
    "status": "프로토타입",
    "subtitle": "팬을 움직이는 손맛을 실험하다",
    "summary": "볶음밥과 계란프라이를 소재로 팬 조작·투척·충돌을 실험한 브라우저 게임.",
    "tags": [
      "JavaScript",
      "3D 프로토타입",
      "Web Audio"
    ],
    "activities": [
      "음식 선택부터 3D 게임 진입·복귀 연결",
      "팬 접촉·투척·착지와 계란 출렁임 조정",
      "최고 기록·완성 횟수·음소거 저장"
    ],
    "results": [
      "두 음식의 3D 프로토타입과 기존 2D 보존본",
      "냉장고 전환과 동작 줄이기 설정 지원"
    ],
    "learning": [
      "물리 판정과 시각적 변형의 분리",
      "조작 반응과 효과음을 함께 다듬는 과정"
    ],
    "evidence": [
      {
        "label": "플레이와 실행 범위",
        "url": "https://github.com/yoon778/after-school-arcade/blob/main/README.md"
      }
    ],
    "localEvidence": "Projects/after_school_arcade/README.md",
    "scope": "2026-10-25 GitHub 저장소와 로컬 README에서 플레이 흐름을 확인했습니다. 공개 서비스 출시를 뜻하지 않습니다.",
    "track": "personal",
    "kind": "game",
    "subject": null,
    "development": null,
    "previousAttempts": [],
    "year": "2026",
    "role": "저장소의 코드·README·커밋에 남은 활동을 정리했습니다. 세부 개인 역할은 회고에서 보완할 수 있습니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": "https://github.com/yoon778/after-school-arcade",
    "private": true,
    "isFork": false,
    "lastCommit": "2026-10-24",
    "commitsUrl": "https://github.com/yoon778/after-school-arcade/commits/main"
  },
  {
    "id": "operating-systems",
    "title": "운영체제 학습실",
    "shortTitle": "운영체제",
    "category": "study",
    "status": "수업·실습",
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
      "개념·숙제·계산·복습 흐름을 갖춘 로컬 학습 웹"
    ],
    "learning": [
      "CPU 가상화와 프로세스 실행 흐름",
      "페이징·TLB·페이지 교체 정책의 차이",
      "공식 실험과 단순화한 학습 모델의 구분"
    ],
    "evidence": [],
    "localEvidence": "Knowledge/My Second Brain/10 University/2_2_operatingsystem/운영체제_학습웹/사용안내.md",
    "scope": "로컬 사용 안내와 학습 자료를 확인한 요약입니다. 교재 원본 구현을 개인 개발 성과로 계산하지 않으며, 이번 포트폴리오 작업에서 모든 숙제를 다시 실행하지 않았습니다.",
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
    "commitsUrl": null
  },
  {
    "id": "algorithms",
    "title": "알고리즘 학습실",
    "shortTitle": "알고리즘",
    "category": "study",
    "status": "수업·실습",
    "subtitle": "코드의 실행 순서와 비용을 함께 살펴보기",
    "summary": "수업 코드의 개념·실행 추적·호출 횟수·연습 문제와 오답을 정리한 알고리즘 학습 자료.",
    "tags": [
      "알고리즘",
      "Python",
      "실행 추적",
      "복잡도"
    ],
    "activities": [
      "수업 참고 코드와 개념·실행 추적 정리",
      "빈칸·출력·호출 횟수·OX 문제로 복습",
      "학습 기록과 오답 재도전 흐름 구성"
    ],
    "results": [
      "20개 단원의 개념과 연습을 담은 로컬 학습실"
    ],
    "learning": [
      "알고리즘의 실행 흐름과 연산 횟수",
      "시각화 함수 호출과 실제 비교·교환의 구분"
    ],
    "evidence": [],
    "localEvidence": "Knowledge/My Second Brain/10 University/2_2_algorithm/알고리즘_학습웹/사용안내.md",
    "scope": "교수님 수업 저장소를 참고한 학습 자료입니다. 원본 수업 코드를 독자 구현으로 표시하지 않습니다. 기록된 학습실 구성과 실제 개인 숙련도는 구분합니다.",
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
    "commitsUrl": null
  },
  {
    "id": "game-math",
    "title": "게임수학 · 매개변수 곡선",
    "shortTitle": "게임수학",
    "category": "study",
    "status": "수업·실습",
    "subtitle": "수식의 흐름을 설명할 수 있는 말로 정리하기",
    "summary": "매개변수 곡선 단원의 슬라이드 범위와 수식·예시를 설명하는 발표 준비 자료.",
    "tags": [
      "게임수학",
      "매개변수 곡선",
      "발표 준비"
    ],
    "activities": [
      "제공된 슬라이드와 참고 영상 범위 구분",
      "수식·풀이의 낭독 대본과 판서 지시 작성",
      "설명 순서와 영상 대조 메모 정리"
    ],
    "results": [
      "긴 버전과 간결 버전의 발표용 녹화 대본"
    ],
    "learning": [
      "매개변수에 따른 곡선 표현",
      "수식·풀이·화면 전환의 설명 순서"
    ],
    "evidence": [],
    "localEvidence": "Knowledge/My Second Brain/10 University/2_2_gamemath/발표준비/6-1_매개변수곡선/게임수학_6-1_간결녹화대본.md",
    "scope": "발표 준비 문서의 존재와 범위를 확인했습니다. 촬영 완료, 제출 완료나 평가 결과는 확인하지 않았습니다.",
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
    "commitsUrl": null
  },
  {
    "id": "watch",
    "title": "Watch Animation",
    "shortTitle": "Watch Animation",
    "category": "experiment",
    "status": "기술 검증",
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
    "localEvidence": "Projects/watch_animation/watchface/README.md",
    "scope": "기술 검증 단계입니다. 배터리 목표 달성, Apple Watch 구현, 제품 출시를 확인한 것은 아닙니다.",
    "track": "experiment",
    "kind": "app",
    "subject": null,
    "development": {
      "phase": "early",
      "label": "초기 착수",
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
    "commitsUrl": null
  },
  {
    "id": "video",
    "title": "숏폼 영상 실험",
    "shortTitle": "숏폼 영상 실험",
    "category": "experiment",
    "status": "활동 자료",
    "subtitle": "짧은 영상으로 살펴보는 또 다른 표현",
    "summary": "로컬 폴더에 보관한 짧은 영상 결과물과 실험 자료.",
    "tags": [
      "영상",
      "콘텐츠 실험"
    ],
    "activities": [
      "make_vidio 폴더의 영상 결과물 3개 확인"
    ],
    "results": [
      "MP4 자료 보관"
    ],
    "learning": [],
    "evidence": [],
    "localEvidence": "Projects/make_vidio/output/downloads",
    "scope": "영상 파일의 존재만 확인했습니다. 제작 도구·직접 제작 범위·성과는 아직 확인되지 않아 추가 회고가 필요합니다.",
    "track": "experiment",
    "kind": null,
    "subject": null,
    "development": {
      "phase": "unverified",
      "label": "범위 확인 필요",
      "reason": "영상·이미지 결과물은 있으나 제작 코드와 직접 제작 범위를 확인할 자료가 부족해 초기 착수나 완료로 단정하지 않습니다."
    },
    "previousAttempts": [],
    "year": "2026",
    "role": "로컬 자료에서 확인한 활동입니다.",
    "problem": "학습하거나 실험한 주제를 실제 코드와 결과물로 연결한 작업입니다.",
    "repoUrl": null,
    "private": false,
    "isFork": false,
    "lastCommit": null,
    "commitsUrl": null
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
    "reference": "Knowledge · 상태 머신과 지연된 장면 전환"
  },
  {
    "id": "data",
    "title": "잘 돌아가는 코드에서, 다시 쓸 수 있는 패턴으로",
    "category": "자료구조",
    "projectId": "data-structures",
    "summary": "환형 리스트의 병합 정렬, 두 스택의 Undo/Redo, 정렬 리스트에서 균형 BST를 만드는 패턴 정리.",
    "body": "구현 코드 회고에는 환형 리스트를 선형으로 끊어 병합 정렬한 뒤 다시 연결하는 방식이 정리되어 있습니다. 출력 시간을 제거한 성능 측정, 빈 리스트의 불변식, 저장 파일 검증처럼 다시 작성할 때 고칠 점도 함께 기록되어 있습니다.",
    "reference": "Knowledge · 자료구조 - 구현 코드 회고"
  },
  {
    "id": "ai",
    "title": "AI 피드백에도 근거가 필요하다",
    "category": "AI 서비스",
    "projectId": "mal-sai",
    "summary": "평가가 실제 사용자 답장에 근거하는지 검사하고, 모의 응답과 실제 품질 검증의 경계를 구분.",
    "body": "말사이는 배경 대화와 사용자가 직접 보낸 답장을 분리합니다. 평가의 메시지 ID와 점수 범위·중복 항목을 검사하고, AI가 없는 체험 모드에서는 점수를 만들어내지 않습니다. 자동 검사 통과와 실제 학습 효과는 따로 확인해야 하는 항목으로 기록되어 있습니다.",
    "reference": "GitHub · 말사이 구현 포인트"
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
  }
];
