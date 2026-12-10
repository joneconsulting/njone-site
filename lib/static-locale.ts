import { use } from "react";
import { setRequestLocale } from "next-intl/server";

export type LocalePageProps = { params: Promise<{ locale: string }> };

/**
 * 정적 내보내기(GitHub Pages)용. 서버 페이지 맨 앞에서 호출하면
 * 요청 헤더 없이 URL의 [locale]로 번역 언어를 정한다.
 */
export function useStaticLocale(params: LocalePageProps["params"]) {
  setRequestLocale(use(params).locale);
}
