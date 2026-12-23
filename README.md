# 정영일 · 커머스 웹디자인과 AI 도구 제작

빌드한 사이트는 `dist/`에 있습니다. `dist/index.html`을 직접 열거나 GitHub Pages처럼 하위 경로가 있는 정적 호스팅에 올릴 수 있습니다. HTML과 글꼴, 이미지, 영상, 지원용 PDF를 한 파일에 담는 오프라인 버전도 생성할 수 있습니다.

## 빌드

Node.js 24와 npm 10 이상을 권장합니다. Astro 6.3.8로 정적 HTML을 생성하며 브라우저에 별도 프레임워크를 내려보내지 않습니다.

```sh
npm ci
npm run build
npm run offline
```

- `npm run build`는 `.build/`에 페이지를 만든 다음 홈과 대표 작업 HTML 아홉 개를 `dist/`에 복사하고 검사합니다. 수정한 소스와 함께 빌드한 HTML도 커밋합니다.
- `npm run offline`은 빌드한 페이지와 이미지, 영상, 글꼴, 라이선스, 지원용 PDF를 `.build/Jung-Young-Il-Portfolio.html`에 담습니다. 별도 설치 없이 브라우저에서 열 수 있고 외부 링크는 인터넷 연결이 필요합니다.
- `node check.mjs`는 빌드 없이 열 페이지의 내부 링크, 섹션, 프로젝트 데이터, 이미지 규격, 영상 파일, 편집 프레임 수와 스크립트를 확인합니다.

## 지원본과 작업 목록

- 12쪽 지원용 PDF는 `dist/assets/Jung-Young-Il-Application.pdf`입니다. 홈과 각 페이지 하단에서 내려받을 수 있습니다. 단일 파일 버전은 이 파일을 한 번만 포함하며 인터넷 없이도 PDF 다운로드를 지원합니다. 28쪽 자료는 배포 폴더에 포함하지 않습니다.
- `src/components/Featured.astro`의 두 커머스 프로젝트는 실제 화면을 선택해 비교할 수 있습니다. `src/pages/index.astro`에 AI 도구와 작업 과정을, `src/components/Retail.astro`에 쁘띠박스와 마빗을 배치했습니다.
- `src/components/Archive.astro`의 상세 페이지 링크와 `dist/work.js`의 갤러리를 조합해 15개 항목을 표시합니다. 분야와 표시 순서는 `dist/projects.js`의 `buildIndex`에서 관리합니다. 레이아웃은 `dist/commerce.css`에서 조정합니다.

## 편집 위치

- `src/pages/index.astro`에서 프로필과 AI 작업 과정을 관리합니다. `src/components/`에는 공통 레이아웃과 메인 풍경, 대표작 소개가 있습니다.
- `src/stories.mjs`와 `src/collections.mjs`에서 대표 작업 9개의 순서와 내용을 편집합니다. `src/pages/[story].astro`가 상세 페이지를 만듭니다. 캐릭터 상세는 `#project/mabit`, 공식몰은 `#project/shop`으로도 열 수 있습니다.
- `dist/main.js`에서 메뉴, 챕터 위치 표시, 이메일 복사를 처리합니다. 스타일은 `dist/style.css`, `dist/features.css`, `dist/portfolio.css`에 있습니다.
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

[포트폴리오 보기](https://del2f.github.io/jung-young-il-design/) · [배포 기록](https://github.com/Del2f/jung-young-il-design/actions/workflows/pages.yml)

`main` 브랜치에서 `dist/`, `check.mjs`, 또는 `.github/workflows/pages.yml`이 바뀌면 GitHub Actions가 검사를 실행하고 성공한 버전의 `dist/`만 게시합니다. 수동 재배포는 Actions → Publish portfolio to GitHub Pages → Run workflow에서 `main`을 선택합니다.

저장소 변수 `PUBLISH_PAGES`가 `true`일 때만 게시합니다. 기존 ChatGPT Sites에는 변경 사항이 전송되지 않습니다.
