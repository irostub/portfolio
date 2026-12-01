# portfolio

irostub(니로)의 한 페이지짜리 개인 포트폴리오 사이트. React 19 + Vite + TypeScript로 만든 정적 사이트이고, 빌드 결과를 nginx 이미지로 배포한다.

## 로컬 실행

```bash
npm install && npm run dev
```

빌드 확인은 `npm run build`(타입 검사 + 번들).

## 내용 고치기

- 사이트에 보이는 문구와 데이터는 전부 `src/content.ts`에서 고친다.
- 프로필 사진은 `public/me.png`를 같은 이름으로 교체한다.
