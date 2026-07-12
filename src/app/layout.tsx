import type { Metadata } from "next";
import { geistSans, geistMono } from "./fonts";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "space-sheep",
    template: "%s · space-sheep",
  },
  description: "Essays and project write-ups by Heitor Hellou.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
