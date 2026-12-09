import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trailblazer — Alinnia Studios",
  description: "Explore the debut motorcycle survival game from an independent game studio.",
};

export const viewport: Viewport = {
  themeColor: "#0a101a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark font-sans">
      <body className="min-h-full flex flex-col bg-[#070a12] text-[#f1f5f9] tactical-grid selection:bg-[#00f0ff]/30 selection:text-[#00f0ff]">
        {children}
      </body>
    </html>
  );
}
