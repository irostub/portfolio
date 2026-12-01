# portfolio — SPEC

승인: 2026-12-01 사용자 확인 (Discord)

작성: 2026-12-01

## 목표
명함 같은 한 페이지짜리 개인 포트폴리오 사이트. 첫 화면에서 누구인지 바로 알 수 있고, 스크롤하면서 경력·기술·프로젝트·연락처가 차례로 드러난다. 세련되고 절제된 디자인.

## 범위
- 정적 프론트엔드만(React 19 + Vite 8 + TypeScript 5.9). 백엔드·DB 없음.
- 기존 Spring Boot 코드는 전부 삭제한다.
- 콘텐츠는 `src/content.ts` 한 파일에 모은다(문구를 고칠 때 이 파일만 바꾼다).

## 하지 않을 것
- 관리자 페이지, CMS, 방문자 통계, 문의 폼(서버 필요).
- 외부 폰트·스크립트 CDN 의존(폰트는 저장소에 포함하거나 시스템 폰트).
- 무거운 3D/WebGL 라이브러리.

## 화면 (한 페이지, 섹션 순서)
1. **Hero**: 이름, 한 줄 소개(직함), 요약 카드(Focus·Stack·Since·Writing), 은은한 배경 애니메이션, 스크롤 유도 표시.
2. **About**: 짧은 자기소개 문단. 스크롤 진입 시 문장이 단어 단위로 드러남.
3. **Experience**: 경력 타임라인. 스크롤에 따라 세로 선이 채워지고 항목이 하나씩 나타남.
4. **Skills**: 기술 스택을 그룹별 태그로. 진입 시 순차 등장.
5. **Credentials**: 학력·자격증·수상 목록(연도 · 제목 · 기관).
6. **Projects**: 대표 프로젝트 카드(이름, 설명, 기술, 링크). 마우스를 따라 기울어지는 카드.
7. **Contact**: 명함 형태 카드(이메일, GitHub, 블로그 등). 이메일 복사 버튼.
- 공통: 상단 스크롤 진행 바, 섹션 네비게이션(현재 섹션 표시), 다크 기본 + 라이트 전환, 모바일 대응, `prefers-reduced-motion`이면 애니메이션 끔.
- 스크롤 효과는 `IntersectionObserver` + CSS로 직접 구현(라이브러리 없이).

## 콘텐츠 (사용자 확인)
- 넣는다: 닉네임(irostub / 니로), 이메일, 위치, GitHub, 블로그, 경력, 기술, 학력·자격증·수상(rework-blog timeline 기준).
- 프로젝트: GorakuList, Lotto Monitoring, Cron Visualizer, 사다리타기, 돌림판, Steam Discount Tracker.
- 넣지 않는다: 프로필 사진(사용자 결정, Hero 오른쪽은 요약 카드), X(트위터), 이력서 다운로드, 연락 가능 여부(구직 중) 문구.
- 자기소개 문단은 Claude 초안(블로그 about 기반). 사용자가 나중에 고친다.

## API / 엔티티
없음.

## 단계 계획
- **1단계(이번 PR)**: 위 7개 섹션 전부, 확정된 정보로 채움. Dockerfile(nginx), CI(PR Check: 타입 검사 + 빌드 + docker build / Build and Push).
- 2단계(선택): 프로젝트 상세 모달, 영문 버전, OG 이미지.

## 배포
- 이미지: `nginxinc/nginx-unprivileged:stable-alpine`(비root), `listen 8080; listen [::]:8080;`. 배포 템플릿이 `cap_drop: ALL` + `no-new-privileges`라 root로 시작하는 기본 nginx 이미지는 뜨지 않는다.
- 헬스체크: `/healthz` → 200 `ok`.
- 배포 정보: `deploy/service.yaml`(서버 `deploy-new-service`가 master에서 읽는다).
- 서브도메인: `info.nirobase.me`
- 공개 사이트(Access 없음).
- 처음 배포는 사용자가 서버에서 `sudo deploy-new-service portfolio`.

## 테스트
프론트 전용이라 테스트 코드 없음. 기준은 `tsc --noEmit` + `vite build` + PR Check의 `docker build`.
