"use client"

import type { ComponentRegistryEntry } from "@/lib/component-types"
import { layoutDemos } from "@/components/demos/layout-demos"
import { formsDemos } from "@/components/demos/forms"
import { dataDisplayDemos } from "@/components/demos/data-display"
import {
  feedbackDemos,
  navigationDemos,
} from "@/components/demos/feedback-nav"
import { extendedDemos } from "@/components/demos/extended"

/**
 * Full catalog (client-only): includes React demo components.
 * Import this only from client components or dynamic `import()`.
 */
export const componentRegistry: ComponentRegistryEntry[] = [
  ...layoutDemos,
  ...formsDemos,
  ...dataDisplayDemos,
  ...feedbackDemos,
  ...navigationDemos,
  ...extendedDemos,
].sort((a, b) => a.name.localeCompare(b.name))

const bySlug = new Map(
  componentRegistry.map((entry) => [entry.slug, entry] as const)
)

export function getRegistryEntry(
  slug: string
): ComponentRegistryEntry | undefined {
  return bySlug.get(slug)
}

export function getAllSlugs(): string[] {
  return componentRegistry.map((e) => e.slug)
}
