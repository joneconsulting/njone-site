import "./globals.css";

// Root layout for next-intl
// The locale layout will handle locale-specific concerns
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
