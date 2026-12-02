// 사이트에 보이는 모든 문구와 데이터. 내용을 고칠 때는 이 파일만 바꾼다.

export interface Link {
  label: string;
  href: string;
}

export interface Experience {
  period: string;
  org: string;
  role: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  links: Link[];
  /** 스크린샷 경로(예: "/projects/lotto.png", public/ 아래). 16:10 비율 권장. 비우면 빈 자리가 보인다. */
  image?: string;
}

export interface Credential {
  year: string;
  title: string;
  org: string;
  kind: "education" | "certificate" | "award";
}

export const profile = {
  handle: "irostub",
  name: "니로",
  role: "Product Engineer",
  tagline: "탄탄한 기본 위에서 이상을 실현하고, 오래 가꿔 가는 제품을 만듭니다",
  location: "Seoul, Republic of Korea",
  /** 비우면 명함 카드에서 이메일 줄이 숨겨진다. */
  email: "",
  /** Hero 오른쪽 요약 카드 */
  facts: [
    { label: "Focus", value: "Full-Stack · Kubernetes · Automation" },
    { label: "Stack", value: "Java · Go · Spring" },
    { label: "Since", value: "2018" },
    { label: "Writing", value: "nirobase.me" },
  ],
  github: { label: "github.com/irostub", href: "https://github.com/irostub" },
  blog: { label: "nirobase.me", href: "https://nirobase.me" },
  about: [
    "아이디어가 사람들이 쓰는 서비스가 되기까지, 처음부터 끝까지 함께하는 프로덕트 엔지니어입니다.",
    "제가 가장 기쁜 순간은 만든 것이 누군가에게 실제로 쓰일 때입니다. 그래서 사용자가 얻는 가치를 기준으로 무엇을 만들지 고릅니다.",
    "오락실을 찾는 사람들을 위한 서비스, 회의실에서 바로 쓰는 사다리와 돌림판처럼, 누군가의 하루를 조금이라도 편하게 할 수 있는 제품을 좋아합니다. 회사에서는 고객사의 대규모 클러스터를 지키는 모니터링 기능을 만들었고, 개인적으로는 매일 쓰이는 작은 웹 서비스들을 만들고 운영합니다.",
    "크든 작든, 오래 사랑받는 제품을 만드는 것이 목표입니다.",
  ],
  stats: [
    { value: "5+", label: "years building software" },
    { value: "5×", label: "faster distributed query" },
    { value: "90%", label: "agent load cut" },
  ],
};

export const experiences: Experience[] = [
  {
    period: "2026.01 — Present",
    org: "Freelance",
    role: "Instructor",
    summary: "Spring Boot와 Java를 주제로 강의하고 개발자를 멘토링합니다.",
    highlights: ["Spring Boot · Java 강의 진행", "개발자 멘토링"],
  },
  {
    period: "2025.09 — 2025.11",
    org: "어치브모먼트 (Blaybus)",
    role: "Product Engineer",
    summary: "Node.js 기반 백엔드 개발.",
    highlights: ["현대차 보안 요건 달성으로 고객사 계약 유지에 기여"],
  },
  {
    period: "2022.03 — 2025.08",
    org: "와탭랩스 WhaTap Labs",
    role: "Server Engineer",
    summary:
      "모니터링 SaaS의 쿠버네티스·컨테이너 모니터링 핵심 기능을 개발하고 사내 인프라를 구성했습니다.",
    highlights: [
      "오픈 메트릭(Prometheus 데이터 통합) 기획부터 출시까지 주도",
      "분산 데이터 조회 기능으로 조회 속도 5배 개선",
      "대규모 클러스터 에이전트 부하 90% 절감 (2000m → 150m CPU)",
      "kube-apiserver · etcd · kube-scheduler 모니터링 개발",
      "수집기 이미지 크기 55.7% 축소",
      "WhaTap Kubernetes Day 세션 발표 (150명+), Kubernetes Hands-on Lab 진행",
    ],
  },
  {
    period: "2021.11 — 2022.05",
    org: "유닛소프트 코딩학원",
    role: "Programming Instructor",
    summary: "초등학생부터 대학생까지 Java, Python, C++ 기초와 알고리즘을 가르쳤습니다.",
    highlights: ["한국 정보 올림피아드(KOI) 준비 지도"],
  },
  {
    period: "2021.02 — 2021.07",
    org: "인조이웍스",
    role: "Product Engineer",
    summary: "Java · Spring 기반 서비스 백엔드 개발.",
    highlights: [
      "정산 엑셀 출력 자동화",
      "포인트 환전 동시성 문제를 락으로 해결하고 JMeter로 검증",
    ],
  },
  {
    period: "2018.11 — 2021.02",
    org: "대진대학교 마이크로임베디드시스템 연구소 (MESS)",
    role: "Researcher",
    summary: "산학협력 의뢰 프로젝트를 수행했습니다.",
    highlights: ["Qt 기반 크로스 플랫폼 DID(디지털 정보 디스플레이) 프로토타입 개발"],
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["Java", "Go", "TypeScript", "JavaScript", "Python", "C++"] },
  {
    title: "Backend",
    items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Node.js", "JUnit 5"],
  },
  { title: "Data", items: ["PostgreSQL", "MySQL", "MariaDB", "Redis"] },
  {
    title: "Infra & Ops",
    items: ["Kubernetes", "Docker", "Helm", "AWS · EKS", "Nginx", "GitHub Actions", "Prometheus", "Grafana"],
  },
];

export const projects: Project[] = [
  {
    name: "GorakuList",
    tagline: "오락실 찾기 웹 서비스",
    description:
      "오락실 매니아를 위한 오락실 검색 서비스. 2023년 출시 때 백엔드와 인프라를 맡았고, 2026년 서비스를 다시 열어 운영하고 있습니다.",
    stack: ["Spring Boot", "Java", "Kubernetes", "Docker"],
    links: [{ label: "goraku.nirobase.me", href: "https://goraku.nirobase.me" }],
  },
  {
    name: "Lotto Monitoring",
    tagline: "로또 6/45 통계 서비스",
    description:
      "회차 데이터를 매주 자동 수집해 저장하고, 번호별 통계와 추천 번호를 보여줍니다.",
    stack: ["Spring Boot", "JPA", "PostgreSQL", "Thymeleaf"],
    links: [{ label: "lotto.nirobase.me", href: "https://lotto.nirobase.me" }],
  },
  {
    name: "Cron Visualizer",
    tagline: "크론 표현식 시각화",
    description:
      "크론 표현식을 달력 · 목록 · 타임라인으로 펼쳐 다음 실행 시각을 보여줍니다. 5/6/7자리 형식과 Quartz를 지원하고, SEO를 위해 정적 HTML을 미리 생성합니다.",
    stack: ["Vite", "JavaScript", "SSG", "Nginx"],
    links: [{ label: "cron.nirobase.me", href: "https://cron.nirobase.me" }],
  },
  {
    name: "사다리타기",
    tagline: "온라인 사다리 게임",
    description: "참가자와 결과를 넣으면 공정한 무작위 사다리로 당번 · 순서 · 역할을 정해 줍니다.",
    stack: ["HTML", "JavaScript", "Nginx", "Docker"],
    links: [{ label: "sadari.nirobase.me", href: "https://sadari.nirobase.me" }],
  },
  {
    name: "돌려돌려 돌림판",
    tagline: "온라인 랜덤 추첨기",
    description: "이름을 넣고 돌림판을 돌려 당첨자를 정합니다. 발표자 선정, 경품 추첨에 씁니다.",
    stack: ["HTML", "JavaScript", "Nginx", "Docker"],
    links: [{ label: "dolimban.nirobase.me", href: "https://dolimban.nirobase.me" }],
  },
  {
    name: "Steam Discount Tracker",
    tagline: "스팀 할인 알림 봇",
    description:
      "스팀 할인 목록을 주기적으로 스냅샷해 새 할인이 생기면 Discord 웹훅으로 알립니다. OS · 아키텍처별 실행 파일로 배포합니다.",
    stack: ["Go", "Discord Webhook"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/irostub/steam_discount_tracker_for_discord",
      },
    ],
  },
];

export const credentials: Credential[] = [
  { year: "2023", title: "CKA (Certified Kubernetes Administrator)", org: "Linux Foundation", kind: "certificate" },
  { year: "2021", title: "컴퓨터공학과 졸업 (전공 평점 4.15)", org: "대진대학교", kind: "education" },
  { year: "2019", title: "성적우수장학상 · 학습역량강화장학상", org: "대진대학교", kind: "award" },
  { year: "2015", title: "정보기술자격 ITQ", org: "한국생산성본부", kind: "certificate" },
];
