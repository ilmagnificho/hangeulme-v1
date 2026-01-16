import type { Metadata } from "next";
import { Noto_Sans_KR, Nanum_Pen_Script } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-pretendard",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

// Using Nanum Pen Script from Google Fonts (similar handwriting style, OFL licensed)
const nanumPenScript = Nanum_Pen_Script({
  variable: "--font-nanum-pen",
  weight: "400",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "HangeulMe - Write Your Name in Korean",
  description: "Create personalized Korean (Hangul) writing workbooks. Learn to write your name or favorite K-Pop lyrics in beautiful Korean characters.",
  keywords: ["Korean", "Hangul", "Korean name", "K-Pop", "learn Korean", "writing practice", "Korean workbook"],
  openGraph: {
    title: "HangeulMe - Your Name in Korean",
    description: "Create personalized Korean writing workbooks with your name or K-Pop lyrics",
    type: "website",
    locale: "en_US",
    siteName: "HangeulMe",
  },
  twitter: {
    card: "summary_large_image",
    title: "HangeulMe - Write Your Name in Korean",
    description: "Create personalized Korean writing workbooks",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${notoSansKr.variable} ${nanumPenScript.variable} antialiased gradient-bg min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
