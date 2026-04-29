"use client"

import * as React from "react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import type { ComponentDemoBundle } from "@/lib/component-types"
import { BookMarkedIcon, LibraryIcon } from "lucide-react"

/** Keeps media or embeds at a fixed width-to-height ratio. */
function AspectRatioDemo() {
  return (
    <div className="w-full max-w-md">
      <AspectRatio ratio={16 / 9}>
        <div className="flex size-full items-center justify-center rounded-lg bg-muted text-sm font-medium text-muted-foreground">
          Campus map preview (16:9)
        </div>
      </AspectRatio>
    </div>
  )
}

const aspectRatioCode = `import { AspectRatio } from "@/components/ui/aspect-ratio"

export function AspectRatioDemo() {
  return (
    <div className="w-full max-w-md">
      <AspectRatio ratio={16 / 9}>
        <div className="flex size-full items-center justify-center rounded-lg bg-muted text-sm">
          Campus map preview (16:9)
        </div>
      </AspectRatio>
    </div>
  )
}`

/** Groups related content into a contained surface with header and actions. */
function CardDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Study hall reservation</CardTitle>
        <CardDescription>
          Book a quiet desk in the library for focused review sessions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Tomorrow 2:00–4:00 PM · Floor 3 · 12 seats left
        </p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="sm">
          Details
        </Button>
        <Button size="sm">Reserve</Button>
      </CardFooter>
    </Card>
  )
}

const cardCode = `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function CardDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Study hall reservation</CardTitle>
        <CardDescription>
          Book a quiet desk in the library for focused review sessions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Tomorrow 2:00–4:00 PM · Floor 3 · 12 seats left
        </p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="sm">Details</Button>
        <Button size="sm">Reserve</Button>
      </CardFooter>
    </Card>
  )
}`

/** Drag-to-resize split regions for layouts. */
function ResizableDemo() {
  return (
    <div className="h-48 w-full max-w-lg rounded-lg border">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize={45} minSize={25}>
          <div className="flex h-full w-full flex-col gap-2 p-4 text-sm">
            <span className="font-medium">Lecture notes</span>
            <p className="text-muted-foreground">
              Chapter 4 — thermodynamics key terms
            </p>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={55}>
          <div className="flex h-full w-full flex-col gap-2 p-4 text-sm">
            <span className="font-medium">Practice problems</span>
            <p className="text-muted-foreground">3 unsolved · due Friday</p>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

const resizableCode = `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export function ResizableDemo() {
  return (
    <div className="h-48 w-full max-w-lg rounded-lg border">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize={45} minSize={25}>
          <div className="flex h-full flex-col gap-2 p-4 text-sm">
            <span className="font-medium">Lecture notes</span>
            <p className="text-muted-foreground">
              Chapter 4 — thermodynamics key terms
            </p>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={55}>
          <div className="flex h-full flex-col gap-2 p-4 text-sm">
            <span className="font-medium">Practice problems</span>
            <p className="text-muted-foreground">3 unsolved · due Friday</p>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`

/** Visual divider between sections. */
function SeparatorDemo() {
  return (
    <div className="w-full max-w-md space-y-4">
      <div>
        <h3 className="text-sm font-medium">Semester GPA</h3>
        <p className="text-2xl font-semibold tabular-nums">3.72</p>
      </div>
      <Separator />
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Credits enrolled</span>
        <span className="font-medium">16</span>
      </div>
    </div>
  )
}

const separatorCode = `import { Separator } from "@/components/ui/separator"

export function SeparatorDemo() {
  return (
    <div className="w-full max-w-md space-y-4">
      <div>
        <h3 className="text-sm font-medium">Semester GPA</h3>
        <p className="text-2xl font-semibold tabular-nums">3.72</p>
      </div>
      <Separator />
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Credits enrolled</span>
        <span className="font-medium">16</span>
      </div>
    </div>
  )
}`

/** Scrollable region for long lists without breaking the page layout. */
function ScrollAreaDemo() {
  const courses = [
    "CS 201 — Data Structures",
    "MATH 220 — Linear Algebra",
    "PHYS 150 — Mechanics",
    "ENG 101 — Composition",
    "HIST 210 — US History",
  ]
  return (
    <ScrollArea className="h-40 w-full max-w-sm rounded-md border p-4">
      <div className="space-y-3 pr-3">
        <p className="text-sm font-medium">Spring 2026 schedule</p>
        {courses.map((c) => (
          <div key={c} className="text-sm text-muted-foreground">
            {c}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

const scrollAreaCode = `import { ScrollArea } from "@/components/ui/scroll-area"

export function ScrollAreaDemo() {
  const courses = [
    "CS 201 — Data Structures",
    "MATH 220 — Linear Algebra",
    "PHYS 150 — Mechanics",
    "ENG 101 — Composition",
    "HIST 210 — US History",
  ]
  return (
    <ScrollArea className="h-40 w-full max-w-sm rounded-md border p-4">
      <div className="space-y-3 pr-3">
        <p className="text-sm font-medium">Spring 2026 schedule</p>
        {courses.map((c) => (
          <div key={c} className="text-sm text-muted-foreground">{c}</div>
        ))}
      </div>
    </ScrollArea>
  )
}`

/** Application shell sidebar with navigation rail (nested provider for preview). */
function SidebarDemo() {
  return (
    <div className="h-52 w-full max-w-lg overflow-hidden rounded-xl border bg-background">
      <SidebarProvider defaultOpen={true}>
        <Sidebar collapsible="none" className="border-r">
          <SidebarHeader className="border-b border-sidebar-border px-2 py-2">
            <div className="flex items-center gap-2 px-2 text-sm font-semibold">
              <LibraryIcon className="size-4" />
              Library
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Shortcuts</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <BookMarkedIcon />
                      <span>Saved courses</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-10 items-center gap-2 border-b px-2">
            <SidebarTrigger />
            <span className="text-sm text-muted-foreground">Reading list</span>
          </header>
          <div className="p-4 text-sm text-muted-foreground">
            Reserve readings appear here.
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

const sidebarCode = `import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { BookMarkedIcon, LibraryIcon } from "lucide-react"

export function SidebarDemo() {
  return (
    <SidebarProvider defaultOpen>
      <Sidebar collapsible="none" className="border-r">
        <SidebarHeader>
          <div className="flex items-center gap-2 px-2 text-sm font-semibold">
            <LibraryIcon className="size-4" />
            Library
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Shortcuts</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <BookMarkedIcon />
                    <span>Saved courses</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-10 items-center gap-2 border-b px-2">
          <SidebarTrigger />
          <span className="text-sm text-muted-foreground">Reading list</span>
        </header>
      </SidebarInset>
    </SidebarProvider>
  )
}`

export const layoutDemos: ComponentDemoBundle[] = [
  {
    slug: "aspect-ratio",
    name: "Aspect Ratio",
    category: "Layout",
    description:
      "Displays content within a desired ratio, preserving consistent dimensions.",
    code: aspectRatioCode,
    props: [
      {
        name: "ratio",
        type: "number",
        default: "1",
        description: "Width divided by height for the content box.",
      },
    ],
    Demo: AspectRatioDemo,
  },
  {
    slug: "card",
    name: "Card",
    category: "Layout",
    description:
      "Displays a card with header, content, and footer slots for structured UI.",
    code: cardCode,
    props: [
      {
        name: "className",
        type: "string",
        description: "Additional Tailwind classes on the card root.",
      },
    ],
    Demo: CardDemo,
  },
  {
    slug: "resizable",
    name: "Resizable",
    category: "Layout",
    description:
      "Accessible drag handles for resizing panels horizontally or vertically.",
    code: resizableCode,
    props: [
      {
        name: "direction",
        type: "\"horizontal\" | \"vertical\"",
        default: "\"horizontal\"",
        description: "Layout direction for the panel group.",
      },
      {
        name: "withHandle",
        type: "boolean",
        description: "Shows a visual grip on the resize handle.",
      },
    ],
    Demo: ResizableDemo,
  },
  {
    slug: "separator",
    name: "Separator",
    category: "Layout",
    description:
      "Visually separates content; supports horizontal or vertical orientation.",
    code: separatorCode,
    props: [
      {
        name: "orientation",
        type: "\"horizontal\" | \"vertical\"",
        default: "\"horizontal\"",
        description: "Divider direction.",
      },
      {
        name: "decorative",
        type: "boolean",
        default: "true",
        description: "If true, omitted from accessibility tree.",
      },
    ],
    Demo: SeparatorDemo,
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    category: "Layout",
    description:
      "Custom-styled scrollbar for long content in a constrained height.",
    code: scrollAreaCode,
    props: [
      {
        name: "className",
        type: "string",
        description: "Sets height/width and border styling.",
      },
    ],
    Demo: ScrollAreaDemo,
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    category: "Layout",
    description:
      "Collapsible application sidebar with mobile sheet and keyboard shortcut.",
    code: sidebarCode,
    props: [
      {
        name: "collapsible",
        type: "\"offcanvas\" | \"icon\" | \"none\"",
        default: "\"offcanvas\"",
        description: "How the sidebar collapses on desktop.",
      },
      {
        name: "variant",
        type: "\"sidebar\" | \"floating\" | \"inset\"",
        default: "\"sidebar\"",
        description: "Visual style of the sidebar chrome.",
      },
    ],
    Demo: SidebarDemo,
  },
]
