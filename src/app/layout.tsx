import type { Metadata } from "next";
import { Albert_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Deepak S B (@d7trixx) — Natty Lifter, Creator & Online Transformation Coach",
  description:
    "Lifting & Nutrition Delivered Funnily. 600K+ Instagram, 370K+ YouTube, 300+ client transformations. 1-on-1 online coaching, Milkholic meal plans & brand vault.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-[#141312] text-[#f3ebe0] antialiased selection:bg-[#c9a468] selection:text-[#141312] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
