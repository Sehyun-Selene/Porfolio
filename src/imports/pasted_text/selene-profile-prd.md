📄 PRD: 나만의 자기소개 페이지 (Selene Profile Page)
1. 📌 제품 개요

제품명 (가칭): Selene Page
제품 유형: 개인 브랜딩 웹페이지 (Single Page Web App)

🎯 목표

개인의 정체성과 경험을 스토리 중심으로 전달

단순 이력서가 아닌 인터랙티브 포트폴리오

링크 하나로 공유 가능한 자기소개 페이지

👤 타겟 사용자

취업 준비생 / 대학생

개인 브랜딩이 필요한 사용자

기획/개발/디자인 포트폴리오 사용자

2. 🧩 핵심 가치 (Value Proposition)

“Selene이라는 사람의 ‘여정’을 경험하게 만든다”

텍스트 나열 ❌

경험을 따라가는 구조 ✅

3. 🎯 핵심 기능 (Core Features)
3.1 Hero (프로필 섹션)

데이터

이름: 김세현 (Sehyun Kim)

영어 이름/닉네임: Selene

소속: 서울대학교 국어국문학과 / 정보문화학과 23학번

한 줄 소개:
👉 “목표를 좇는 여정을 즐기는 모험가”

프로필 이미지: 첨부 이미지 사용

기능

중앙 Hero UI

이름 + 닉네임 강조

감성적인 첫 인상 제공

3.2 About (관심사)

내용

앱 및 플랫폼 서비스 제작

바이브 코딩

HCI

기능

카드 UI

hover 인터랙션

키워드 중심 표현

3.3 Skills (기술 스택)
🌐 Language

한국어 (Native)

영어 (Fluent)

중국어 (Intermediate)

프랑스어 (Beginner)

스페인어 (Beginner)

🛠 Tools (Learning)

Java

Figma

Adobe

Audacity

기능

Badge / Progress bar

시각적 레벨 표현

3.4 Resume (요약 정보)

구성

주요 경험 요약

핵심 역량 키워드

기능

간단 요약 카드

PDF 다운로드 버튼

상세 내용은 Journey Timeline과 연동

4. 🌌 차별화 기능 (Key Feature)
👉 Journey Timeline (성장 여정 인터랙티브 타임라인)
💡 컨셉

“Selene의 성장 과정을 따라가는 인터랙티브 경험”

🧩 기능 상세
1. 타임라인 구조

세로 스크롤 기반

단계별 경험 표시

예시 흐름:

고등학교

서울대학교 입학

교환학생 (미시간 / 미네소타 / 코펜하겐)

방송부 기자 활동

학생회 및 세미나 운영

페루 봉사

현재

2. 인터랙션

스크롤 시 현재 위치 강조

각 항목 클릭 시 상세 정보 표시

애니메이션 (fade-in / 연결선 강조)

3. 표현 요소

점 + 선 + 경로 (Journey 느낌)

“Selene’s Journey” 섹션 타이틀

감성적 UI (부드러운 transition)

4. Resume 연동

Resume를 단순 리스트가 아닌
👉 “경험 탐색 UI”로 변환

5. 🧱 정보 구조 (IA)
/
 ├── Hero
 ├── About
 ├── Skills
 ├── Journey Timeline ⭐
 └── Resume (요약 + 다운로드)
6. 🧬 데이터 모델 (Zod 기반)
6.1 Profile
import { z } from "zod";

export const ProfileSchema = z.object({
  name: z.string(),
  englishName: z.string(),
  nickname: z.string(),
  affiliation: z.string(),
  tagline: z.string(),
  imageUrl: z.string(),
});
6.2 Skills
export const SkillSchema = z.object({
  category: z.enum(["language", "tool"]),
  name: z.string(),
  level: z.enum(["native", "fluent", "intermediate", "beginner"]).optional(),
});
6.3 Journey Timeline
export const JourneyItemSchema = z.object({
  title: z.string(),
  period: z.string(),
  description: z.string(),
  type: z.enum(["education", "activity", "exchange", "volunteer"]),
});
6.4 Resume
export const ResumeSchema = z.object({
  summary: z.string(),
  pdfUrl: z.string(),
});
7. 🏗 기술 아키텍처
Frontend

Next.js (App Router)

Tailwind CSS

Framer Motion (애니메이션)

상태 관리

React Server Components (기본)

클라이언트 상태 최소화

데이터

정적 JSON (MVP)

추후 CMS 확장 가능

검증

Zod

8. 🖥 페이지 구조 (Next.js)
app/
 ├── page.tsx
 ├── components/
 │    ├── Hero.tsx
 │    ├── About.tsx
 │    ├── Skills.tsx
 │    ├── Journey.tsx
 │    ├── Resume.tsx
 │    └── TimelineItem.tsx
 └── lib/
      └── schemas.ts
9. 🎨 UX/UI 방향
디자인 톤

따뜻하고 부드러운 (프로필 이미지와 일치)

컬러

베이지 / 브라운 / 뉴트럴 톤

타이포그래피

세리프 + 산세리프 혼합

인문학 + 테크 감성

애니메이션

scroll 기반 등장

timeline 연결 애니메이션

hover 인터랙션

10. 📈 성공 지표 (Metrics)

페이지 체류 시간

스크롤 완료율

Resume 다운로드 수

공유 클릭 수

11. 🚀 MVP 범위
포함

프로필 / 관심사 / 스킬

Journey Timeline (핵심 기능)

Resume 다운로드

반응형 UI

제외 (추후)

블로그 기능

프로젝트 상세 페이지

CMS 연동

🔥 최종 한 줄

“Selene이라는 사람의 이야기를 ‘읽는’ 것이 아니라 ‘따라가게 만드는’ 자기소개 페이지”