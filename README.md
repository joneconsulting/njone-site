# njone-site

(주)엔제이원컴퍼니 공개 웹사이트. GitHub Pages로 `https://www.joneconsulting.co.kr`에 배포한다.
회사 정보(스토어 개발자 연락처, Apple 조직 계정 심사용)만 둔다. 새 회사 홈페이지는 #1.
게임 소개·지원·개인정보처리방침은 https://games.joneconsulting.co.kr (저장소 `joneconsulting/njone-games`).

## 구조

```
index.html              회사 소개 (한국어)
en/index.html           회사 소개 (English)
pixel-ace/              → games.joneconsulting.co.kr/pixel-ace/ 이동 안내 (옛 주소 유지)
en/pixel-ace/           → games.joneconsulting.co.kr/en/pixel-ace/
404.html
assets/style.css
CNAME                   www.joneconsulting.co.kr
```

빌드 단계 없음. 파일을 고치고 `main`에 push하면 1~2분 뒤 반영된다.
새 게임은 njone-games에 `games/<id>.json`을 추가한다 (이 저장소는 손대지 않음).

## 회사 정보 (D-U-N-S·스토어와 똑같이 유지)

- 영문 상호·주소를 바꾸면 D-U-N-S, Apple, Google Play 개발자 정보도 같이 맞춘다.
- 연락처: inquiry@joneconsulting.co.kr

## DNS (카페24 → 도메인 관리 → DNS 관리)

메일(MX) 기록은 건드리지 않는다.

| 이름                       | 종류  | 값                        |
| -------------------------- | ----- | ------------------------- |
| `@` (joneconsulting.co.kr) | A     | 185.199.108.153           |
| `@`                        | A     | 185.199.109.153           |
| `@`                        | A     | 185.199.110.153           |
| `@`                        | A     | 185.199.111.153           |
| `www`                      | CNAME | joneconsulting.github.io. |

- 기존 `@`·`www`·`*` A 기록(183.111.141.100, 만료된 호스팅 안내 페이지)은 지운다.
- 반영 후 저장소 Settings → Pages에서 *Enforce HTTPS*를 켠다 (인증서 발급에 최대 24시간).
- 확인: `dig +short www.joneconsulting.co.kr`, `curl -I https://www.joneconsulting.co.kr`
