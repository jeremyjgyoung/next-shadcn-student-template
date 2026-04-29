"use client"

import * as React from "react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { DirectionProvider } from "@/components/ui/direction"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import type { ComponentDemoBundle } from "@/lib/component-types"
import { ChevronDownIcon } from "lucide-react"

/** Collapsible shows or hides extra detail without leaving the page. */
function CollapsibleDemo() {
  return (
    <Collapsible className="w-full max-w-md space-y-2">
      <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg border bg-muted/40 px-4 py-3 text-left text-sm font-medium">
        <span>Lab safety checklist</span>
        <ChevronDownIcon className="size-4 transition-transform group-data-open/collapsible:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="text-sm text-muted-foreground">
        Wear goggles, tie back hair, and know the eyewash station location
        before starting any experiment.
      </CollapsibleContent>
    </Collapsible>
  )
}

const collapsibleCode = `import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function CollapsibleDemo() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Hidden content</CollapsibleContent>
    </Collapsible>
  )
}`

/** DirectionProvider sets document text direction for RTL languages. */
function DirectionDemo() {
  return (
    <DirectionProvider direction="rtl">
      <div className="rounded-lg border p-4 text-sm" dir="rtl">
        لوحة القيادة — جدول المحاضرات الأسبوعي (معاينة RTL)
      </div>
    </DirectionProvider>
  )
}

const directionCode = `import { DirectionProvider } from "@/components/ui/direction"

export function DirectionDemo() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl">محتوى بالعربية</div>
    </DirectionProvider>
  )
}`

/** Kbd renders keyboard keys inline with documentation. */
function KbdDemo() {
  return (
    <p className="text-sm text-muted-foreground">
      Press{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to search components.
    </p>
  )
}

const kbdCode = `import { Kbd, KbdGroup } from "@/components/ui/kbd"

export function KbdDemo() {
  return (
    <p className="text-sm">
      Press <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup> to open search.
    </p>
  )
}`

/** Spinner indicates loading state. */
function SpinnerDemo() {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner />
      Loading your transcript…
    </div>
  )
}

const spinnerCode = `import { Spinner } from "@/components/ui/spinner"

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-2">
      <Spinner />
      Loading…
    </div>
  )
}`

export const extendedDemos: ComponentDemoBundle[] = [
  {
    slug: "collapsible",
    name: "Collapsible",
    category: "Extended",
    description: "Expand and collapse sections with smooth animation.",
    code: collapsibleCode,
    props: [
      {
        name: "open",
        type: "boolean",
        description: "Controlled open state.",
      },
    ],
    Demo: CollapsibleDemo,
  },
  {
    slug: "direction",
    name: "Direction",
    category: "Extended",
    description: "Provider for right-to-left or left-to-right layout.",
    code: directionCode,
    props: [
      {
        name: "direction",
        type: '"ltr" | "rtl"',
        description: "Text direction for descendants.",
      },
    ],
    Demo: DirectionDemo,
  },
  {
    slug: "kbd",
    name: "Kbd",
    category: "Extended",
    description: "Styled keyboard shortcuts for help text and docs.",
    code: kbdCode,
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Key label text.",
      },
    ],
    Demo: KbdDemo,
  },
  {
    slug: "spinner",
    name: "Spinner",
    category: "Extended",
    description: "Animated loading indicator.",
    code: spinnerCode,
    props: [
      {
        name: "className",
        type: "string",
        description: "Size via Tailwind (e.g. size-6).",
      },
    ],
    Demo: SpinnerDemo,
  },
]
