import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MINGLE | Meet someone who gets you",
  description: "Less swiping. More meaningful connections. Mingle is the intentional dating platform where you connect over shared thoughts, passions, and authentic personalities.",
  keywords: ["dating", "relationships", "intentional dating", "meaningful connections", "mingle", "authentic dating"],
  openGraph: {
    title: "MINGLE | Meet someone who gets you",
    description: "Less swiping. More meaningful connections.",
    url: "https://mingle.dating",
    siteName: "MINGLE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-cream-100 text-charcoal-900 selection:bg-burgundy-700 selection:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
