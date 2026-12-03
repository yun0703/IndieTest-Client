# IndieTest 클라이언트

인디게임 플레이테스트 플랫폼 IndieTest의 과제 제출용 클라이언트입니다. React로 화면을 구성하고, Vite로 개발하며, esbuild로 배포 파일을 만듭니다. 이 제출본은 기존 운영 저장소 커밋 `f8fce9c`에서 분리했습니다.

- [서버 저장소](https://github.com/yun0703/IndieTest-Server)
- [운영 데모](https://playtest-match.vercel.app/#home)
- [기존 운영 저장소](https://github.com/yun0703/Playtest_Match)

## 실행

Node.js 22 이상에서 다음 명령을 실행합니다.

```sh
npm ci
npm run dev
```

터미널에 표시된 주소를 엽니다. 환경 변수를 설정하지 않으면 브라우저에 저장되는 예시 데이터로 홈, 테스터, 개발자 화면을 살펴볼 수 있습니다.

실제 계정과 데이터베이스를 사용하려면 서버 저장소의 Supabase 설정 순서를 따릅니다. 이어서 이 폴더의 `.env.example`을 `.env.local`로 복사하고 같은 프로젝트의 URL과 공개 publishable key를 설정합니다. 서버 폴더에서도 `npm run dev`를 실행합니다. 클라이언트는 같은 주소의 `/api/auth` 요청을 로컬 서버(포트 8787)로 전달합니다.

프런트엔드는 Supabase Auth, RPC, Storage에 공개 키로 연결합니다. 로그인 제공자 확인은 별도 HTTP API에 요청합니다. 소셜 로그인과 이메일 발송을 실제로 사용하려면 해당 제공자의 인증 설정이 필요합니다.

## 코드 구성

| 경로 | 역할 |
| --- | --- |
| `src/main.jsx`, `src/controller.js` | 페이지 시작, 화면 이동, 사용자 동작 |
| `src/edition/`, `public/` | 홈 선반, 이미지, 테마 |
| `src/cloud.js`, `src/account-service.js`, `src/media-store.js` | 인증, 데이터 조회·저장, 파일 연결 |
| `src/feature-views.js`, `src/result-export.js` | 테스트 진행 화면, 결과 CSV |

게임 탐색과 찜, 게임 등록과 임시 저장, 참여 신청·승인, 설문·버그 제보, 결과 확인, 운영자 공지·문의 화면을 제공합니다.

```sh
npm test
npm run build
npm run preview
```

빌드 산출물은 `dist/`에 생성됩니다. 별도 Vercel 프런트엔드를 배포할 때는 두 공개 환경 변수를 설정하고, `vercel.json`의 `rewrites`에 `/api/auth/:path*`를 자체 배포한 서버의 `https://YOUR_SERVER_DOMAIN/api/auth/:path*`로 보내는 항목을 추가합니다. Supabase Auth에는 새 클라이언트 주소를 허용합니다.
