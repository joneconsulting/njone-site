// Chart data taken from docs/회사소개서_20260724.pdf (company profile, incl. CEO history).
// Every count on the home page is derived from these lists, so charts and stats always agree.

export const domains = ["finance", "public", "enterprise", "japan", "education"] as const;
export type Domain = (typeof domains)[number];

// Fixed categorical order. Validated with the dataviz palette script (light surface):
// all PASS except a CVD WARN (ΔE 7.1) on japan↔education, so every mark row is direct-labelled.
// Fixed categorical order, validated (dataviz validate_palette.js, light): all checks PASS.
export const domainColor: Record<Domain, string> = {
  finance: "#2f55d4",
  public: "#00968f",
  enterprise: "#d97706",
  japan: "#b5267a",
  education: "#5c940d",
};

export const eras = ["2009–11", "2011–13", "2014", "2015–17", "2018–21", "2021–26"] as const;
export type Era = (typeof eras)[number];

export type Activity = { ko: string; en: string; era: Era; domain: Domain };

export const activities: Activity[] = [
  // 2009–2011
  { ko: "히노 자동차 재고 관리 시스템(日)", en: "Hino Motors inventory system (JP)", era: "2009–11", domain: "japan" },
  { ko: "도쿄 의료보험 공단 환자 관리 시스템(日)", en: "Tokyo health insurance patient system (JP)", era: "2009–11", domain: "japan" },
  { ko: "MICE 협회 온라인 솔루션", en: "MICE association online solution", era: "2009–11", domain: "enterprise" },
  { ko: "S전자 VD사업부 ETL solution v1", en: "Samsung VD ETL solution v1", era: "2009–11", domain: "enterprise" },
  // 2011–2013
  { ko: "S전자 VD사업부 Digital Signage 관리 시스템", en: "Samsung VD digital signage management", era: "2011–13", domain: "enterprise" },
  { ko: "S전자 VD사업부 ETL solution v2", en: "Samsung VD ETL solution v2", era: "2011–13", domain: "enterprise" },
  { ko: "Fabrica 자동차 경매 시스템(日)", en: "Fabrica car auction system (JP)", era: "2011–13", domain: "japan" },
  // 2014
  { ko: "S전자 VD사업부 CMS 시스템 구축", en: "Samsung VD CMS", era: "2014", domain: "enterprise" },
  { ko: "S전자 VD사업부 서버 개발 플랫폼 구축", en: "Samsung VD server development platform", era: "2014", domain: "enterprise" },
  { ko: "서울대 방학특강", en: "Seoul National University special lecture", era: "2014", domain: "education" },
  { ko: "S전자 모바일사업부 신입사원 프로젝트 교육", en: "Samsung Mobile new-hire project training", era: "2014", domain: "education" },
  // 2015–2017
  { ko: "JP Morgan Chase AMJ Client Reporting", en: "JP Morgan Chase AMJ client reporting", era: "2015–17", domain: "finance" },
  { ko: "KT Health care CRM 구축", en: "KT healthcare CRM", era: "2015–17", domain: "enterprise" },
  { ko: "(日) Tetra Communications MOU", en: "Tetra Communications MOU (JP)", era: "2015–17", domain: "japan" },
  { ko: "한국ICT융합협회 이사사", en: "Korea ICT Convergence Association board", era: "2015–17", domain: "education" },
  { ko: "교육 매칭 시스템 구축(日)", en: "Education matching system (JP)", era: "2015–17", domain: "japan" },
  { ko: "여성 협회 사이트 구축(日)", en: "Women's association website (JP)", era: "2015–17", domain: "japan" },
  { ko: "성균관대·한성대 강의", en: "Lectures at SKKU and Hansung Univ.", era: "2015–17", domain: "education" },
  { ko: "안드로이드·빅데이터·IoT 강의", en: "Android, big data and IoT courses", era: "2015–17", domain: "education" },
  // 2018–2021 (before incorporation, not repeated below)
  { ko: "서초구청 서초코인 서비스 구축", en: "Seocho-gu Seocho Coin service", era: "2018–21", domain: "public" },
  { ko: "TTA 클라우드 상호운용성 기술 백서", en: "TTA cloud interoperability white paper", era: "2018–21", domain: "public" },
  { ko: "서초구청 블록체인 애플리케이션", en: "Seocho-gu blockchain application", era: "2018–21", domain: "public" },
  { ko: "커리쉴 B2B 쇼핑몰", en: "Curishield B2B shopping mall", era: "2018–21", domain: "enterprise" },
  // 2021–2026 (NJONE company)
  { ko: "서초구청 블록체인 College 운영", en: "Seocho-gu Blockchain College", era: "2021–26", domain: "public" },
  { ko: "TTA 클라우드 상호운용성 심화 컨설팅", en: "TTA cloud interoperability consulting", era: "2021–26", domain: "public" },
  { ko: "서초구청 문화예술통합 플랫폼", en: "Seocho-gu culture & arts platform", era: "2021–26", domain: "public" },
  { ko: "AI 자연어처리·음성인식 교육 과정", en: "AI NLP and speech recognition courses", era: "2021–26", domain: "education" },
  { ko: "서초구청 클라우드 사회공헌 플랫폼", en: "Seocho-gu cloud volunteering platform", era: "2021–26", domain: "public" },
  { ko: "KB국민은행 금융투자상품 판매시스템", en: "KB Kookmin Bank investment product sales", era: "2021–26", domain: "finance" },
  { ko: "KB국민은행 AI 금융비서 코어뱅킹 연계", en: "KB Kookmin Bank AI assistant core-banking link", era: "2021–26", domain: "finance" },
  { ko: "KB국민은행 AI 금융상담 시스템 고도화", en: "KB Kookmin Bank AI consulting system", era: "2021–26", domain: "finance" },
  { ko: "아모레퍼시픽 챗봇 서비스", en: "Amorepacific chatbot service", era: "2021–26", domain: "enterprise" },
  { ko: "DB손해보험 멀티푸시 메신저 발송 시스템", en: "DB Insurance multi-push messaging", era: "2021–26", domain: "finance" },
  { ko: "한화오션 ERP DataSpider(ETL)", en: "Hanwha Ocean ERP DataSpider (ETL)", era: "2021–26", domain: "enterprise" },
  { ko: "AIA생명 Smart AI Messenger", en: "AIA Life Smart AI Messenger", era: "2021–26", domain: "finance" },
];

export type TimelineItem = {
  ko: string;
  en: string;
  domain: Domain;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
  roleKo: string;
  roleEn: string;
};

// Projects with exact dates in the company profile (pages "사업 수행 실적").
export const timeline: TimelineItem[] = [
  { ko: "서초구청 사회공헌 플랫폼", en: "Seocho-gu volunteering platform", domain: "public", start: "2021-11-01", end: "2022-04-30", roleKo: "웹·앱 서비스 구축", roleEn: "Web & app build" },
  { ko: "KB 금융투자상품 판매시스템", en: "KB investment product sales", domain: "finance", start: "2022-10-15", end: "2023-02-20", roleKo: "웹 서비스 고도화", roleEn: "Web service upgrade" },
  { ko: "KB AI 금융비서 코어뱅킹 연계", en: "KB AI assistant core-banking link", domain: "finance", start: "2022-11-15", end: "2023-03-31", roleKo: "Application Architecture", roleEn: "Application Architecture" },
  { ko: "KB AI 금융상담 시스템 고도화", en: "KB AI consulting system", domain: "finance", start: "2024-01-02", end: "2025-01-31", roleKo: "Application Architecture", roleEn: "Application Architecture" },
  { ko: "DB손해보험 멀티푸시 메신저", en: "DB Insurance multi-push messaging", domain: "finance", start: "2025-01-02", end: "2025-08-31", roleKo: "Application Architecture", roleEn: "Application Architecture" },
  { ko: "한화오션 ERP DataSpider", en: "Hanwha Ocean ERP DataSpider", domain: "enterprise", start: "2025-06-30", end: "2026-06-29", roleKo: "ETL 솔루션 제공·유지보수", roleEn: "ETL supply & maintenance" },
  { ko: "AIA생명 Smart AI Messenger", en: "AIA Life Smart AI Messenger", domain: "finance", start: "2025-08-04", end: "2026-04-03", roleKo: "Project Manager", roleEn: "Project Manager" },
];

export const countBy = <K extends string>(keys: readonly K[], pick: (a: Activity) => K) =>
  keys.map((key) => ({ key, items: activities.filter((a) => pick(a) === key) }));

export const FIRST_PROJECT_YEAR = 2009;
