import type { ComponentType } from "react"

/** Category labels used in the sidebar and landing page. */
export const COMPONENT_CATEGORIES = [
  "Layout",
  "Forms",
  "Data Display",
  "Feedback",
  "Navigation",
  "Extended",
] as const

export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number]

/** Documentation row for the props table on each component page. */
export type ComponentPropRow = {
  name: string
  type: string
  default?: string
  description: string
}

/** One interactive demo plus metadata and copy-paste source. */
export type ComponentDemoBundle = {
  slug: string
  name: string
  category: ComponentCategory
  description: string
  /** JSX source for students to copy; mirrors the demo implementation. */
  code: string
  props: ComponentPropRow[]
  Demo: ComponentType
}

/** Registry entry shape (includes `Demo` for rendering). */
export type ComponentRegistryEntry = ComponentDemoBundle
