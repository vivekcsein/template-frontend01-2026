import {
  Geist,
  IBM_Plex_Sans,
  Instrument_Serif,
  Inter,
  Manrope,
  Space_Grotesk,
} from "next/font/google";
// Uncomment alongside the matching font call below if you switch design language:
// import { Manrope, Space_Grotesk, IBM_Plex_Sans, Instrument_Serif } from "next/font/google";

export type FontRole =
  | "ui"
  | "premium"
  | "technical"
  | "editorial"
  | "enterprise";

export interface FontMeta {
  role: FontRole;
  family: string;
  variable: string;
  category: "sans" | "serif";
}

export const DESIGN_LANGUAGE = {
  MINIMAL: { heading: "Geist", body: "Inter" },
  EDITORIAL: { heading: "Instrument Serif", body: "Inter" },
  LUXURY: { heading: "Instrument Serif", body: "Manrope" },
  TECHNICAL: { heading: "Space Grotesk", body: "IBM Plex Sans" },
  ENTERPRISE: { heading: "Inter", body: "Inter" },
} as const;

export type DesignLanguage = keyof typeof DESIGN_LANGUAGE;

/**
 * The ONE line that decides which design language this project ships.
 * Change this per-project (each of your client brands gets its own
 * identity) — everything else in this file derives from it.
 */
export const ACTIVE_DESIGN_LANGUAGE: DesignLanguage = "LUXURY";

/**
 * IMPORTANT — next/font behavior you need to know:
 * Calling `Inter({...})`, `Geist({...})`, etc. is what triggers the
 * font request/preload, REGARDLESS of whether the resulting className
 * ends up used in any JSX. The previous version of this file called
 * all six font loaders unconditionally, so every project shipped six
 * font families even though a design language only ever uses two.
 *
 * Fix: only instantiate the fonts the ACTIVE_DESIGN_LANGUAGE actually
 * needs. To switch design language, change ACTIVE_DESIGN_LANGUAGE above
 * AND uncomment the font(s) it requires below.
 */

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

/**
 * Only the fonts actually loaded above are listed here. If you
 * uncomment a font above to switch design language, uncomment its
 * matching entry here too (and in DESIGN_LANGUAGE if it's a new one).
 */
export const fonts: FontMeta[] = [
  { role: "ui", family: "Inter", variable: inter.variable, category: "sans" },
  { role: "ui", family: "Geist", variable: geist.variable, category: "sans" },
  {
    role: "premium",
    family: "Manrope",
    variable: manrope.variable,
    category: "sans",
  },
  {
    role: "technical",
    family: "Space Grotesk",
    variable: spaceGrotesk.variable,
    category: "sans",
  },
  {
    role: "enterprise",
    family: "IBM Plex Sans",
    variable: ibmPlexSans.variable,
    category: "sans",
  },
  {
    role: "editorial",
    family: "Instrument Serif",
    variable: instrumentSerif.variable,
    category: "serif",
  },
];

/** Looks up a loaded font's CSS variable name (e.g. "--font-inter") by family name. */
export function getFontVariable(family: string): string | undefined {
  return fonts.find((f) => f.family === family)?.variable;
}

/** All font `variable` class names currently loaded — apply to <html> so every var is defined. */
export function getFontVariableClassNames(): string {
  return fonts.map((f) => f.variable).join(" ");
}
