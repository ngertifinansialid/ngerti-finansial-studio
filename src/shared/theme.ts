import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: mono } = loadMono("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const FONT_SANS = jakarta;
export const FONT_MONO = mono;

export const COLORS = {
  // Core Ngerti Finansial Editorial Palette (aligned with Official NF Logo)
  bg: "#FFFFFF",
  grid: "#E8ECEF",
  dark: "#0B0F17",
  navy: "#0A2540",
  ink: "#0B0F17",
  white: "#FFFFFF",
  yellow: "#FFD600",
  green: "#00C853",
  red: "#FF3B30",
  pink: "#EC4899",
  pinkSoft: "#FCE7F3",
  muted: "#64748B",

  // Flat line-art illustration materials
  wood: "#E2BE92",
  woodEdge: "#C49A6C",
  woodGrain: "#CCA477",
  silver: "#DCE7F2",
  skyTint: "#B9D4EE",
  skin: "#FFE0BD",

  // X-RAY Breakdown Mode
  xrayBg: "#06182C",
  xrayGrid: "#0E3358",
  xrayCyan: "#38BDF8",
  xrayGlow: "#7DD3FC",
} as const;

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

export interface SubtitleCue {
  start: number;
  end: number;
  /**
   * Supports inline keyword highlights:
   *  - {{kata}} -> yellow #FFD600 highlight pill
   *  - [[kata]] -> red #FF3B30 alert emphasis
   *  - <<kata>> -> green #00C853 cuan emphasis
   */
  text: string;
}
