import Link from "next/link";

// 정적 내보내기의 404.html. 루트 레이아웃이 <html>을 만들지 않으므로 여기서 직접 만든다.
export default function NotFound() {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-background text-foreground font-sans antialiased flex items-center justify-center">
        <main className="px-6 text-center">
          <h1 className="text-4xl font-bold">404</h1>
          <p className="mt-4">
            페이지를 찾을 수 없습니다.{" "}
            <Link href="/ko/" className="text-accent-primary underline">
              홈으로
            </Link>
          </p>
          <p className="mt-2" lang="en">
            Page not found.{" "}
            <Link href="/en/" className="text-accent-primary underline">
              Home
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
