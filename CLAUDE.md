# portfolio

- 새 프로젝트 표준(STANDARDS)을 따른다. 기획은 `docs/SPEC.md`.
- 프론트 전용 정적 사이트다(백엔드·API 없음). 루트에 `package.json`이 있다.
- 사람·경력·프로젝트 등 콘텐츠는 `src/content.ts`에만 둔다. 섹션 이름·순서는 `src/sections.ts`. 컴포넌트에는 버튼·접근성 라벨 같은 UI 문구만 둔다.
- 외부 CDN·웹폰트·애니메이션/CSS 라이브러리를 추가하지 않는다. 스크롤 효과는 IntersectionObserver + CSS로 구현한다.
- `prefers-reduced-motion: reduce`에서 효과가 꺼지고 내용이 바로 보여야 한다.
- 검증은 `npm run build`(타입 검사 + 빌드). 테스트 코드는 없다.
