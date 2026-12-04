# IndieTest Client

IndieTest는 인디게임 개발자가 출시 전 테스트를 열고, 테스터가 게임을 플레이한 뒤 설문과 버그 제보를 남기는 웹 서비스입니다. 이 저장소에는 방문자, 테스터, 개발자, 운영자가 사용하는 화면과 브라우저에서 실행되는 코드가 있습니다.

[운영 데모](https://playtest-match.vercel.app/) · [서버 저장소](https://github.com/yun0703/IndieTest-Server)

운영 배포는 클라이언트와 서버 저장소를 합친 구성입니다.

## 주요 기능

| 사용자 | 할 수 있는 일 |
| --- | --- |
| 방문자 | 홈 하단에서 모집 중인 게임을 최대 6개 봅니다. **더 많은 게임 보기**를 누르면 테스터 화면의 전체 모집 목록으로 이동해 장르·플랫폼·검색어로 게임을 찾을 수 있습니다. 개발자가 익명 참여를 허용한 공개 WebGL 게임에는 게스트로 참여할 수 있습니다. |
| 테스터 | 게임을 찜하고 모집 방식에 따라 신청합니다. 내 참여 현황과 승인 알림에서 다음 단계로 이동하고, 플레이 후 설문과 버그 제보를 제출합니다. |
| 개발자 | 테스트 목표, 설문, 빌드, 스크린샷·영상, 정원과 마감일을 등록합니다. 작성 중인 내용은 임시 저장할 수 있고, 모집을 시작한 뒤에는 신청 처리, 빌드별 결과 확인, 버그 상태 갱신, CSV 내보내기를 할 수 있습니다. |
| 운영자 | 공지사항을 게시하고, 게임 신고와 사이트 문의를 확인합니다. 운영자 게임 관리 또는 테스트 참여 화면에서 게임을 숨기고 개발자에게 사유를 알릴 수 있습니다. |

이메일로 가입할 때 아이디, 비밀번호, 닉네임, 이메일을 입력합니다. 인증 메일의 링크를 확인한 뒤 아이디나 이메일로 로그인할 수 있습니다. 계정 설정에서는 기존 로그인 정보와 별도로 아주대 이메일을 인증할 수 있습니다.

소셜 로그인, 닉네임 수정, 이메일 계정의 비밀번호 복구, 한국어·영어 전환, 밝은·어두운 테마도 제공합니다.

**네이버 로그인은 테스트 모드**입니다. 등록된 네이버 테스트 계정만 이용할 수 있으며, 다른 사용자는 Google 또는 이메일로 가입하고 로그인할 수 있습니다.

## 기술 스택과 구조

- **React · JavaScript · CSS**로 화면과 사용자 흐름을 구성합니다.
- **Vite**로 로컬에서 실행하고 **esbuild**로 배포 파일을 생성합니다.
- **Supabase JS**로 인증, 데이터 요청, 첨부파일을 연결합니다. 소셜 로그인 제공자의 상태는 Node.js API에서 가져옵니다.

| 경로 | 역할 |
| --- | --- |
| [src/main.jsx](src/main.jsx), [src/controller.js](src/controller.js) | 앱 시작, 화면 전환, 사용자 동작 |
| [src/edition/](src/edition/), [public/](public/) | 홈 선반, 화면 스타일, 이미지 |
| [src/account.js](src/account.js), [src/account-controls.js](src/account-controls.js), [src/account-service.js](src/account-service.js) | 가입·로그인 화면, 계정 설정과 아주대 이메일 인증 요청 |
| [src/cloud.js](src/cloud.js), [src/media-store.js](src/media-store.js) | 데이터 요청과 미디어 처리 |
| [src/feature-views.js](src/feature-views.js), [src/result-export.js](src/result-export.js) | 참여·피드백 화면과 결과 CSV |

## 로컬 실행

Node.js 22 이상을 사용합니다. 클라이언트 폴더에서 다음 명령을 실행하고 터미널에 표시된 주소를 엽니다.

```sh
npm ci
npm run dev
```

기본 실행은 예시 데이터로 동작합니다. 실제 계정과 데이터를 연결하려면 [서버 README](https://github.com/yun0703/IndieTest-Server#readme)에 따라 별도 Supabase 프로젝트와 로컬 서버를 준비합니다. 클라이언트의 `.env.example`을 `.env.local`로 복사해 해당 프로젝트의 URL과 공개 publishable key를 설정합니다. 개발 서버는 인증 API 요청을 로컬 서버로 전달합니다.

## 테스트 및 빌드

```sh
npm test
npm run build
npm run preview
```

테스트는 기본 화면, 설정과 번역, 참여·피드백 흐름, 계정 관리, CSV 생성 등을 확인합니다. 빌드 결과는 `dist/`에 생성됩니다.
