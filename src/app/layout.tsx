import type { Metadata } from "next";
import { Lora, Work_Sans } from "next/font/google";

import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const work = Work_Sans({ subsets: ["latin"], variable: "--font-work" });

export const metadata: Metadata = {
  title: {
    default: "The Edge of the Florist | Cranleigh",
    template: "%s | Edge of the Florist",
  },
  description:
    "Flowers, gifts, weddings & funerals — Cranleigh. Mobile-first demo with occasion-led shopping paths.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lora.variable} ${work.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
