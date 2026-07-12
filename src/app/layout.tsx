import Script from "next/script";
import "@/styles/globals.css";
import AppClientLayout from "@/components/layouts/AppClientLayout";
import { themeInitScript } from "@/components/providers/ThemeProvider";
import {
  ACTIVE_DESIGN_LANGUAGE,
  DESIGN_LANGUAGE,
  getFontVariable,
  getFontVariableClassNames,
} from "@/packages/configs/fonts.config";
import { AppMetaData } from "@/packages/metadata/app.metadata";

export const metadata = AppMetaData;

// Resolve which loaded font backs "heading" and "body" for the active
// design language, once, at build time — no client component needed.
const activeLanguage = DESIGN_LANGUAGE[ACTIVE_DESIGN_LANGUAGE];
const headingFontVar = getFontVariable(activeLanguage.heading);
const bodyFontVar = getFontVariable(activeLanguage.body);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`relative h-full scroll-smooth antialiased ${getFontVariableClassNames()}`}
      style={
        {
          "--font-heading": headingFontVar
            ? `var(${headingFontVar})`
            : undefined,
          "--font-body": bodyFontVar ? `var(${bodyFontVar})` : undefined,
        } as React.CSSProperties
      }
      suppressHydrationWarning
    >
      <head>
        {/* Runs before hydration so the correct .dark class is applied
            before first paint — prevents a flash of the wrong theme. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </head>
      <body
        className="bg-background text-foreground min-h-screen"
        suppressHydrationWarning
      >
        <AppClientLayout>{children}</AppClientLayout>
      </body>
    </html>
  );
}
