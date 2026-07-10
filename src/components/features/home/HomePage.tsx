import { ArrowRight, Code2, Palette, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
        {/* Accent dot */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-linear-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-8">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-cyan-500" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Enterprise-grade foundation
            </span>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight text-foreground">
              Ship faster with{" "}
              <span className="bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                @vivekcsein
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 text-balance leading-relaxed">
              Strict TypeScript, Zod validation, Tailwind v4 tokens, and a
              themeable font system. Everything you need to build
              production-ready applications.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button className="group flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-cyan-600 to-blue-600 px-8 py-3 font-semibold text-white transition-all hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-8 py-3 font-semibold text-foreground transition-all hover:bg-slate-50 dark:hover:bg-slate-900">
              View Documentation
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Built for developers
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Carefully chosen tools and patterns for sustainable growth
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={features.indexOf(feature)}
                className="group relative rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur p-8 transition-all hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-xl bg-linear-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all" />

                <div className="relative z-10 space-y-3">
                  <div className="inline-flex rounded-lg bg-linear-to-br from-cyan-500/10 to-blue-500/10 p-3">
                    <feature.icon className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="relative px-6 py-24 border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Ready to build something great?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Start with create-frontend-2026 today and focus on what matters.
          </p>
          <Button className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-8 py-3 font-semibold text-background transition-all hover:shadow-lg hover:scale-105">
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    icon: Shield,
    title: "Type Safe",
    description:
      "Strict TypeScript with zero any. Catch errors before runtime with comprehensive type coverage.",
  },
  {
    icon: Zap,
    title: "Validated Config",
    description:
      "Zod-validated environment variables. Your config is type-safe and verified at startup.",
  },
  {
    icon: Palette,
    title: "Token System",
    description:
      "Tailwind v4 semantic tokens with dark mode. Build consistent interfaces effortlessly.",
  },
  {
    icon: Code2,
    title: "Font Theming",
    description:
      "Themeable font system. Switch between typefaces without breaking your layout.",
  },
];
