/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss() turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-site...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * "Playful Illustrated" style: warm, bright, generous rounded shapes and bouncy accents.
 * - `tokens.colors` holds the neutral base + default preset ("sunshine").
 * - COLOR_PRESETS hold 3 distinct colour sets. Pick one in site.json `theme.colorPreset`
 *   (sunshine | meadow | berry).
 * - Fonts: see ./fonts.ts (playful | friendly).
 *
 * Colours use OKLCH. Keep foreground/background pairs at WCAG AA contrast (4.5:1).
 */
import type { ColorPresetName } from "./presets";

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  /** Playful brand highlight used for eyebrows, stickers, stars, accents. */
  highlight: string;
  /** Warm tinted surface for alternating sections. */
  surface: string;
  /** WhatsApp button background + text/icon colour (4.5:1 contrast). */
  whatsapp: string;
  "whatsapp-foreground": string;
};

type PresetKeys =
  | "primary"
  | "primary-foreground"
  | "secondary"
  | "secondary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "surface";

export type ColorPreset = {
  light: Pick<ColorScale, PresetKeys>;
  dark: Pick<ColorScale, PresetKeys>;
  og: Tokens["og"];
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    unit: string;
    section: string;
    sectionSm: string;
    container: string;
    gutter: string;
    header: string;
  };
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  sunshine: {
    light: {
      primary: "oklch(0.49 0.19 32)",
      "primary-foreground": "oklch(1 0 0)",
      secondary: "oklch(0.95 0.065 92)",
      "secondary-foreground": "oklch(0.26 0.05 55)",
      accent: "oklch(0.93 0.045 230)",
      "accent-foreground": "oklch(0.24 0.06 245)",
      ring: "oklch(0.55 0.19 32)",
      highlight: "oklch(0.48 0.16 245)",
      surface: "oklch(0.975 0.018 85)",
    },
    dark: {
      primary: "oklch(0.75 0.15 36)",
      "primary-foreground": "oklch(0.18 0.04 32)",
      secondary: "oklch(0.29 0.05 85)",
      "secondary-foreground": "oklch(0.96 0.015 85)",
      accent: "oklch(0.28 0.05 235)",
      "accent-foreground": "oklch(0.95 0.01 235)",
      ring: "oklch(0.75 0.15 36)",
      highlight: "oklch(0.76 0.13 230)",
      surface: "oklch(0.21 0.025 265)",
    },
    og: { from: "#c2410c", to: "#ea580c", text: "#ffffff" },
  },
  meadow: {
    light: {
      primary: "oklch(0.46 0.14 155)",
      "primary-foreground": "oklch(1 0 0)",
      secondary: "oklch(0.95 0.055 95)",
      "secondary-foreground": "oklch(0.26 0.05 90)",
      accent: "oklch(0.93 0.045 162)",
      "accent-foreground": "oklch(0.23 0.06 155)",
      ring: "oklch(0.52 0.14 155)",
      highlight: "oklch(0.48 0.15 55)",
      surface: "oklch(0.975 0.016 155)",
    },
    dark: {
      primary: "oklch(0.74 0.13 155)",
      "primary-foreground": "oklch(0.18 0.04 155)",
      secondary: "oklch(0.29 0.04 95)",
      "secondary-foreground": "oklch(0.96 0.015 95)",
      accent: "oklch(0.28 0.04 160)",
      "accent-foreground": "oklch(0.95 0.01 160)",
      ring: "oklch(0.74 0.13 155)",
      highlight: "oklch(0.78 0.13 85)",
      surface: "oklch(0.21 0.024 160)",
    },
    og: { from: "#047857", to: "#10b981", text: "#ffffff" },
  },
  berry: {
    light: {
      primary: "oklch(0.47 0.2 312)",
      "primary-foreground": "oklch(1 0 0)",
      secondary: "oklch(0.95 0.045 45)",
      "secondary-foreground": "oklch(0.26 0.05 35)",
      accent: "oklch(0.93 0.04 305)",
      "accent-foreground": "oklch(0.25 0.06 310)",
      ring: "oklch(0.55 0.19 312)",
      highlight: "oklch(0.5 0.17 25)",
      surface: "oklch(0.975 0.015 305)",
    },
    dark: {
      primary: "oklch(0.75 0.16 312)",
      "primary-foreground": "oklch(0.18 0.04 312)",
      secondary: "oklch(0.29 0.04 35)",
      "secondary-foreground": "oklch(0.96 0.015 45)",
      accent: "oklch(0.28 0.045 310)",
      "accent-foreground": "oklch(0.95 0.01 310)",
      ring: "oklch(0.75 0.16 312)",
      highlight: "oklch(0.77 0.14 35)",
      surface: "oklch(0.21 0.025 305)",
    },
    og: { from: "#7e22ce", to: "#a855f7", text: "#ffffff" },
  },
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.992 0.006 85)",
      foreground: "oklch(0.22 0.04 265)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.22 0.04 265)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.22 0.04 265)",
      ...COLOR_PRESETS.sunshine.light,
      muted: "oklch(0.96 0.012 85)",
      "muted-foreground": "oklch(0.46 0.03 265)",
      destructive: "oklch(0.54 0.21 27)",
      "destructive-foreground": "oklch(1 0 0)",
      success: "oklch(0.48 0.14 155)",
      border: "oklch(0.90 0.018 80)",
      input: "oklch(0.87 0.02 80)",
      whatsapp: "oklch(0.49 0.14 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.17 0.025 265)",
      foreground: "oklch(0.96 0.008 85)",
      card: "oklch(0.22 0.028 265)",
      "card-foreground": "oklch(0.96 0.008 85)",
      popover: "oklch(0.22 0.028 265)",
      "popover-foreground": "oklch(0.96 0.008 85)",
      ...COLOR_PRESETS.sunshine.dark,
      muted: "oklch(0.26 0.028 265)",
      "muted-foreground": "oklch(0.76 0.02 265)",
      destructive: "oklch(0.7 0.19 22)",
      "destructive-foreground": "oklch(0.18 0.04 265)",
      success: "oklch(0.72 0.15 155)",
      border: "oklch(1 0 0 / 0.12)",
      input: "oklch(1 0 0 / 0.18)",
      whatsapp: "oklch(0.5 0.14 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "1.25rem",
  shadow: {
    light: {
      sm: "0 2px 6px -1px oklch(0.25 0.05 265 / 0.07)",
      md: "0 8px 20px -4px oklch(0.25 0.05 265 / 0.09), 0 3px 6px -3px oklch(0.25 0.05 265 / 0.05)",
      lg: "0 20px 44px -10px oklch(0.25 0.05 265 / 0.14), 0 6px 12px -4px oklch(0.25 0.05 265 / 0.06)",
    },
    dark: {
      sm: "0 2px 6px -1px oklch(0 0 0 / 0.35)",
      md: "0 8px 20px -4px oklch(0 0 0 / 0.45)",
      lg: "0 20px 44px -10px oklch(0 0 0 / 0.55)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(3.25rem, 7vw, 5.5rem)",
    sectionSm: "clamp(2.25rem, 4.5vw, 3.75rem)",
    container: "76rem",
    gutter: "clamp(1rem, 4vw, 2rem)",
    header: "4.25rem",
  },
  og: COLOR_PRESETS.sunshine.og,
  motion: {
    durationFast: "180ms",
    durationBase: "360ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
};

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Return the OG gradient colours for the active preset. */
export function ogColors(preset: ColorPresetName = "sunshine"): Tokens["og"] {
  return COLOR_PRESETS[preset].og;
}

/** Serialise tokens to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(preset: ColorPresetName = "sunshine", t: Tokens = tokens): string {
  const active = COLOR_PRESETS[preset];
  const light = { ...t.colors.light, ...active.light };
  const dark = { ...t.colors.dark, ...active.dark };

  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...dark, ...shadows(t.shadow.dark) })}}`
  );
}
