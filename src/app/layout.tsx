import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "致 ISC 与 HPC-AI 咨询委员会公开信 | Stay with ChinaSCC",
  description:
    "呼吁 ISC 学生超算竞赛及 HPC-AI 咨询委员会就静默删除中国大陆入围队伍给出公开说明，保障所有参赛学生享有公平、无歧视的竞赛环境。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hans">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700;900&family=Saira:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#2b2a2e] antialiased">
        {children}
      </body>
    </html>
  );
}
