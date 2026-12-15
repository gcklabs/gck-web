# GCK 카나리

[미리보기](https://gcklabs.github.io/gck-web/) · 이 저장소와 웹사이트는 공개됩니다. 비공개 자료를 올리지 마세요.

## 링크 수정

1. `site/index.html`에서 `<nav>` 안의 `<a>` 한 줄을 수정하거나 복사합니다.
2. `href`에는 공개 접근을 확인한 HTTPS 주소를 넣고, GitHub와 @gcklabs 부분을 각각 링크 이름과 보조 설명으로 바꿉니다. 설명은 `<span>` 전체를 지워 생략할 수 있습니다.
3. 저장소 루트에서 `python3 -m http.server 8000 --directory site --bind 127.0.0.1`을 실행하고 http://127.0.0.1:8000/ 에서 확인합니다.
4. main에 반영하면 GitHub Actions가 site 폴더만 배포합니다. Actions에서 GCK canary 실행 결과를 확인하세요.

## 운영 시 주의점

GCK 글자는 임시 워드마크입니다. 모든 HTML의 head에 robots noindex를 유지하고 robots.txt로 크롤링을 막지 마세요. 운영 사이트는 별도로 설정합니다.

기본 Pages 주소에서는 404 페이지의 경로에 /gck-web/이 필요합니다. 전용 도메인으로 전환할 때 site/404.html의 두 경로를 / 기준으로 바꾸고 잘못된 주소에서도 스타일과 홈 링크를 확인하세요.
