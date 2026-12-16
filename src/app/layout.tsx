import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Saira } from "next/font/google";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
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
  metadataBase: new URL(CAMPAIGN_CONFIG.siteUrl),
  title: "致 ISC 与 HPC-AI 咨询委员会公开信 | Stay with ChinaSCC",
  description:
    "呼吁 ISC 学生超算竞赛及 HPC-AI 咨询委员会就静默删除北京大学、清华大学、中山大学、浙江大学等中国大陆入围队伍给出公开说明与规则依据，恢复受影响队伍资格，并保障所有参赛学生享有公平、透明、无歧视的国际超算竞赛环境。",
  openGraph: {
    title: "致 ISC 与 HPC-AI 咨询委员会公开信 | Stay with ChinaSCC",
    description:
      "Calling on ISC & HPCAC to explain the silent removal of Mainland China SCC teams, reinstate affected teams pending review, and guarantee fair, transparent rules.",
    url: CAMPAIGN_CONFIG.siteUrl,
    siteName: "Stay with ChinaSCC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "An Open Letter to ISC & HPCAC | Stay with ChinaSCC",
    description:
      "Calling on ISC & HPCAC for due process, transparent rules, and a fair, non-discriminatory competition for all students.",
  },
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
