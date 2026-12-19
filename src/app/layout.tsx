import type { Metadata } from "next";
import "./globals.css";
import { FloatingAtmosphere } from "@/components/ui/FloatingAtmosphere";
import { CursorField } from "@/components/ui/CursorField";

export const metadata: Metadata = {
  title: "InteractUp — Human Ambition, Live Scale",
  description:
    "A 100% free global public speaking, debate & leadership ecosystem across 6,000+ members and 45+ premier campuses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@400;500&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#000000] text-[#ffffff] antialiased">
        <FloatingAtmosphere />
        <CursorField />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
