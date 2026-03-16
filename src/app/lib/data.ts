import type { Profile, Skill, JourneyItem, Resume } from './schemas';

export const profileData: Profile = {
  name: "김세현",
  englishName: "Sehyun Kim",
  nickname: "Selene",
  affiliation: "서울대학교 국어국문학과 / 정보문화학과 23학번",
  tagline: "목표를 좇는 여정을 즐기는 모험가",
  imageUrl: "figma:asset/e9f903894249fc6d2d13f1abe43794289ca1cfa2.png"
};

export const aboutItems = [
  {
    title: "앱 및 플랫폼 서비스 제작",
    description: "사용자 경험을 중심으로 한 디지털 프로덕트 개발에 관심이 있습니다",
    icon: "🚀"
  },
  {
    title: "바이브 코딩",
    description: "코딩을 통해 창의적인 아이디어를 실현하는 과정을 즐깁니다",
    icon: "✨"
  },
  {
    title: "한국어 교육",
    description: "한국어와 문화를 나누며 소통의 가치를 실현합니다",
    icon: "📚"
  },
  {
    title: "HCI",
    description: "인간과 컴퓨터의 상호작용, 그 너머의 가능성을 탐구합니다",
    icon: "💡"
  }
];

export const skillsData: Skill[] = [
  { category: "language", name: "한국어", level: "native" },
  { category: "language", name: "영어", level: "fluent" },
  { category: "language", name: "중국어", level: "intermediate" },
  { category: "language", name: "프랑스어", level: "beginner" },
  { category: "language", name: "스페인어", level: "beginner" },
  { category: "tool", name: "Java" },
  { category: "tool", name: "Figma" },
  { category: "tool", name: "Adobe" },
  { category: "tool", name: "Audacity" },
];

export const journeyData: JourneyItem[] = [
  {
    title: "안양외국어고등학교",
    period: "2020 - 2022",
    description: "꿈을 향한 첫 발걸음, 다양한 활동을 통해 세상을 배워나가기 시작했습니다",
    type: "education"
  },
  {
    title: "서울대학교 입학",
    period: "2023.03",
    description: "국어국문학과 / 정보문화학과 복수전공으로 인문학과 기술의 교차점을 탐색합니다",
    type: "education"
  },
  {
    title: "방송부 기자 활동",
    period: "2023.03 - 2024.06",
    description: "스토리텔링과 콘텐츠 제작을 통해 메시지를 전달하는 법을 배웠습니다",
    type: "activity"
  },
  {
    title: "한국어 교육 세미나",
    period: "2023년 2학기",
    description: "한국어 교육에 대한 지식을 공유하고 세미나를 운영했습니다",
    type: "activity"
  },
  {
    title: "미네소타대학교 방문교류",
    period: "2024.01",
    description: "미네소타대학교에서의 방문교류를 통해 새로운 관점과 학문적 깊이를 더했습니다",
    type: "exchange"
  },
  {
    title: "첨단융합학부 서포터즈 기획팀",
    period: "2024.03 - 2024.06",
    description: "첨단융합학부 서포터즈 기획팀에서 활동하며 기획 역량을 키웠습니다",
    type: "activity"
  },
  {
    title: "미시간대학교 - 고급영어: 문화와 사회",
    period: "2024.07",
    description: "미시간대학교에서 고급영어 과목을 수강하며 글로벌 시야를 확장했습니다",
    type: "education"
  },
  {
    title: "American Diplomacy House Academy",
    period: "2024.09 - 2025.06",
    description: "American Diplomacy House Academy에서 활동하며 국제 관계와 외교에 대한 이해를 넓혔습니다",
    type: "activity"
  },
  {
    title: "인문대학 학생회 행정복지국",
    period: "2024년 2학기",
    description: "인문대학 학생회 행정복지국에서 활동하며 커뮤니티를 위한 리더십을 발휘했습니다",
    type: "activity"
  },
  {
    title: "코펜하겐대학교 교환학생",
    period: "2025년 1학기",
    description: "코펜하겐대학교 교환학생으로 북유럽 문화를 경험하고, 한글학교 보조교사로 활동했습니다",
    type: "exchange"
  },
  {
    title: "Social Responsibility in Peru",
    period: "2025.11 - 2026.01",
    description: "페루 초등학교에서 교육봉사를 진행하며 나눔과 배움의 가치를 깨달았습니다",
    type: "volunteer"
  },
  {
    title: "현재",
    period: "2026",
    description: "한국어교육 온라인 통합 플랫폼 제작 사업을 준비하며, 모든 경험을 바탕으로 새로운 도전을 시작합니다",
    type: "education"
  }
];

export const resumeData: Resume = {
  summary: "인문학과 기술의 경계에서 새로운 가능성을 탐구하는 크리에이터입니다. 다양한 활동을 통해 글로벌 감각과 실행력을 갖추었습니다.",
  pdfUrl: "/resume.pdf"
};