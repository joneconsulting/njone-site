import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

// GitHub Pages(정적 호스팅)에 올리기 위해 out/ 폴더로 정적 내보내기.
// 정적 내보내기에서는 proxy(미들웨어)·redirects·이미지 최적화 서버를 쓸 수 없다.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default withNextIntl(nextConfig);
