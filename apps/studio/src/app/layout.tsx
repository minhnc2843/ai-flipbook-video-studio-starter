import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Flipbook Video Studio",
  description: "Ứng dụng tạo video kiến thức dọc 9:16 bằng flipbook frames",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
