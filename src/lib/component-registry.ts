import { COMPONENT_SLUGS } from "@/lib/component-slugs"

/**
 * Server-safe slug list for `generateStaticParams`.
 * The full `{ slug, name, code, props, Demo }` catalog lives in
 * `src/components/demos/registry-full.tsx` (client-only).
 */
export function getAllSlugs(): string[] {
  return [...COMPONENT_SLUGS]
}
