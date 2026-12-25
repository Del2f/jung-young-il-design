# 정영일 · 커머스 웹디자인과 AI 도구 제작

**상품을 팔아 본 웹디자이너 정영일입니다.** 7년 4개월간 웹디자이너로 일했고, 그중 6년 3개월은 쇼핑몰 MD를 겸하며 상품을 고르고 촬영하고 판매했습니다. 이 포트폴리오에서는 고객이 제품을 고르는 과정을 어떻게 설계했는지, 반복하던 편집 업무를 어떤 도구로 바꿨는지 보여 줍니다.

[12쪽 지원용 PDF](dist/assets/Jung-Young-Il-Application.pdf) · [화면 미리보기](docs/preview) · [Claude 전달용 프롬프트](CLAUDE_PROMPT.md)

> **개편본은 [`portfolio/web-design-2026`](https://github.com/Del2f/jung-young-il-design/tree/portfolio/web-design-2026) 브랜치에 있습니다.** 기본 브랜치 `main`과 공개 사이트에는 이전 버전이 남아 있습니다. 인수인계 시점의 사이트 기준 커밋은 [`be912dd`](https://github.com/Del2f/jung-young-il-design/commit/be912dd19071055a92d291818dc188fa32f3819e)입니다.

| [공식몰과 제품 상세페이지](docs/preview/commerce.png) | [직접 만든 두 가지 편집 도구](docs/preview/ai-tools.png) |
| --- | --- |
| [![마이베스룸 카페24 공식몰의 PC와 모바일 화면](docs/preview/commerce.png)](docs/preview/commerce.png) | [![FX ATELIER의 효과 편집 화면과 Frame Desk의 쇼츠 결과물](docs/preview/ai-tools.png)](docs/preview/ai-tools.png) |

[첫 화면 · PC](docs/preview/hero-desktop.png) · [첫 화면 · 모바일](docs/preview/hero-mobile.png) · [커머스 · 태블릿](docs/preview/commerce-tablet.jpg) · [커머스 · 모바일](docs/preview/commerce-mobile.jpg)

## 먼저 볼 작업

웹에서는 `dist/index.html`을 열어 **Work → AI Lab → Archive → About** 순서로 볼 수 있습니다. GitHub에서 HTML 링크를 누르면 소스가 표시됩니다. 화면 전환과 영상은 저장소를 내려받은 뒤 브라우저에서 확인하세요.

| 프로젝트 | 확인할 디자인 결정 | 웹 상세 파일 | 지원 PDF |
| --- | --- | --- | --- |
| MY, BATHROOM | 공식몰에서 브랜드를 둘러보는 경로와 바로 구매하는 경로를 나눴습니다. PC와 모바일의 문구·버튼 배치, 마빗의 아이콘 응용을 비교할 수 있습니다. | [my-bathroom.html](dist/my-bathroom.html) | 3–6쪽 |
| MY, Labs | 흰 배경에 묻히던 세럼 이름의 대비를 높이고 한국어와 일본어 사용법의 읽는 순서를 맞췄습니다. | [my-labs.html](dist/my-labs.html) | 7–8쪽 |
| FX ATELIER | Claude와 함께 만든 웹 편집기에서 48개 프리셋을 비교하고 81개 필터 중 필요한 효과를 조합할 수 있습니다. 직접 만든 효과를 포스터와 제품 피드에 적용했습니다. | [fx-atelier.html](dist/fx-atelier.html) | 9–10쪽 |
| Frame Desk | AI가 음성과 무음 구간을 분석해 초안을 만들면, 제품 장면과 대사를 맞추고 자막·로고 위치를 직접 검수했습니다. | [frame-desk.html](dist/frame-desk.html) | 11쪽 |
| Petite Box | 체험단 모집 화면에서 입구 배너와 매장 POP까지, 보는 거리에 따라 정보량과 크기를 조절했습니다. | [petite-box.html](dist/petite-box.html) | 웹 수록 |

나머지 상세 페이지는 [바디워시 모션](dist/body-wash.html), [뷰티오라 소개서와 팝업](dist/beautyora-brand.html), [채용 상세페이지](dist/recruitment.html), [하카타 팝업](dist/hakata.html)입니다. 웹 아카이브 15개 항목에는 상세 페이지와 갤러리가 함께 들어 있습니다. 개인 웹디자인 콘셉트 4개는 별도로 표시합니다.

## 다음 작업자가 알아둘 점

- **첫인상** — 산과 여행자 이미지, 노을·오로라 전환, 포인터와 스크롤 모션을 유지합니다. 첫 대표작은 공식몰과 제품 상세페이지입니다. 마빗은 쇼핑몰과 매장의 디자인을 연결하는 사례입니다.
- **AI 활용** — 생성형 AI 초기부터 실무에 활용해 왔습니다. RTX 3080 PC에 ComfyUI로 구성한 로컬 작업 환경과 SD 1.5, FLUX, Qwen, MiniMax, KREA2, MOSS의 활용 경험을 구분합니다. 모델별 실행 환경은 확인된 범위에서만 적습니다.
- **실제 작업과 시연** — FX ATELIER의 실제 편집 화면과 Frame Desk의 출력 영상을 수록했습니다. 이미지 비교와 두 컷 자막 편집은 포트폴리오에서 체험하도록 재구성한 예시입니다. 두 편집기의 전체 소스는 이 저장소에 포함되지 않습니다.
- **근거** — 역할은 `src/stories.mjs`의 `scope`와 `dist/work.js`의 `role`을 기준으로 확인합니다. 바디워시의 46.6%는 원본 GIF 두 파일의 용량 차이입니다. 매출, 전환율, 시간 절감량과 개인 기여율은 근거가 있을 때만 씁니다.
- **파일 보존** — 12쪽 지원본은 웹에서 다운로드할 수 있습니다. 기존 28쪽 PDF 두 버전은 저장소 밖에 별도 보관합니다. 원본 업무 자료와 비공개 작업 기록은 배포하지 않습니다.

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

1. `npm run build`는 Astro가 `.build/`에 만든 홈과 상세 페이지 HTML 9개를 `build.mjs`로 `dist/`에 복사한 뒤 검사합니다. HTML 변경은 `src/`에서 시작하고 재생성된 HTML도 함께 커밋합니다.
2. `npm run check` 또는 `node check.mjs`로 현재 배포 파일의 링크, 섹션, 이미지 규격, 영상, 편집 프레임 수, 스크립트, PDF 페이지 수를 검사합니다.
3. `npm run offline`은 현재 `dist/`를 읽어 `.build/Jung-Young-Il-Portfolio.html`에 이미지, 영상, 글꼴, 라이선스와 지원 PDF를 담습니다. 외부 링크에는 인터넷 연결이 필요합니다. `.build/`는 Git에서 제외합니다.

## 변경 후 확인

- [ ] PC와 모바일에서 첫 풍경, 끌기와 방향키, 모션 끄기, 동작 줄이기 설정을 확인합니다.
- [ ] 390px, 768px, 1440px에서 커머스 작업 전환, 글자 잘림과 가로 넘침을 확인합니다.
- [ ] 아카이브의 분야 필터, 목록과 그리드, 더 보기, 이미지 확대, 뒤로 가기를 확인합니다.
- [ ] FX 비교 데모와 Frame Desk 영상 전환, 자막 수정·초기화를 확인합니다.
- [ ] 정적 사이트와 단일 HTML에서 각각 상세 페이지를 열고 PDF를 내려받습니다. 단일 파일의 `#story-my-bathroom` 경로와 갤러리의 `#project/shop` 경로를 구별합니다.
- [ ] 변경한 파일과 `git diff --check` 결과를 검토합니다. 개편 작업은 `main`과 분리하고 배포는 별도 요청에 따릅니다.

## 편집 위치

- `src/pages/index.astro`에서 프로필과 AI 작업 과정을 관리합니다. `src/components/`에는 공통 레이아웃과 메인 풍경, 대표작 소개가 있습니다.
- `src/stories.mjs`와 `src/collections.mjs`에서 대표 작업 9개의 순서와 내용을 편집합니다. `src/pages/[story].astro`가 상세 페이지를 만듭니다. 캐릭터 상세는 `#project/mabit`, 공식몰은 `#project/shop`으로도 열 수 있습니다.
- `dist/main.js`에서 메뉴, 챕터 위치 표시, 이메일 복사를 처리합니다. 기본 스타일은 `dist/style.css`, 상세 페이지와 갤러리는 `dist/features.css`, `dist/portfolio.css`, `dist/collections.css`, 커머스 개편 스타일은 `dist/commerce.css`에서 조정합니다.
- `dist/work.js`에서 실무 프로젝트, 담당 범위, 공개 링크와 AI 활용 예시를 관리합니다. `id`는 `#project/fx-atelier`와 같은 상세 주소에 쓰입니다.
- `dist/assets/work/`에는 공개용으로 선별한 WebP만 둡니다. `dist/media.js`에는 파일명에서 확장자를 뺀 키와 실제 가로·세로 픽셀 수를 기록합니다. 화면 전환을 제공할 사례에는 `device: true`와 PC·모바일 이미지 한 쌍을 가진 `screen` 블록을 지정합니다. `choices`로 배너 선택을 제공할 때는 각 선택지마다 PC와 모바일 이미지를 이 순서로 한 쌍씩 넣습니다. `choiceLabel`은 선택 영역의 제목입니다.
- `dist/concepts.js`의 네 작업은 개인 콘셉트입니다. 실무 프로젝트와 구분하며 원래의 반응형 시안 기능을 유지합니다.
- `dist/projects.js`는 갤러리, 상세 주소, 이미지 확대, AI 작업 단계와 FX 비교 데모를 처리합니다. 데모는 이 포트폴리오용으로 만든 예시입니다. FX ATELIER의 실제 편집 화면 세 개와 실무에서 출력한 이미지 두 장을 함께 보여 줍니다.
- Inter와 서명 폰트, Pretendard 1.3.9 기반으로 이름을 바꾼 한글 부분 글꼴(Jyi Sans)을 사용합니다. `dist/assets/`의 OFL 문서 세 개를 유지합니다. 추가한 글자 중 부분 글꼴에 없는 문자는 시스템 글꼴로 표시됩니다.

## 영상과 비교 기능

- `dist/assets/clips/`에는 공개용 무음 MP4를 둡니다. 각 영상의 포스터에는 같은 이름의 WebP가 필요합니다. 웹에서는 재생할 때 불러오고 단일 HTML에서는 해당 상세 페이지를 열면 연결합니다.
- Frame Desk는 4개 출력본의 제품 장면과 편집 구간을 보여 줍니다. 자막 체험은 히노아의 두 프레임과 편집값을 사용해 재구성했습니다. 모든 조작은 브라우저 안에서만 처리합니다.
- `dist/collections.js`에서 영상 전환, 자막 미리보기, GIF 비교용 영상 동시 재생, 매장 사진 비교와 브랜드 필름 장면 선택을 관리합니다.
- 개인 자료, 카메라 원본, 내부 검토 문서, 채용 조건과 인터뷰 원본은 빌드에 넣지 않습니다.

## 모션과 조작

- `src/components/Hero.astro`의 첫 풍경은 산입니다. 좌우로 끌거나 화살표 버튼과 방향키로 노을, 오로라까지 전환할 수 있습니다. 스마트폰에서는 위아래로 스크롤하면서 가로로 밀어 장면을 바꿀 수 있습니다.
- `dist/motion.js`와 `dist/motion.css`에서 포인터에 따른 깊이 변화, 스크롤 모션, 전환 애니메이션을 관리합니다. 첫 화면의 일시정지 버튼으로 모션을 끌 수 있습니다. 기기의 동작 줄이기를 켜면 모션이 꺼지고 풍경은 즉시 전환됩니다.
- 마이베스룸 공식몰 사례에서 마빗의 선화와 입체 시안을 나란히 볼 수 있습니다. 홈의 매장 디자인 섹션에는 캐릭터 갤러리로 연결되는 포스터가 있습니다.

## GitHub Pages 자동 배포

[기존 공개 사이트](https://del2f.github.io/jung-young-il-design/) · [배포 기록](https://github.com/Del2f/jung-young-il-design/actions/workflows/pages.yml)

`main` 브랜치에서 `dist/`, `check.mjs`, 또는 `.github/workflows/pages.yml`이 바뀌면 GitHub Actions가 검사를 실행하고 성공한 버전의 `dist/`만 게시합니다. 수동 재배포는 Actions → Publish portfolio to GitHub Pages → Run workflow에서 `main`을 선택합니다.

저장소 변수 `PUBLISH_PAGES`가 `true`일 때만 게시합니다. 기존 ChatGPT Sites에는 변경 사항이 전송되지 않습니다.
