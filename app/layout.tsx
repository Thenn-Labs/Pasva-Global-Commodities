import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-face",
});

const text = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-text",
});

export const metadata: Metadata = {
  title: {
    default: "Pasva Global Commodities | Makhana, pulses and rice from Rajkot",
    template: "%s | Pasva Global Commodities",
  },
  description:
    "Pasva Global Commodities supplies makhana, pulses and rice from Rajkot, Gujarat. Request a quote by form, phone or WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#243020",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-[16px] leading-relaxed antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
