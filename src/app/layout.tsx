import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Saira } from "next/font/google";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import { getDictionary } from "@/lib/i18n";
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

const zhDict = getDictionary("zh-Hans");
const enDict = getDictionary("en");

export const metadata: Metadata = {
  metadataBase: new URL(CAMPAIGN_CONFIG.siteUrl),
  title: zhDict.metaTitle,
  description: zhDict.metaDescription,
  openGraph: {
    title: zhDict.metaTitle,
    description: enDict.metaDescription,
    url: CAMPAIGN_CONFIG.siteUrl,
    siteName: "Stay with ChinaSCC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: enDict.metaTitle,
    description: enDict.metaDescription,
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
