// 화면 언어(한국어/영어) 결정과 공통 문구.
//
// 언어를 정하는 순서
//   1) 주소의 ?lang=ko 또는 ?lang=en
//   2) 방문자가 메뉴의 언어 버튼으로 직접 고른 값 (브라우저에 저장된다)
//   3) 기기 시간대: 한국(Asia/Seoul)이면 한국어, 그 밖이면 영어
//      (정적 사이트라 접속 IP 로 국가를 알 수 없어서 시간대로 판단한다)
//   4) 시간대를 알 수 없으면 브라우저 언어

export const LANGS = ["ko", "en"];
const STORAGE_KEY = "lang";

const valid = (value) => (LANGS.includes(value) ? value : null);

const fromQuery = () => {
  try {
    return valid(new URLSearchParams(window.location.search).get("lang"));
  } catch (e) {
    return null;
  }
};

const fromStorage = () => {
  try {
    return valid(window.localStorage.getItem(STORAGE_KEY));
  } catch (e) {
    return null;
  }
};

const fromTimeZone = () => {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!timeZone) return null;
    return timeZone === "Asia/Seoul" ? "ko" : "en";
  } catch (e) {
    return null;
  }
};

const fromBrowser = () =>
  String(window.navigator.language || "").toLowerCase().startsWith("ko") ? "ko" : "en";

export const detectLanguage = () =>
  fromQuery() || fromStorage() || fromTimeZone() || fromBrowser();

export const storeLanguage = (lang) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    // 저장이 막힌 환경에서는 이번 방문에만 적용된다.
  }
};

// { ko: "...", en: "..." } 형태의 값에서 현재 언어의 문구를 고른다.
// 해당 언어가 비어 있으면 다른 언어의 문구로 대신한다.
export const pick = (value, lang) => {
  if (value === null || value === undefined) return "";
  if (typeof value !== "object") return String(value);
  return value[lang] || value.ko || value.en || "";
};

// 화면 곳곳에 쓰이는 고정 문구. (성과·그림 설명 같은 내용은 public/contents/research.md 에 있다)
export const messages = {
  affiliation: {
    ko: "과학기술연합대학원대학교(UST) · 한국원자력연구원 스쿨 · 인공지능 전공",
    en: "University of Science and Technology (UST) · KAERI School · Artificial Intelligence Major",
  },
  labName: {
    ko: "MIRAE :: 멀티모달 지능추론 및 자율진단",
    en: "MIRAE Laboratory",
  },
  researchAreas: { ko: "연구분야", en: "Research Areas" },
  highlights: { ko: "주요 성과", en: "Key Achievements" },
  techRoadmap: { ko: "보유 기술 및 로드맵", en: "Technology and Roadmap" },
  learnMore: { ko: "연구 내용 자세히 보기", en: "More about our research" },
  figureLabelsKorean: { ko: "", en: "Labels in this figure are in Korean." },
  loadError: { ko: "내용을 불러오지 못했습니다.", en: "Failed to load the content." },
  switchLanguage: { ko: "Switch to English", en: "한국어로 보기" },
  otherLanguage: { ko: "English", en: "한국어" },
  // Professor 페이지
  profEducation: { ko: "학력 및 이력", en: "Education and Positions" },
  profAwards: { ko: "장학수혜 및 수상", en: "Awards and Fellowships" },
  profAcademicCv: { ko: "학술이력서 (PDF)", en: "Academic CV, Korean (PDF)" },
  profTeaching: { ko: "경력 · 강의 및 자문", en: "Experience · Teaching and Consulting" },
  profTransfer: { ko: "경력 · 기술이전", en: "Experience · Technology Transfer" },
  profRnd: { ko: "경력 · 연구개발", en: "Experience · R&D Projects" },
  profPubInt: { ko: "국제학술지 (SCI/SCIE 등)", en: "International Journals and Conferences" },
  profPubDom: { ko: "국내학술지 (KCI 등)", en: "Domestic Journals (KCI etc.)" },
  profPatents: { ko: "특허 등록", en: "Registered Patents (Korea)" },
  profSoftware: { ko: "프로그램 등록", en: "Registered Software (Korea)" },
  profBooks: { ko: "저서", en: "Books" },
  profContributions: { ko: "기고", en: "Contributed Articles" },
  profMedia: { ko: "언론보도", en: "Media Coverage (articles in Korean)" },
  // Achievements 페이지
  achAll: { ko: "전체", en: "All" },
  achPaper: { ko: "논문", en: "Papers" },
  achPatent: { ko: "특허", en: "Patents" },
  achSoftware: { ko: "프로그램", en: "Software" },
  achAward: { ko: "수상", en: "Awards" },
  achBook: { ko: "저서", en: "Books" },
  achSummary: { ko: "소개 글 보기", en: "Summary (in Korean)" },
  achSource: { ko: "원문 보기", en: "View source" },
  achEmpty: { ko: "이 분류에는 항목이 없습니다.", en: "No items in this category." },
};
