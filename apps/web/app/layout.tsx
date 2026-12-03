import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sigra Race Development",
  description: "Gain the Victory. The new gainthevictory.com is being built.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
