import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] });

export const quattro = localFont({
  src: [
    {
      path: "./fonts/iAWriterQuattroS-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/iAWriterQuattroS-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/iAWriterQuattroS-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
});
