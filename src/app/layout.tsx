import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Saira } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const saira = Saira({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-saira",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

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
    <html
      lang="zh-Hans"
      className={`${archivo.variable} ${saira.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-white text-[#2b2a2e] antialiased">
        {children}
      </body>
    </html>
  );
}
