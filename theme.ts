import { ThemeKey } from "./types";

export interface ThemeConfig {
  key: ThemeKey;
  label: string;
  description: string;
  heroGradient: [string, string];
  accent: string;
  ctaGradient: [string, string];
  cardTint: string;
  chipBg: string;
  bodyBg: string;
}

export const THEME_CONFIG: Record<ThemeKey, ThemeConfig> = {
  sunset: {
    key: "sunset",
    label: "Hồng",
    description: "Tươi sáng, vui nhộn, phù hợp vibe hài hước hiện tại.",
    heroGradient: ["#ff758c", "#ff7eb3"],
    accent: "#d63031",
    ctaGradient: ["#FF512F", "#DD2476"],
    cardTint: "rgba(255, 94, 133, 0.08)",
    chipBg: "rgba(255, 118, 142, 0.18)",
    bodyBg: "linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)",
  },
  midnight: {
    key: "midnight",
    label: "Tối giản",
    description: "Đậm nét lạnh, nền với điểm nhấn xanh neon.",
    heroGradient: ["#191b24", "#0f1117"],
    accent: "#a78bfa",
    ctaGradient: ["#8b5cf6", "#a78bfa"],
    cardTint: "rgba(25, 27, 36, 0.55)",
    chipBg: "rgba(167, 139, 250, 0.18)",
    bodyBg: "linear-gradient(135deg, #0f1117 0%, #191b24 50%, #0f1117 100%)",
  },
};

export const THEME_CHOICES = Object.values(THEME_CONFIG);

