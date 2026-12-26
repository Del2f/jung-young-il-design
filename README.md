# 정영일 · 커머스 웹디자인과 AI 도구 제작

**상품을 팔아 본 웹디자이너 정영일입니다.** 7년 4개월간 웹디자이너로 일했고, 그중 6년 3개월은 쇼핑몰 MD를 겸하며 상품을 고르고 촬영하고 판매했습니다. 이 포트폴리오에서는 고객이 제품을 고르는 과정을 어떻게 설계했는지, 반복하던 편집 업무를 어떤 도구로 바꿨는지 보여 줍니다.

[12쪽 지원용 PDF](dist/assets/Jung-Young-Il-Application.pdf) · [화면 미리보기](docs/preview) · [Claude 전달용 프롬프트](CLAUDE_PROMPT.md)

> **[공개 사이트](https://del2f.github.io/jung-young-il-design/)에서 개편본을 볼 수 있습니다.** 2026년 12월 25일에 기본 브랜치 `main`에 반영했습니다. 개편 작업은 [`portfolio/web-design-2026`](https://github.com/Del2f/jung-young-il-design/tree/portfolio/web-design-2026) 브랜치에서 진행했습니다. 대시보드와 작업물 보드는 커밋 [`5749100`](https://github.com/Del2f/jung-young-il-design/commit/574910058a1faeb000a9879c4966e908f0d1b107)에서 들어왔고, 산 풍경이 첫 화면이던 디자인은 [`be912dd`](https://github.com/Del2f/jung-young-il-design/commit/be912dd19071055a92d291818dc188fa32f3819e)에 남아 있습니다.

| [메인 화면](docs/preview/hero-desktop.png) | [작업물 보드](docs/preview/works-board.png) |
| --- | --- |
| [![소개, 이력, 장비, 연락처와 작업 분야를 카드 여덟 장에 담은 메인 화면](docs/preview/hero-desktop.png)](docs/preview/hero-desktop.png) | [![작업 이미지 172장을 분야별로 펼친 보드](docs/preview/works-board.png)](docs/preview/works-board.png) |
| **[제품 상세페이지 사례 · MY, Labs](docs/preview/commerce.png)** | **[직접 만든 두 가지 편집 도구](docs/preview/ai-tools.png)** |
| [![NMN 세럼 상세페이지 개편 사례의 첫 화면](docs/preview/commerce.png)](docs/preview/commerce.png) | [![FX ATELIER의 효과 편집 화면과 Frame Desk의 쇼츠 결과물](docs/preview/ai-tools.png)](docs/preview/ai-tools.png) |

[메인 · 낮](docs/preview/home-day.png) · [메인 · 모바일](docs/preview/hero-mobile.png) · [보드에서 이미지 한 장 열기](docs/preview/works-open.jpg) · [보드 · 모바일](docs/preview/works-mobile.png) · [상세페이지 사례 · 태블릿](docs/preview/commerce-tablet.jpg) · [상세페이지 사례 · 모바일](docs/preview/commerce-mobile.jpg)

## 먼저 볼 작업

[공개 사이트](https://del2f.github.io/jung-young-il-design/)를 열고 위쪽 메뉴의 **홈 → 작업물 → 소개** 순서로 보면 됩니다.

- **홈** — 카드 여덟 장입니다. 윗줄은 소개, 이력, 장비와 프로그램, 연락처이고 아랫줄은 커머스, 브랜드 · 콘텐츠, AI 도구, 개인 시안입니다. 아랫줄 카드를 누르면 작업물 보드의 해당 분야로 이동합니다.
- **작업물** — 이미지 172장을 보드 한 장에 분야별로 펼쳤습니다. 끌어서 이동하고 스크롤로 확대하며, 이미지를 누르면 설명과 담당 업무가 나옵니다. 검색과 목록 보기도 있습니다.
- **소개** — 경력, 장비와 프로그램, AI 작업 환경, 직접 만든 도구 두 가지를 설명합니다.

GitHub에서 HTML 링크를 누르면 소스가 표시됩니다. 화면 전환과 영상은 공개 사이트에서 확인하세요.

| 프로젝트 | 확인할 디자인 결정 | 웹 상세 파일 | 지원 PDF |
| --- | --- | --- | --- |
| MY, Labs | 흰 배경에 묻히던 세럼 이름의 대비를 높이고 한국어와 일본어 사용법의 읽는 순서를 맞췄습니다. | [my-labs.html](dist/my-labs.html) | 7–8쪽 |
| MY, BATHROOM | 공식몰에서 브랜드를 둘러보는 경로와 바로 구매하는 경로를 나눴습니다. PC와 모바일의 문구·버튼 배치, 마빗의 아이콘 응용을 비교할 수 있습니다. | [my-bathroom.html](dist/my-bathroom.html) | 3–6쪽 |
| FX ATELIER | Claude와 함께 만든 웹 편집기에서 48개 프리셋을 비교하고 81개 필터 중 필요한 효과를 조합할 수 있습니다. 직접 만든 효과를 포스터와 제품 피드에 적용했습니다. | [fx-atelier.html](dist/fx-atelier.html) | 9–10쪽 |
| Frame Desk | AI가 음성과 무음 구간을 분석해 초안을 만들면, 제품 장면과 대사를 맞추고 자막·로고 위치를 직접 검수했습니다. | [frame-desk.html](dist/frame-desk.html) | 11쪽 |
| Petite Box | 체험단 모집 화면에서 입구 배너와 매장 POP까지, 보는 거리에 따라 정보량과 크기를 조절했습니다. | [petite-box.html](dist/petite-box.html) | 웹 수록 |

나머지 상세 페이지는 [바디워시 모션](dist/body-wash.html), [뷰티오라 소개서와 팝업](dist/beautyora-brand.html), [채용 상세페이지](dist/recruitment.html), [하카타 팝업](dist/hakata.html)입니다. 차콜 치약 상세페이지, 뷰티오라 홈페이지, 제품 촬영, 마빗, 브랜드 소개서, 뷰티&헬스케어쇼, 매대 디자인은 작업물 보드에서 바로 열리는 창으로 볼 수 있습니다. 개인 웹디자인 콘셉트 4개는 실무 작업과 섞이지 않게 `개인 시안` 구역에 따로 두었습니다.

## 다음 작업자가 알아둘 점

- **첫인상** — 메인 카드에는 소개, 이력, 장비, 연락처와 작업 분야처럼 큰 내용만 두고, 자세한 설명은 소개 페이지와 작업물 보드에 둡니다. 세로줄마다 카드 색을 맞추고, 반투명 줄과 불투명 줄을 번갈아 놓았습니다. 작업 분야 카드는 제목 모양과 버튼 위치를 맞추고 사진은 한 장씩만 넣어, 커머스 사진이 먼저 보이게 했습니다. 마이베스룸 공식몰은 메인에 카드나 링크를 두지 않습니다. 산과 여행자 콘셉트는 더 이상 쓰지 않습니다.
- **이미지 출처** — 메인 배경의 낮과 밤 풍경은 Nano Banana 3로 생성했고 화면에도 그렇게 적었습니다. 팝업과 박람회 작업은 현장 사진을 대표 이미지로 씁니다.
- **경력 표기** — 웹디자이너 경력은 합계 7년 4개월입니다. 주식회사 픽오라 디자인 매니저(2025.11–2026.12)와 퍼스트엔트레이드 디자인 주임(2016.04–2022.06, 6년 3개월)을 합했습니다. MD를 겸한 기간은 퍼스트엔트레이드의 6년 3개월뿐입니다. 기간을 고칠 때는 `src/pages/index.astro`, `src/pages/about.astro`, 지원용 PDF 2쪽, 이 문서와 `CLAUDE_PROMPT.md`를 함께 맞춥니다.
- **AI 활용** — 생성형 AI 초기부터 실무에 활용해 왔습니다. RTX 3080 PC에 ComfyUI로 구성한 로컬 작업 환경과 SD 1.5, FLUX, Qwen, MiniMax, KREA2, MOSS의 활용 경험을 구분합니다. 모델별 실행 환경은 확인된 범위에서만 적습니다.
- **실제 작업과 시연** — FX ATELIER의 실제 편집 화면과 Frame Desk의 출력 영상을 수록했습니다. 이미지 비교와 두 컷 자막 편집은 포트폴리오에서 체험하도록 재구성한 예시입니다. 두 편집기의 전체 소스는 이 저장소에 포함되지 않습니다.
- **근거** — 역할은 `src/stories.mjs`의 `scope`와 `dist/work.js`의 `role`을 기준으로 확인합니다. 바디워시의 46.6%는 원본 GIF 두 파일의 용량 차이입니다. 매출, 전환율, 시간 절감량과 개인 기여율은 근거가 있을 때만 씁니다.
- **파일 보존** — 12쪽 지원본은 웹에서 다운로드할 수 있습니다. PDF를 만든 원본 코드는 저장소에 없습니다. 기존 28쪽 PDF 두 버전은 저장소 밖에 별도 보관합니다. 원본 업무 자료와 비공개 작업 기록은 배포하지 않습니다.

## 로컬에서 열기

```sh
git clone --branch portfolio/web-design-2026 --single-branch https://github.com/Del2f/jung-young-il-design.git
cd jung-young-il-design
git status -sb
node check.mjs
```

현재 화면만 보려면 브라우저에서 `dist/index.html`을 직접 열면 됩니다. 로컬 서버에서 확인하려면 저장소 루트에서 `python -m http.server 8000 --bind 127.0.0.1 --directory dist`를 실행하고 [로컬 미리보기](http://127.0.0.1:8000/)를 엽니다.

## 수정과 빌드

`package.json`의 최소 Node.js 버전은 22.12.0이고, 작업 환경은 Node.js 24와 Astro 6.3.8입니다. 새로 받은 저장소에서 아래 순서로 빌드합니다.

```sh
npm ci
npm run build
npm run offline
```

**`dist/`는 Git이 추적하는 배포 폴더이며 CSS, JavaScript, 글꼴과 미디어 원본도 들어 있습니다.** 폴더 전체를 삭제하면 필요한 자산이 사라집니다.

1. `npm run build`는 Astro가 `.build/`에 만든 HTML 12개(홈, 작업물, 소개, 상세 페이지 9개)를 `build.mjs`로 `dist/`에 복사한 뒤 검사합니다. HTML 변경은 `src/`에서 시작하고 재생성된 HTML도 함께 커밋합니다.
2. `npm run check` 또는 `node check.mjs`로 현재 배포 파일의 링크, 섹션, 이미지 규격, 영상, 편집 프레임 수, 스크립트, PDF 페이지 수를 검사합니다. 모든 작업 이미지가 보드에 한 번씩만 놓였는지, 섬네일이 있는지도 확인합니다.
3. `npm run offline`은 현재 `dist/`를 읽어 `.build/Jung-Young-Il-Portfolio.html`에 12개 페이지와 이미지, 영상, 글꼴, 라이선스, 지원 PDF를 담습니다. 외부 링크에는 인터넷 연결이 필요합니다. `.build/`는 Git에서 제외합니다.

## 변경 후 확인

- [ ] PC와 모바일에서 메인 카드 여덟 장, 낮과 밤 전환, 모션 끄기, 동작 줄이기 설정을 확인합니다.
- [ ] 390px, 768px, 1440px에서 글자 잘림과 가로 넘침을 확인합니다.
- [ ] 작업물 보드의 이동과 확대, 분야 선택, 검색, 목록 보기, 이미지 열기와 뒤로 가기를 확인합니다.
- [ ] 메인 AI 도구 카드의 영상 재생과 멈춤, FX 비교 데모, Frame Desk 영상 전환, 자막 수정·초기화를 확인합니다.
- [ ] 정적 사이트와 단일 HTML에서 각각 상세 페이지를 열고 PDF를 내려받습니다. 단일 파일에서는 `?works`, `?my-labs`처럼 주소 뒤의 이름이 페이지를 고릅니다.
- [ ] 변경한 파일과 `git diff --check` 결과를 검토합니다. 개편 작업은 `main`과 분리하고 배포는 별도 요청에 따릅니다.

## 편집 위치

- `src/pages/index.astro`에서 메인 카드의 문구와 이미지, `src/pages/about.astro`에서 소개와 경력, 장비, AI 작업 과정을 관리합니다. `src/components/Layout.astro`와 `Bar.astro`는 모든 페이지가 함께 쓰는 틀과 위쪽 메뉴입니다.
- `src/board.mjs`에서 작업물 보드의 분야와 프로젝트, 이미지 순서를 정합니다. 위치와 크기, 메인 카드의 이미지 수는 여기서 자동으로 계산합니다. 이미지 설명은 `src/stories.mjs`와 `dist/work.js`의 문구를 가져와 씁니다.
- `src/stories.mjs`와 `src/collections.mjs`에서 대표 작업 9개의 순서와 내용을 편집합니다. `src/pages/[story].astro`가 상세 페이지를 만듭니다. 작업물 창은 `works.html#project/mabit`처럼 주소로도 열 수 있습니다.
- 메인 화면은 `dist/dash.css`와 `dist/dash.js`, 작업물 보드는 `dist/board.css`와 `dist/board.js`, 위쪽 메뉴와 낮·밤 전환, 모션 설정은 `dist/shell.css`와 `dist/shell.js`, `dist/theme.js`에서 조정합니다.
- `dist/main.js`에서 상세 페이지의 챕터 위치 표시와 소개·상세 페이지의 이메일 복사를 처리합니다. 기본 스타일은 `dist/style.css`, 소개·상세 페이지와 작업물 창은 `dist/features.css`, `dist/portfolio.css`, `dist/collections.css`, `dist/commerce.css`에서 조정합니다.
- `dist/work.js`에서 실무 프로젝트, 담당 범위, 공개 링크와 AI 활용 예시를 관리합니다. `id`는 `#project/fx-atelier`와 같은 상세 주소에 쓰입니다.
- `dist/assets/work/`에는 공개용으로 선별한 WebP만 둡니다. 이미지를 추가하면 같은 이름의 작은 WebP를 `dist/assets/thumbs/`에 넣고, `dist/media.js`에 파일명에서 확장자를 뺀 키와 원본의 실제 가로·세로 픽셀 수를 기록한 뒤 `src/board.mjs`에 한 번 배치합니다. 화면 전환을 제공할 사례에는 `device: true`와 PC·모바일 이미지 한 쌍을 가진 `screen` 블록을 지정합니다. `choices`로 배너 선택을 제공할 때는 각 선택지마다 PC와 모바일 이미지를 이 순서로 한 쌍씩 넣습니다. `choiceLabel`은 선택 영역의 제목입니다.
- `dist/concepts.js`의 네 작업은 개인 콘셉트입니다. 실무 프로젝트와 구분하며 원래의 반응형 시안 기능을 유지합니다.
- `dist/projects.js`는 갤러리, 상세 주소, 이미지 확대, AI 작업 단계와 FX 비교 데모를 처리합니다. 데모는 이 포트폴리오용으로 만든 예시입니다. FX ATELIER의 실제 편집 화면 세 개와 실무에서 출력한 이미지 두 장을 함께 보여 줍니다.
- `dist/assets/apps/`에는 메인 카드에 쓰는 프로그램과 AI 서비스의 앱 아이콘이 있습니다. 각 아이콘의 권리는 해당 회사에 있습니다.
- `src/components/`의 `Hero`, `Featured`, `Archive`, `Retail`과 `dist/motion.js`는 이전 디자인의 파일입니다. 지금은 어느 페이지에서도 불러오지 않습니다.
- Inter와 서명 폰트, Pretendard 1.3.9 기반으로 이름을 바꾼 한글 부분 글꼴(Jyi Sans)을 사용합니다. `dist/assets/`의 OFL 문서 세 개를 유지합니다. 추가한 글자 중 부분 글꼴에 없는 문자는 시스템 글꼴로 표시됩니다.

## 영상과 비교 기능

- `dist/assets/clips/`에는 공개용 무음 MP4를 둡니다. 각 영상의 포스터에는 같은 이름의 WebP가 필요합니다. 웹에서는 재생할 때 불러오고 단일 HTML에서는 해당 상세 페이지를 열면 연결합니다.
- 메인의 AI 도구 카드는 Frame Desk 출력본 4편의 제품 장면을 차례로 재생합니다. 막대의 높이는 각 컷의 길이이고, 재생 위치에 맞춰 채워집니다.
- Frame Desk 상세 페이지는 4개 출력본의 제품 장면과 편집 구간을 보여 줍니다. 자막 체험은 히노아의 두 프레임과 편집값을 사용해 재구성했습니다. 모든 조작은 브라우저 안에서만 처리합니다.
- `dist/collections.js`에서 영상 전환, 자막 미리보기, GIF 비교용 영상 동시 재생, 매장 사진 비교와 브랜드 필름 장면 선택을 관리합니다.
- 개인 자료, 카메라 원본, 내부 검토 문서, 채용 조건과 인터뷰 원본은 빌드에 넣지 않습니다.

## 모션과 조작

- **메인** — 배경이 포인터를 따라 조금씩 움직입니다. AI 도구 카드의 재생 버튼을 누르면 편집한 영상이 카드 안에서 나옵니다.
- **낮과 밤** — 처음 방문하면 메인은 밤, 작업물 보드는 낮으로 열립니다. 왼쪽 위 스위치로 바꾸면 두 화면 모두 그 선택을 기억합니다.
- **작업물 보드** — 마우스로 끌어 이동하고 휠로 확대합니다. 터치 화면에서는 두 손가락으로 확대합니다. 키보드는 방향키로 이동, `+`와 `-`로 확대·축소, `0`으로 전체 보기, `/`로 검색, `Esc`로 닫기입니다. JavaScript를 쓸 수 없으면 이미지 172장이 목록으로 나옵니다.
- **모션 끄기** — 메인과 보드의 버튼으로 끌 수 있고 다음 방문에도 유지됩니다. 기기에서 동작 줄이기를 켜면 모션이 꺼지고 버튼은 숨겨집니다.
- **이전 주소** — `index.html#work`, `#archive`, `#about`처럼 예전 구역을 가리키던 링크는 작업물이나 소개 페이지로 연결됩니다.

## GitHub Pages 자동 배포

[공개 사이트](https://del2f.github.io/jung-young-il-design/) · [배포 기록](https://github.com/Del2f/jung-young-il-design/actions/workflows/pages.yml)

`main` 브랜치에서 `dist/`, `check.mjs`, 또는 `.github/workflows/pages.yml`이 바뀌면 GitHub Actions가 검사를 실행하고 성공한 버전의 `dist/`만 게시합니다. 수동 재배포는 Actions → Publish portfolio to GitHub Pages → Run workflow에서 `main`을 선택합니다.

저장소 변수 `PUBLISH_PAGES`가 `true`일 때만 게시합니다. 기존 ChatGPT Sites에는 변경 사항이 전송되지 않습니다.
