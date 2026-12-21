# 정영일 · 웹 & 브랜드 디자인 포트폴리오

빌드한 사이트는 `dist/`에 있습니다. `dist/index.html`을 직접 열거나 GitHub Pages처럼 하위 경로가 있는 정적 호스팅에 올릴 수 있습니다. HTML과 글꼴, 이미지를 한 파일에 담는 오프라인 버전도 생성할 수 있습니다.

## 빌드

Node.js 24와 npm 10 이상을 권장합니다. Astro 6.3.8로 정적 HTML을 생성하며 브라우저에 별도 프레임워크를 내려보내지 않습니다.

```sh
npm ci
npm run build
npm run offline
```

- `npm run build`는 `.build/`에 페이지를 만든 다음 HTML 네 개를 `dist/`에 복사하고 검사합니다. 수정한 소스와 함께 빌드한 HTML도 커밋합니다.
- `npm run offline`은 빌드한 페이지와 이미지, 글꼴, 라이선스를 `.build/Jung-Young-Il-Portfolio.html`에 담습니다. 별도 설치 없이 브라우저에서 열 수 있고 외부 링크는 인터넷 연결이 필요합니다.
- `node check.mjs`는 빌드 없이 네 페이지의 내부 링크, 섹션, 프로젝트 데이터, 이미지 규격과 스크립트를 확인합니다.

## 편집 위치

- `src/pages/index.astro`에서 프로필과 AI 작업 과정을 관리합니다. `src/components/`에는 공통 레이아웃과 마빗 포즈, 대표작 소개가 있습니다.
- `src/stories.mjs`와 `src/pages/[story].astro`에서 마이베스룸, FX ATELIER, 쁘띠박스의 독립 페이지를 구성합니다. 캐릭터 상세는 `#project/mabit`, 공식몰은 `#project/shop`으로도 열 수 있습니다.
- `dist/main.js`에서 마빗 포즈 전환과 키보드 조작, 메뉴, 챕터 위치 표시, 이메일 복사를 처리합니다. 스타일은 `dist/style.css`, `dist/features.css`, `dist/portfolio.css`에 있습니다.
- `dist/work.js`에서 실무 프로젝트, 담당 범위, 공개 링크와 AI 활용 예시를 관리합니다. `id`는 `#project/fx-atelier`와 같은 상세 주소에 쓰입니다.
- `dist/assets/work/`에는 공개용으로 선별한 WebP만 둡니다. `dist/media.js`에는 파일명에서 확장자를 뺀 키와 실제 가로·세로 픽셀 수를 기록합니다. 화면 전환을 제공할 사례에는 `device: true`와 PC·모바일 이미지 한 쌍을 가진 `screen` 블록을 지정합니다. `choices`로 배너 선택을 제공할 때는 각 선택지마다 PC와 모바일 이미지를 이 순서로 한 쌍씩 넣습니다. `choiceLabel`은 선택 영역의 제목입니다.
- `dist/concepts.js`의 네 작업은 개인 콘셉트입니다. 실무 프로젝트와 구분하며 원래의 반응형 시안 기능을 유지합니다.
- `dist/projects.js`는 갤러리, 상세 주소, 이미지 확대, AI 작업 단계와 FX 비교 데모를 처리합니다. 데모는 이 포트폴리오용으로 만든 예시입니다. FX ATELIER의 실제 편집 화면 세 개와 실무에서 출력한 이미지 두 장을 함께 보여 줍니다.
- Inter와 서명 폰트, Pretendard 1.3.9 기반으로 이름을 바꾼 한글 부분 글꼴(Jyi Sans)을 사용합니다. `dist/assets/`의 OFL 문서 세 개를 유지합니다. 추가한 글자 중 부분 글꼴에 없는 문자는 시스템 글꼴로 표시됩니다.

## GitHub Pages 자동 배포

[포트폴리오 보기](https://del2f.github.io/jung-young-il-design/) · [배포 기록](https://github.com/Del2f/jung-young-il-design/actions/workflows/pages.yml)

`main` 브랜치에서 `dist/`, `check.mjs`, 또는 `.github/workflows/pages.yml`이 바뀌면 GitHub Actions가 검사를 실행하고 성공한 버전의 `dist/`만 게시합니다. 수동 재배포는 Actions → Publish portfolio to GitHub Pages → Run workflow에서 `main`을 선택합니다.

저장소 변수 `PUBLISH_PAGES`가 `true`일 때만 게시합니다. 기존 ChatGPT Sites에는 변경 사항이 전송되지 않습니다.
