import { IBM_Plex_Mono, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { geistMono } from "../fonts";

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] });

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const quattro = localFont({
  src: [
    { path: "./iAWriterQuattroS-Regular.ttf", weight: "400", style: "normal" },
    { path: "./iAWriterQuattroS-Italic.ttf", weight: "400", style: "italic" },
    { path: "./iAWriterQuattroS-Bold.ttf", weight: "700", style: "normal" },
  ],
});

export type FontOption = {
  label: string;
  className: string;
};

export const fontOptions: FontOption[] = [
  { label: "iA Writer Quattro", className: quattro.className },
  { label: "JetBrains Mono", className: jetbrainsMono.className },
  { label: "IBM Plex Mono", className: ibmPlexMono.className },
  { label: "Geist Mono", className: geistMono.className },
];
