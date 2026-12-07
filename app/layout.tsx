import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pasva Global Commodities",
  description: "Global agricultural & industrial commodities catalog and trade inquiries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
