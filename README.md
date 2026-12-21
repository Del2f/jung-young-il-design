# 정영일 · 커머스 웹디자인 포트폴리오

정적 사이트의 문서 루트는 `dist/`입니다. 빌드나 패키지 설치 없이 실행할 수 있습니다. GitHub Pages의 하위 경로와 로컬 파일에서 모두 상대 경로를 사용합니다.

## 콘텐츠

- `dist/work.js`에서 실무 프로젝트, 담당 범위, 공개 링크와 AI 활용 예시를 관리합니다. `id`는 `#project/fx-atelier`와 같은 상세 주소에 쓰입니다.
- `dist/assets/work/`에는 공개용으로 선별한 WebP만 둡니다. `dist/media.js`에는 파일명에서 확장자를 뺀 키와 실제 가로·세로 픽셀 수를 기록합니다. 화면 전환을 제공할 사례에는 `device: true`와 PC·모바일 이미지 한 쌍을 가진 `screen` 블록을 지정합니다. `choices`로 배너 선택을 제공할 때는 각 선택지마다 PC와 모바일 이미지를 이 순서로 한 쌍씩 넣습니다. `choiceLabel`은 선택 영역의 제목입니다.
- `dist/concepts.js`의 네 작업은 개인 콘셉트입니다. 실무 프로젝트와 구분하며 원래의 반응형 시안 기능을 유지합니다.
- `dist/projects.js`는 갤러리, 상세 주소, 이미지 확대, AI 작업 단계와 FX 비교 데모를 처리합니다. 데모는 이 포트폴리오용으로 만든 예시입니다. FX ATELIER의 실제 편집 화면 세 개와 실무에서 출력한 이미지 두 장을 함께 보여 줍니다.
- 소개와 경력, 연락처는 `dist/index.html`에 있습니다. 기존 풍경 전환과 배경음은 `dist/main.js`, 기본 스타일과 실무 작업 스타일은 각각 `dist/style.css`, `dist/portfolio.css`에서 관리합니다.
- Inter와 서명 폰트, Pretendard 1.3.9 기반으로 이름을 바꾼 한글 부분 글꼴(Jyi Sans)을 사용합니다. `dist/assets/`의 OFL 문서 세 개를 유지합니다. 추가한 글자 중 부분 글꼴에 없는 문자는 시스템 글꼴로 표시됩니다.

## 로컬 검증

저장소 루트에서 Node.js 18 이상으로 `node check.mjs`를 실행합니다. 사용 중인 파일과 내부 링크, 상세 주소, 작품 데이터, WebP 픽셀 크기, JavaScript 문법을 검사합니다.

`python -m http.server 8000 --bind 127.0.0.1 --directory dist`로 [로컬 사이트](http://127.0.0.1:8000/)를 열 수 있습니다. PC와 모바일에서 목록 전환, 상세 보기, 뒤로 가기, 확대, FX 효과 조절, 이메일 복사와 동작 줄이기 설정을 확인합니다.

## GitHub Pages 자동 배포

[포트폴리오 보기](https://del2f.github.io/jung-young-il-design/) · [배포 기록](https://github.com/Del2f/jung-young-il-design/actions/workflows/pages.yml)

`main` 브랜치에서 `dist/`, `check.mjs`, 또는 `.github/workflows/pages.yml`이 바뀌면 GitHub Actions가 검사를 실행하고 성공한 버전의 `dist/`만 게시합니다. 수동 재배포는 Actions → Publish portfolio to GitHub Pages → Run workflow에서 `main`을 선택합니다.

배포 소스는 GitHub Actions이며 저장소 변수 `PUBLISH_PAGES`의 값은 `true`입니다. 값을 `false`로 변경하면 이후 배포가 멈추고 이미 게시된 사이트는 유지됩니다. 기존 ChatGPT Sites에는 변경 사항이 전송되지 않습니다.
