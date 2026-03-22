import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { MatchaBackdrop } from "@/components/decor/MatchaBackdrop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AI Coding with Matcha · Women X Innovators × Sunday Club",
    template: "%s · AI Coding with Matcha",
  },
  description:
    "Learn vibe coding with AI tools in a welcoming Sunday series at MIT—matcha, community, and hands-on support with Women X Innovators and Sunday Club.",
  openGraph: {
    title: "AI Coding with Matcha",
    description: "Weekly AI-assisted coding at MIT with Women X Innovators & Sunday Club.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable} h-full`}>
      <body className="flex min-h-screen flex-col antialiased">
        <MatchaBackdrop />
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 flex-grow px-4 pb-16 pt-8 sm:pt-12">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
