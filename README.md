# 빙글빙글, 나의 땡스! (연말 공동 나눔 캠페인 돌림판)

주소: https://cgn210-alt.github.io/cgn-thanks-wheel/

관리자: https://cgn210-alt.github.io/cgn-thanks-wheel/admin.html (마스터 cgn210@cgnmail.net 구글 로그인)

- 탐앤탐스가 후원하는 연말 공동 나눔 캠페인 돌림판입니다.
- 게시판(주소 끝 `?view=board`)이나 그냥 주소로 열면 직원 체험용입니다. 쿠폰은 뽑히지 않습니다.
- 개인 참여 링크(`?t=개인코드`)로 연 사람만 한 번 실제 추첨을 합니다. 남은 쿠폰(커피 18 · 프레즐 세트 5) 중에서 뽑히므로 23명이 참여하면 쿠폰이 정확히 다 나가고 자동 마감됩니다.
- 데이터는 Firebase cgn-apple 프로젝트의 `thanksWheel` 경로에 저장됩니다. 보안 규칙은 cgn-apple 저장소의 `database.rules.json`에 함께 들어 있습니다.
- 참여자 이름은 공개 저장소에 넣지 않습니다. 명단 원본은 jjr-workspace `자료\cgn-thanks-wheel\참여자명단.txt`에 있고, 관리자 화면에 붙여 넣으면 Firebase(마스터만 읽기 가능)에 저장됩니다.

## 진행 순서

1. Firebase 콘솔 > cgn-apple > Realtime Database > 규칙에 cgn-apple 저장소의 `database.rules.json` 전체를 붙여 넣고 게시
2. 관리자 화면 로그인 → '추첨 준비' → 명단 붙여 넣고 '참여 링크 만들기'
3. '링크 전체 복사'로 23명에게 개인 링크 전달, 게시판에는 '게시판에 올릴 코드' 사용
4. 관리자 화면에서 누가 무엇에 당첨됐는지 보고 쿠폰 지급
- 돌림판이 멈추면 암탉 소리가 난 뒤 "커피 당첨!" / "프레즐 세트 당첨!" 음성 안내가 나옵니다.

## 소리 파일 바꾸기

같은 폴더에 아래 파일을 넣으면 기본 소리 대신 그 파일이 재생됩니다.

- `hen.mp3`: 암탉 소리 (없으면 코드로 만든 소리)
- `voice-coffee.mp3`, `voice-pretzel.mp3`: 당첨 안내 음성 (없으면 브라우저 한국어 음성)

## 올리기

이 폴더의 `사이트-올리기.bat`를 실행합니다.
