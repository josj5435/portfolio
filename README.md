# 개발자 포트폴리오

GitHub Pages에 올릴 수 있는 한국어 포트폴리오입니다. 프로젝트를 분야별로 둘러보고, 각 상세 화면에서 풀고자 한 문제, 맡은 역할, 해결 과정과 사용 기술을 확인할 수 있습니다.

## 내 정보로 바꾸기

압축을 푼 뒤 브라우저에서 `index.html`을 열면 예시 사이트를 볼 수 있습니다. 별도의 빌드나 패키지 설치가 필요 없습니다.

1. `portfolio.js`에서 이름, 헤드라인, 소개와 기술 목록을 수정합니다.
2. `projects`의 예시를 본인 프로젝트로 교체합니다. `category` 값으로 필터가 자동 생성됩니다. 공개 링크가 있으면 `source`와 `live`에 각각 소스 코드 URL과 데모 URL을 입력합니다.
3. 프로젝트 이미지는 `assets/`에 추가하고 해당 항목의 `image`에 `./assets/파일명.webp` 형식으로 경로를 입력합니다. 이미지에 담긴 정보가 중요하면 `imageAlt`를 작성합니다. `image`와 `cover`를 비워두면 카드에 프로젝트명이 표시됩니다.
4. 공개할 이메일, GitHub 프로필, 이력서 링크를 각각 `email`, `github`, `resume`에 입력합니다. 빈 항목의 버튼은 표시되지 않습니다.
5. 본인 정보가 반영되면 `demo`를 `false`로 바꿉니다. 검색 결과에 표시될 기본 제목과 설명은 `index.html` 상단의 `title`과 `description`을 수정하면 됩니다.

## GitHub Pages 배포

1. GitHub에서 저장소를 만들고 압축을 푼 **내용물**을 `main` 브랜치의 루트에 커밋합니다. `index.html`, `portfolio.js`, `app.js`, `styles.css`, `assets/`, `.nojekyll`의 위치를 유지하세요.
2. 저장소 **Settings → Pages → Build and deployment**에서 **Deploy from a branch**를 선택합니다. **Branch**에서 `main`과 `/(root)`를 선택하고 **Save**를 누릅니다.
3. 배포가 완료되면 **Settings → Pages**에 표시된 주소로 접속합니다.

| 저장소 이름 | 기본 주소 |
| --- | --- |
| `<계정명>.github.io` | `https://<계정명>.github.io/` |
| `portfolio` | `https://<계정명>.github.io/portfolio/` |

[GitHub Pages 설정 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 디자인 참고

2026년 11월 30일에 GitHub API로 확인한 별 수입니다. 공개 템플릿에서 아래의 구성 아이디어를 참고해 HTML과 CSS를 새로 작성했습니다.

| 저장소 | 별 | 참고한 요소 |
| --- | ---: | --- |
| [Simplefolio](https://github.com/cobiwave/simplefolio) | 14,230 | 소개, 작업, 연락처로 이어지는 한 페이지 구성 |
| [developerFolio](https://github.com/saadpasta/developerFolio) | 6,660 | 기술 섹션과 한 파일에서 관리하는 포트폴리오 데이터 |
| [Dopefolio](https://github.com/rammcodes/Dopefolio) | 3,759 | 프로젝트 개요와 상세 설명으로 이어지는 탐색 방식 |

첫 화면 일러스트는 이 포트폴리오용으로 생성했습니다. 글꼴은 Pretendard이며, 라이선스는 `assets/pretendard-OFL.txt`에 포함되어 있습니다. [Pretendard](https://github.com/orioncactus/pretendard)
