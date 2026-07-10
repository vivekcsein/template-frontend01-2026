import { cn } from "@/packages/utils/cn";

/**
 * shadcn.ts
 * --------------------------------------------------------------
 * NOTE ON NAMING: `docs/dev/shadcn.md` walks through wiring up the
 * full shadcn/ui CLI (components.json, registry, etc.) — that CLI
 * step is NOT done in this template; there's no components.json
 * and no shadcn deps in package.json. Run `bunx shadcn@latest init`
 * yourself if you want the full component registry.
 *
 * What IS here is a small, dependency-free variant helper in the
 * same spirit as shadcn's generated components (which lean on
 * `class-variance-authority` + `cn()`), so Button/Input/etc. in
 * this template can grow variants without pulling in another
 * package for it.
 *
 * Usage:
 *   const buttonVariants = variants({
 *     base: "Button",
 *     variants: {
 *       intent: { primary: "", ghost: "ghost" },
 *       size: { sm: "text-sm px-3 py-1", md: "" },
 *     },
 *     defaultVariants: { intent: "primary", size: "md" },
 *   });
 *
 *   <button className={buttonVariants({ intent: "ghost" })} />
 */

type VariantMap = Record<string, Record<string, string>>;

type VariantProps<V extends VariantMap> = {
  [K in keyof V]?: keyof V[K];
};

interface VariantConfig<V extends VariantMap> {
  base?: string;
  variants: V;
  defaultVariants?: VariantProps<V>;
}

export function variants<V extends VariantMap>(config: VariantConfig<V>) {
  return (props?: VariantProps<V> & { className?: string }) => {
    const selected = { ...config.defaultVariants, ...props };

    const classes = (Object.keys(config.variants) as (keyof V)[]).map((key) => {
      const value = (selected as VariantProps<V>)[key];
      return value ? config.variants[key][value as string] : undefined;
    });

    return cn(config.base, ...classes, props?.className);
  };
}
