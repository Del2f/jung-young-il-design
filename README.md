# 정영일 · 커머스 웹디자인과 AI 도구 제작

**상품을 팔아 본 웹디자이너 정영일입니다.** 7년 4개월간 웹디자이너로 일했고, 그중 6년 3개월은 쇼핑몰 MD를 겸하며 상품을 고르고 촬영하고 판매했습니다.

**[공개 사이트 열기](https://del2f.github.io/jung-young-il-design/)** · [12쪽 지원용 PDF](dist/assets/Jung-Young-Il-Application.pdf)

> 작업물은 새로 고르는 중이라 지금은 사이트에서 내려 두었습니다. 소개와 이력, 작업 환경을 먼저 볼 수 있습니다.

| [첫 화면](docs/preview/title.jpg) | [메인 카드](docs/preview/home.jpg) | [모바일](docs/preview/home-mobile.jpg) |
| --- | --- | --- |
| [![검은 배경의 은하수 앞에 이름이 놓인 첫 화면](docs/preview/title.jpg)](docs/preview/title.jpg) | [![소개, 이력, 장비, 연락처를 유리 카드에 담은 메인 화면](docs/preview/home.jpg)](docs/preview/home.jpg) | [![휴대폰 크기의 메인 화면](docs/preview/home-mobile.jpg)](docs/preview/home-mobile.jpg) |

## 화면 구성

- **첫 화면** — 별 사이를 빠르게 지나 은하수 앞에 도착하는 약 1.6초의 등장 연출 뒤에 이름이 나타납니다. 화면을 누르거나 아래로 스크롤하면 카드로 넘어갑니다.
- **메인 카드** — 소개, 이력, 하는 일, 촬영 장비, 로컬 AI, 연락처와 주로 쓰는 프로그램입니다. 카드를 누르면 소개 페이지의 해당 부분이 열립니다.
- **소개** — 경력, 장비와 프로그램, 로컬 AI 작업 환경을 설명합니다.

메인 아래쪽 버튼으로 모션을 끌 수 있고, 기기에서 동작 줄이기를 켜면 등장 연출 없이 바로 카드가 나옵니다.

## 다음 작업자가 알아둘 점

- **메인** — 큰 내용만 두고 자세한 설명은 소개 페이지에 둡니다. 마이베스룸 공식몰은 메인에 카드나 링크를 두지 않습니다.
- **경력 표기** — 합계 7년 4개월입니다. 주식회사 픽오라 디자인 매니저(2025.11–2026.12)와 퍼스트엔트레이드 디자인 주임(2016.04–2022.06, 6년 3개월)을 합했습니다. MD를 겸한 기간은 퍼스트엔트레이드의 6년 3개월뿐입니다. 고칠 때는 `src/pages/index.astro`, `src/pages/about.astro`, 지원용 PDF 2쪽과 이 문서를 함께 맞춥니다.
- **AI 활용** — RTX 3080 PC에 ComfyUI로 구성한 로컬 작업 환경과 SD 1.5, FLUX, Qwen, MiniMax, KREA2, MOSS의 활용 경험을 구분합니다. 모델별 실행 환경은 확인된 범위에서만 적습니다.
- **근거** — 매출, 전환율, 시간 절감량과 개인 기여율은 근거가 있을 때만 씁니다.
- **파일 보존** — 28쪽 PDF와 원본 업무 자료, 비공개 작업 기록은 저장소에 넣지 않습니다.

## 작업물을 다시 올릴 때

사이트에는 `src/chosen.mjs`에 이름을 적은 작업만 나옵니다. 목록이 비어 있으면 작업물 보드와 메인의 작업물 메뉴, 상세 페이지를 만들지 않습니다.

1. `src/chosen.mjs`에 `src/board.mjs`의 작업 이름(`charcoal`, `wash` 등)을 적습니다. 새 작업은 `src/board.mjs`에 먼저 추가합니다.
2. 이미지는 `dist/assets/work/`에, 같은 이름의 섬네일은 `dist/assets/thumbs/`에, 영상은 `dist/assets/clips/`에 넣습니다. 이미지 크기는 `src/data/media.js`에 기록합니다.
3. `src/data/`의 스크립트 네 개를 `dist/`에 복사하고, `src/pages/index.astro`의 작업물 섬네일을 고른 작업에 맞춥니다.
4. `check.mjs`의 작업물 검사를 고른 목록에 맞춘 뒤 빌드합니다.

예전 작업물의 파일은 커밋 [`657adbf`](https://github.com/Del2f/jung-young-il-design/tree/657adbf/dist)에 남아 있습니다.

## 로컬에서 열기와 빌드

Node.js 22.12.0 이상과 Astro 6.3.8을 씁니다.

```sh
npm ci
npm run build
npm run offline
```

- `npm run build`는 HTML을 만들어 `dist/`에 복사하고 검사합니다. HTML은 `src/`에서 고치고, 다시 만든 HTML도 함께 커밋합니다.
- **`dist/`는 Git이 추적하는 배포 폴더입니다.** CSS, JavaScript, 글꼴과 이미지 원본도 들어 있으니 폴더를 통째로 지우지 않습니다.
- `npm run offline`은 인터넷 없이 여는 HTML 파일 하나를 `.build/`에 만듭니다.
- 화면만 보려면 `python -m http.server 8000 --bind 127.0.0.1 --directory dist`를 실행합니다.

## 편집 위치

- 메인: `src/pages/index.astro`, `dist/home.css`, `dist/home.js`. 은하수와 등장 연출은 `dist/galaxy.js`입니다.
- 소개: `src/pages/about.astro`. 메인 안에서 열릴 때의 모습은 `dist/box.css`와 `dist/box.js`에서 조정합니다.
- 공통 틀과 메뉴: `src/components/Layout.astro`, `src/components/Bar.astro`, `dist/shell.css`, `dist/shell.js`
- 앱 아이콘: `dist/assets/apps/`. 각 아이콘의 권리는 해당 회사에 있습니다.
- 글꼴: Inter, 서명 글꼴, Pretendard, JetBrains Mono의 부분 글꼴입니다. `dist/assets/`의 OFL 문서 네 개를 유지합니다. 메인에 새 글자를 쓰면 부분 글꼴에 없는 글자는 시스템 글꼴로 나옵니다.

## 배포

`main` 브랜치에서 `dist/`, `check.mjs`, `.github/workflows/pages.yml`이 바뀌면 GitHub Actions가 검사한 뒤 `dist/`를 [공개 사이트](https://del2f.github.io/jung-young-il-design/)에 게시합니다. [배포 기록](https://github.com/Del2f/jung-young-il-design/actions/workflows/pages.yml)에서 결과를 볼 수 있습니다. 저장소 변수 `PUBLISH_PAGES`가 `true`일 때만 게시합니다.
