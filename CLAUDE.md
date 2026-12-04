# 필뷰 사이트 작업 규칙 (Claude용)

- fillview.trade 소개 사이트. GitHub Pages라 main에 push하면 1~2분 뒤 반영. 답은 한국어, 결론부터.
- 디자인: 검정 `#000` + 라임 `#C4F82A` (색 변수는 `site.css`와 각 페이지 `<style>`의 `:root`). 규칙은 프로젝트 문서 `claude/fillview-site-renewal.md`.
- `site.css`·`site.js`를 고치면 index·benefits·guide의 `?v=` 값을 파일 해시로 바꾼다(안 바꾸면 방문자 브라우저에 옛 파일이 10분쯤 남음).
- 언어: 저장 키 `fvLang` 하나(전 페이지 공통). 기본 영어, 한국 접속은 한국어. index·benefits·guide는 5개 언어(`site.js`의 I18N), about·services·contact도 5개 언어(영어·한국어는 페이지 안 `data-ko`, 나머지 3개는 `pages.js`의 TR — 영어 문구를 바꾸면 TR의 키도 같이 바꾼다). privacy·terms는 영어·한국어만.
- 문구를 새로 지어내지 않는다. 가격·기능 설명은 기존 문구 기준. 운영자 전용 기능(풀이 노트 등)은 올리지 않는다.
- 올리기 전: 폭 344·390·412·720·1280, 영어·한국어로 페이지 오류 0, 가로 넘침 0 확인.
