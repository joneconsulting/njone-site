# njone-site

(주)엔제이원컴퍼니 회사 홈페이지 — https://www.joneconsulting.co.kr

Next.js 16 App Router + next-intl(한국어 `/ko/`, 영어 `/en/`)를 **정적 사이트로 내보내** GitHub Pages에 배포한다.
게임 소개·지원·개인정보처리방침은 https://games.joneconsulting.co.kr (저장소 `joneconsulting/njone-games`).

## 실행

```bash
npm ci
npm run dev       # http://localhost:3000/ko
npm run build     # out/ 에 정적 사이트 생성
npm run lint
```

## 콘텐츠 수정 (문구·수치)

- 화면 문구는 모두 `messages/ko.json`, `messages/en.json`에 있다. 고쳐서 `main`에 올리면 2~3분 뒤 사이트에 반영된다.
- 실적·회사 수치 데이터: `lib/work-data.ts`, `lib/company-data.ts`.
- 확정 전이라 비워 둔 값 (빈 문자열이면 화면에서 숨김):
  - `solutions.autograph.metric` — AutoGraph 성능 수치
  - `solutions.dataspider.partnership` — DataSpider 파트너십 표기
- 홈 게임 카드(`home.games[].path`): games 사이트 경로. SkyRoute는 games에 페이지가 생기면 `/skyroute/`(영어 `/en/skyroute/`)로 바꾼다. 지금은 게임 목록으로 연결.
- 회사 상호·주소·메일(`company.*`)은 D-U-N-S·Apple·Google Play 개발자 정보와 같게 유지한다.

## 정적 배포 규칙

- `next.config.ts`: `output: 'export'`, `trailingSlash: true`, 이미지 최적화 끔.
- 정적 내보내기에서는 proxy(미들웨어)·redirects·Server Actions·API Route를 쓸 수 없다.
- 서버 페이지는 맨 앞에서 `useStaticLocale(params)`(`lib/static-locale.ts`)를 호출한다. 빠뜨리면 빌드가 실패한다.
- `/`는 `public/index.html`이 브라우저 언어에 따라 `/ko/` 또는 `/en/`으로 보낸다.
- `public/CNAME`(도메인), `public/pixel-ace/`·`public/en/pixel-ace/`(옛 게임 주소 → games 이동)는 지우지 않는다.
- `docs/`(회사소개서 PDF·시안)는 공개 저장소에 올리지 않는다 (.gitignore).

## 배포

`main`에 push → GitHub Actions(`.github/workflows/deploy.yml`)가 lint → build → Pages 배포. PR에서는 lint·build만 한다.
Pages 설정: Source = GitHub Actions, Custom domain = `www.joneconsulting.co.kr`, Enforce HTTPS.

## DNS (카페24 → 도메인 관리 → DNS 관리)

메일(MX) 기록은 건드리지 않는다.

| 이름                       | 종류  | 값                       |
| -------------------------- | ----- | ------------------------ |
| `@` (joneconsulting.co.kr) | A     | 185.199.108.153          |
| `www`                      | CNAME | joneconsulting.github.io |
| `games`                    | CNAME | joneconsulting.github.io |
| `*`                        | CNAME | joneconsulting.co.kr     |

- 카페24는 `@` A 기록을 하나만 받는다.
- 확인: `dig +short www.joneconsulting.co.kr`, `curl -I https://www.joneconsulting.co.kr`
