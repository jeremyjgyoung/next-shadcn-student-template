"use client"

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Button } from "@/components/ui/button"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import type { ComponentDemoBundle } from "@/lib/component-types"
import { AlertCircleIcon, BookOpenIcon, InfoIcon } from "lucide-react"

const chartData = [
  { week: "W1", hours: 8 },
  { week: "W2", hours: 12 },
  { week: "W3", hours: 10 },
  { week: "W4", hours: 15 },
]

const chartConfig = {
  hours: { label: "Hours", color: "hsl(var(--chart-1))" },
} satisfies import("@/components/ui/chart").ChartConfig

/** Accordion shows one section at a time — great for syllabus FAQs. */
function AccordionDemo() {
  return (
    <Accordion defaultValue={["late"]} className="w-full max-w-lg">
      <AccordionItem value="late">
        <AccordionTrigger>Late work policy</AccordionTrigger>
        <AccordionContent>
          One late pass per term; must be requested before the deadline.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="ai">
        <AccordionTrigger>AI tools in assignments</AccordionTrigger>
        <AccordionContent>
          You may use AI for brainstorming; all submitted code must be your own.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

const accordionCode = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function AccordionDemo() {
  return (
    <Accordion defaultValue={["late"]} className="w-full max-w-lg">
      <AccordionItem value="late">
        <AccordionTrigger>Late work policy</AccordionTrigger>
        <AccordionContent>One late pass per term.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`

/** Inline status and announcements. */
function AlertDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Office hours moved</AlertTitle>
        <AlertDescription>
          This week only: Thursday 4–6 PM in CS lab 2.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Exam deadline</AlertTitle>
        <AlertDescription>Midterm registration closes Friday at 5 PM.</AlertDescription>
      </Alert>
    </div>
  )
}

const alertCode = `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircleIcon, InfoIcon } from "lucide-react"

export function AlertDemo() {
  return (
    <Alert>
      <InfoIcon />
      <AlertTitle>Office hours moved</AlertTitle>
      <AlertDescription>This week: Thursday 4–6 PM.</AlertDescription>
    </Alert>
  )
}`

/** User avatar with image and fallback initials. */
function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="" alt="Student" />
        <AvatarFallback>JL</AvatarFallback>
      </Avatar>
      <div className="text-sm">
        <p className="font-medium">Jordan Lee</p>
        <p className="text-muted-foreground">Sophomore · CS</p>
      </div>
    </div>
  )
}

const avatarCode = `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage src="/avatar.png" alt="Student" />
      <AvatarFallback>JL</AvatarFallback>
    </Avatar>
  )
}`

/** Small labels for status and categories. */
function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Honors</Badge>
      <Badge variant="secondary">Lab required</Badge>
      <Badge variant="outline">3 credits</Badge>
    </div>
  )
}

const badgeCode = `import { Badge } from "@/components/ui/badge"

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Honors</Badge>
      <Badge variant="secondary">Lab required</Badge>
    </div>
  )
}`

/** Month grid for picking dates — highlight assignment due dates. */
function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-lg border"
    />
  )
}

const calendarCode = `import * as React from "react"
import { Calendar } from "@/components/ui/calendar"

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border" />
  )
}`

/** Carousel cycles slides — e.g. featured courses. */
function CarouselDemo() {
  return (
    <Carousel className="w-full max-w-md">
      <CarouselContent>
        {["Intro to Logic", "Data Viz", "Public Speaking"].map((title, i) => (
          <CarouselItem key={title}>
            <div className="rounded-xl border bg-muted/40 p-6 text-center">
              <BookOpenIcon className="mx-auto mb-2 size-8 opacity-70" />
              <p className="font-medium">{title}</p>
              <p className="text-sm text-muted-foreground">Spotlight course {i + 1}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

const carouselCode = `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function CarouselDemo() {
  return (
    <Carousel className="w-full max-w-md">
      <CarouselContent>
        <CarouselItem>
          <div className="p-6 border rounded-xl">Featured course</div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}`

/** Chart wraps Recharts with theme-aware colors — study hours per week. */
function ChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="h-56 w-full max-w-lg">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="week" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="hours" fill="var(--color-hours)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

const chartCode = `import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

const data = [{ week: "W1", hours: 8 }, { week: "W2", hours: 12 }]

export function ChartDemo() {
  return (
    <ChartContainer
      config={{ hours: { label: "Hours", color: "hsl(var(--chart-1))" } }}
      className="h-56 w-full max-w-lg"
    >
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="week" />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="hours" fill="var(--color-hours)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}`

const grades = [
  { course: "CS 201", grade: "A-", credits: 4 },
  { course: "MATH 220", grade: "B+", credits: 3 },
  { course: "ENG 101", grade: "A", credits: 3 },
]

/** Data table lists structured rows — course grades example. */
function DataTableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Course</TableHead>
          <TableHead>Grade</TableHead>
          <TableHead className="text-right">Credits</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {grades.map((row) => (
          <TableRow key={row.course}>
            <TableCell className="font-medium">{row.course}</TableCell>
            <TableCell>{row.grade}</TableCell>
            <TableCell className="text-right">{row.credits}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const dataTableCode = `import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function DataTableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Course</TableHead>
          <TableHead>Grade</TableHead>
          <TableHead className="text-right">Credits</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>CS 201</TableCell>
          <TableCell>A-</TableCell>
          <TableCell className="text-right">4</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`

/** Empty state when there is nothing to show yet. */
function EmptyDemo() {
  return (
    <Empty className="max-w-md border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BookOpenIcon />
        </EmptyMedia>
        <EmptyTitle>No bookmarks yet</EmptyTitle>
        <EmptyDescription>
          Save courses from search to build your plan for next term.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Browse catalog</Button>
      </EmptyContent>
    </Empty>
  )
}

const emptyCode = `import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Button } from "@/components/ui/button"
import { BookOpenIcon } from "lucide-react"

export function EmptyDemo() {
  return (
    <Empty className="border max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon"><BookOpenIcon /></EmptyMedia>
        <EmptyTitle>No bookmarks yet</EmptyTitle>
        <EmptyDescription>Save courses to your plan.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Browse catalog</Button>
      </EmptyContent>
    </Empty>
  )
}`

/** Hover card shows rich preview on hover — instructor bio snippet. */
function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger>
        <Button variant="link" className="h-auto p-0 text-base">
          Prof. Rivera
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback>DR</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <p className="text-sm font-medium">Dr. Dana Rivera</p>
            <p className="text-xs text-muted-foreground">
              Algorithms · OH: Tue/Thu 1–3 PM
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

const hoverCardCode = `import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" />}>Prof. Rivera</HoverCardTrigger>
      <HoverCardContent>Office hours Tue/Thu 1–3 PM</HoverCardContent>
    </HoverCard>
  )
}`

/** Pagination splits long result sets into pages. */
function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

const paginationCode = `import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`

/** Progress bar for completion — syllabus checklist. */
function ProgressDemo() {
  const [v, setV] = React.useState(68)
  React.useEffect(() => {
    const t = window.setInterval(() => {
      setV((x) => (x >= 100 ? 0 : x + 2))
    }, 1200)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="w-full max-w-md space-y-2">
      <div className="flex justify-between text-sm">
        <span>Course completion</span>
        <span className="tabular-nums">{v}%</span>
      </div>
      <Progress value={v} />
    </div>
  )
}

const progressCode = `import * as React from "react"
import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  return (
    <div className="w-full max-w-md space-y-2">
      <p className="text-sm">Course completion</p>
      <Progress value={68} />
    </div>
  )
}`

/** Skeleton placeholders while content loads. */
function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-md items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  )
}

const skeletonCode = `import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonDemo() {
  return (
    <div className="flex gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  )
}`

/** Basic table for tabular data. */
function TableDemo() {
  return <DataTableDemo />
}

const tableCode = dataTableCode

/** Tabs switch between related views — lecture notes, assignments, resources. */
function TabsDemo() {
  return (
    <Tabs defaultValue="notes" className="w-full max-w-lg">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="notes">Lecture notes</TabsTrigger>
        <TabsTrigger value="assignments">Assignments</TabsTrigger>
        <TabsTrigger value="resources">Resources</TabsTrigger>
      </TabsList>
      <TabsContent value="notes" className="rounded-lg border p-4 text-sm">
        Week 5 slides and annotated PDF in Drive.
      </TabsContent>
      <TabsContent value="assignments" className="rounded-lg border p-4 text-sm">
        Problem set 4 due Sunday 11:59 PM.
      </TabsContent>
      <TabsContent value="resources" className="rounded-lg border p-4 text-sm">
        Textbook ch. 7–8, optional video walkthrough.
      </TabsContent>
    </Tabs>
  )
}

const tabsCode = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function TabsDemo() {
  return (
    <Tabs defaultValue="notes" className="w-full max-w-lg">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="notes">Lecture notes</TabsTrigger>
        <TabsTrigger value="assignments">Assignments</TabsTrigger>
        <TabsTrigger value="resources">Resources</TabsTrigger>
      </TabsList>
      <TabsContent value="notes" className="p-4 border rounded-lg">Notes…</TabsContent>
    </Tabs>
  )
}`

export const dataDisplayDemos: ComponentDemoBundle[] = [
  {
    slug: "accordion",
    name: "Accordion",
    category: "Data Display",
    description: "Vertically stacked sections with one or many open at a time.",
    code: accordionCode,
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        default: '"single"',
        description: "Whether one or many panels can be open.",
      },
      {
        name: "collapsible",
        type: "boolean",
        description: "When type is single, allow closing the open item.",
      },
    ],
    Demo: AccordionDemo,
  },
  {
    slug: "alert",
    name: "Alert",
    category: "Data Display",
    description: "Inline message for status, warnings, and errors.",
    code: alertCode,
    props: [
      {
        name: "variant",
        type: '"default" | "destructive"',
        default: '"default"',
        description: "Semantic tone.",
      },
    ],
    Demo: AlertDemo,
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "Data Display",
    description: "Profile image with text fallback initials.",
    code: avatarCode,
    props: [
      {
        name: "src",
        type: "string",
        description: "Image URL.",
      },
    ],
    Demo: AvatarDemo,
  },
  {
    slug: "badge",
    name: "Badge",
    category: "Data Display",
    description: "Compact label for counts and status.",
    code: badgeCode,
    props: [
      {
        name: "variant",
        type: "string",
        default: '"default"',
        description: "Visual style.",
      },
    ],
    Demo: BadgeDemo,
  },
  {
    slug: "calendar",
    name: "Calendar",
    category: "Data Display",
    description: "Accessible month grid from react-day-picker.",
    code: calendarCode,
    props: [
      {
        name: "mode",
        type: '"single" | "range" | "multiple"',
        description: "Selection behavior.",
      },
    ],
    Demo: CalendarDemo,
  },
  {
    slug: "carousel",
    name: "Carousel",
    category: "Data Display",
    description: "Swipeable slides with prev/next controls.",
    code: carouselCode,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Scroll axis.",
      },
    ],
    Demo: CarouselDemo,
  },
  {
    slug: "chart",
    name: "Chart",
    category: "Data Display",
    description: "Themed Recharts wrapper with CSS variables for series colors.",
    code: chartCode,
    props: [
      {
        name: "config",
        type: "ChartConfig",
        description: "Maps data keys to labels and colors.",
      },
    ],
    Demo: ChartDemo,
  },
  {
    slug: "data-table",
    name: "Data Table",
    category: "Data Display",
    description: "Composable table primitives; pair with TanStack Table for sorting.",
    code: dataTableCode,
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Table, header, body, rows, and cells.",
      },
    ],
    Demo: DataTableDemo,
  },
  {
    slug: "empty",
    name: "Empty",
    category: "Data Display",
    description: "Friendly placeholder when a list or view has no data.",
    code: emptyCode,
    props: [
      {
        name: "className",
        type: "string",
        description: "Layout and width.",
      },
    ],
    Demo: EmptyDemo,
  },
  {
    slug: "hover-card",
    name: "Hover Card",
    category: "Data Display",
    description: "Rich preview anchored to a trigger on hover/focus.",
    code: hoverCardCode,
    props: [
      {
        name: "openDelay",
        type: "number",
        description: "Delay before opening (from primitive).",
      },
    ],
    Demo: HoverCardDemo,
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "Data Display",
    description: "Page navigation for long lists of results.",
    code: paginationCode,
    props: [
      {
        name: "isActive",
        type: "boolean",
        description: "Highlights the current page link.",
      },
    ],
    Demo: PaginationDemo,
  },
  {
    slug: "progress",
    name: "Progress",
    category: "Data Display",
    description: "Determinate progress bar for completion percentage.",
    code: progressCode,
    props: [
      {
        name: "value",
        type: "number | null",
        description: "0–100 completion; null for indeterminate.",
      },
    ],
    Demo: ProgressDemo,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "Data Display",
    description: "Loading placeholder with pulse animation.",
    code: skeletonCode,
    props: [
      {
        name: "className",
        type: "string",
        description: "Shape and size via Tailwind.",
      },
    ],
    Demo: SkeletonDemo,
  },
  {
    slug: "table",
    name: "Table",
    category: "Data Display",
    description: "Semantic table with scroll container and styled cells.",
    code: tableCode,
    props: [
      {
        name: "className",
        type: "string",
        description: "Applied to the scroll wrapper.",
      },
    ],
    Demo: TableDemo,
  },
  {
    slug: "tabs",
    name: "Tabs",
    category: "Data Display",
    description: "Switch between panels with a tab list.",
    code: tabsCode,
    props: [
      {
        name: "defaultValue",
        type: "string",
        description: "Initially selected tab when uncontrolled.",
      },
    ],
    Demo: TabsDemo,
  },
]
