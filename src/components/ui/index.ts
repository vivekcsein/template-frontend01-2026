// src/components/ui/index.ts

export { default as Button } from "./buttons/Button";
export { default as Checkbox } from "./inputs/Checkbox";
export { default as Input } from "./inputs/Input";
export {
  type BaseInputProps,
  default as InputFactory,
} from "./inputs/InputFactory";
export { default as PasswordInput } from "./inputs/PasswordInput";

// Links, Icons, Images
export { default as Link } from "./links/Link";
// LucideIcon is intentionally NOT re-exported here: it's a server-only
// component (see images/LucideIcon.tsx). This barrel is imported by
// client components ("use client" files like test/DesignSystemTest.tsx),
// and re-exporting a server-only module from a barrel that client code
// also imports from breaks the client build — Next.js poisons the whole
// import chain. Import it directly where you need it instead:
//   import LucideIcon from "@/components/ui/images/LucideIcon";
