import type { Metadata } from "next";
import { Dancing_Script, Montserrat } from "next/font/google";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollToTop } from "@/components/ScrollToTop";
import "./globals.css";

const script = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin", "latin-ext"],
});

const sans = Montserrat({
  variable: "--font-body",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

export const metadata: Metadata = {
  title: "M&M Photography — портфолио",
  description:
    "Мартин и Мария заснемат сватби, кръщенета, събития и абитуриентски балове. Capturing moments in pixels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" className={`${script.variable} ${sans.variable} h-full`}>
      <body className="min-h-full antialiased">
        <ScrollToTop />
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
