# 정영일 · Web Designer

빌드 없이 실행하는 정적 포트폴리오입니다. 웹 서버의 문서 루트를 `dist/`로 지정하면 됩니다.

## 사이트 수정

- 소개와 연락처, 화면 구성은 `dist/index.html`에서 수정합니다.
- 프로젝트 순서와 설명, 색상은 `dist/projects.js`의 `projects` 배열에서 수정합니다. 대표 이미지는 `dist/assets/프로젝트ID.webp`에 같은 이름으로 저장합니다.
- 반응형 레이아웃과 애니메이션은 `dist/style.css`, 풍경 전환과 소리, 이메일 복사는 `dist/main.js`에서 관리합니다.
- 하위 경로에서도 열리도록 사이트 내부 파일은 상대 경로로 연결합니다. 폰트 배포 시 `dist/assets/`의 OFL 라이선스 파일 두 개를 유지합니다.

## 확인

Node.js 18 이상에서 저장소 루트의 `node check.mjs`를 실행합니다. 페이지 내부 링크와 로컬 파일, 프로젝트 이미지, JavaScript 문법을 검사합니다. GitHub Actions에서도 main 브랜치에 푸시하거나 풀 리퀘스트를 열 때 검사합니다.

로컬 서버가 필요하면 Python 3으로 `python -m http.server 8000 --bind 127.0.0.1 --directory dist`를 실행한 후 [로컬 사이트](http://127.0.0.1:8000/)를 엽니다. 모바일과 데스크톱에서 작업 상세 보기, 화면 크기 전환, 이메일 복사를 확인합니다.
