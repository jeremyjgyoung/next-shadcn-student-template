"use client"

import * as React from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { ComponentDemoBundle } from "@/lib/component-types"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

/** Destructive confirmation before an irreversible action. */
function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        className={cn(buttonVariants({ variant: "destructive", size: "sm" }))}
      >
        Drop course
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Drop CS 201?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes you from the roster and may affect financial aid. This
            cannot be undone after the add/drop deadline.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep enrolled</AlertDialogCancel>
          <AlertDialogAction>Confirm drop</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

const alertDialogCode = `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
        Drop course
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Drop CS 201?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone after the deadline.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Confirm</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`

/** Modal dialog for focused tasks. */
function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger className={cn(buttonVariants({ size: "sm" }))}>
        Request extension
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Extension request</DialogTitle>
          <DialogDescription>
            Explain why you need more time. Your instructor will be notified.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="submit" size="sm">
            Send request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const dialogCode = `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button size="sm" />}>Open</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Description</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button size="sm">Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`

/** Drawer slides in from the edge — strong on mobile. */
function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger
        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
      >
        Campus map
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Science quad</DrawerTitle>
          <DrawerDescription>
            Buildings A–D · tap a pin for room numbers.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose className={cn(buttonVariants({ variant: "outline" }))}>
            Close
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

const drawerCode = `import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" size="sm" />}>Open</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Title</DrawerTitle>
          <DrawerDescription>Description</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`

/** Sheet is a side panel — good for filters on larger screens. */
function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger
        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
      >
        Filters
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Course filters</SheetTitle>
          <SheetDescription>
            Narrow by department, credits, and meeting days.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-3 text-sm text-muted-foreground">
          <p>Department: Computer Science</p>
          <p>Credits: 3–4</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}

const sheetCode = `import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

export function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="sm" />}>Filters</SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Course filters</SheetTitle>
          <SheetDescription>Narrow your search.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}`

/** Sonner shows toast notifications — try the button below. */
function SonnerDemo() {
  return (
    <Button
      size="sm"
      type="button"
      onClick={() => toast.success("Assignment submitted successfully.")}
    >
      Show toast
    </Button>
  )
}

const sonnerCode = `import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function SonnerDemo() {
  return (
    <Button type="button" onClick={() => toast.success("Saved!")}>
      Show toast
    </Button>
  )
}`

/** Breadcrumb shows the current location in a hierarchy. */
function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

const breadcrumbCode = `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`

/** Command palette for search — also opened with ⌘K in the header. */
function CommandDemo() {
  return (
    <Command className="max-w-lg rounded-xl border shadow-md">
      <CommandInput placeholder="Search courses, buildings, people…" />
      <CommandList>
        <CommandEmpty>No matches.</CommandEmpty>
        <CommandGroup heading="Courses">
          <CommandItem>CS 201 — Data Structures</CommandItem>
          <CommandItem>MATH 220 — Linear Algebra</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

const commandCode = `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export function CommandDemo() {
  return (
    <Command className="rounded-xl border shadow-md">
      <CommandInput placeholder="Search…" />
      <CommandList>
        <CommandEmpty>No matches.</CommandEmpty>
        <CommandGroup heading="Courses">
          <CommandItem>CS 201</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}`

/** Context menu on right-click. */
function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-24 w-full max-w-md items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
        Right-click for quick actions
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Highlight</ContextMenuItem>
        <ContextMenuItem>Add to study deck</ContextMenuItem>
        <ContextMenuItem variant="destructive">Remove</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

const contextMenuCode = `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="border border-dashed rounded-lg p-8">
        Right-click me
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem>Paste</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`

/** Dropdown menu for actions in a compact button. */
function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
      >
        Account
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Grades</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const dropdownMenuCode = `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>Menu</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Item</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`

/** Menubar mimics desktop app menus. */
function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New note</MenubarItem>
          <MenubarItem>Open…</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Save</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Zoom in</MenubarItem>
          <MenubarItem>Zoom out</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

const menubarCode = `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`

/** Navigation menu for site sections with mega-menu style content. */
function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Programs</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-2 p-4 sm:w-[280px]">
              <li>
                <NavigationMenuLink
                  href="#"
                  className="block flex-col items-start rounded-md p-3 hover:bg-muted"
                >
                  <span className="text-sm font-medium">Undergraduate</span>
                  <span className="text-xs text-muted-foreground">
                    Majors, minors, and advising
                  </span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink
                  href="#"
                  className="block flex-col items-start rounded-md p-3 hover:bg-muted"
                >
                  <span className="text-sm font-medium">Graduate</span>
                  <span className="text-xs text-muted-foreground">
                    MS / PhD tracks
                  </span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const navigationMenuCode = `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Programs</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#">Undergraduate</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`

/** Popover anchors rich content to a trigger. */
function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger
        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
      >
        Grade scale
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <p className="text-sm font-medium">Typical curve</p>
        <p className="mt-2 text-xs text-muted-foreground">
          A: 90+ · B: 80–89 · C: 70–79 — see syllabus for full policy.
        </p>
      </PopoverContent>
    </Popover>
  )
}

const popoverCode = `import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" size="sm" />}>Info</PopoverTrigger>
      <PopoverContent>Extra details here.</PopoverContent>
    </Popover>
  )
}`

/** Tooltip for short hints on hover or focus. */
function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
      >
        GPA
      </TooltipTrigger>
      <TooltipContent>
        <p>Grade point average for graded credits only.</p>
      </TooltipContent>
    </Tooltip>
  )
}

const tooltipCode = `import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="sm" />}>GPA</TooltipTrigger>
      <TooltipContent>Short explanation.</TooltipContent>
    </Tooltip>
  )
}`

export const feedbackDemos: ComponentDemoBundle[] = [
  {
    slug: "alert-dialog",
    name: "Alert Dialog",
    category: "Feedback",
    description: "Modal confirmation for destructive or important actions.",
    code: alertDialogCode,
    props: [
      {
        name: "open",
        type: "boolean",
        description: "Controlled visibility.",
      },
    ],
    Demo: AlertDialogDemo,
  },
  {
    slug: "dialog",
    name: "Dialog",
    category: "Feedback",
    description: "Modal surface for forms and focused content.",
    code: dialogCode,
    props: [
      {
        name: "modal",
        type: "boolean",
        default: "true",
        description: "Whether focus is trapped inside.",
      },
    ],
    Demo: DialogDemo,
  },
  {
    slug: "drawer",
    name: "Drawer",
    category: "Feedback",
    description: "Bottom or edge sheet optimized for touch devices.",
    code: drawerCode,
    props: [
      {
        name: "direction",
        type: "string",
        description: "Edge from which the drawer opens.",
      },
    ],
    Demo: DrawerDemo,
  },
  {
    slug: "sheet",
    name: "Sheet",
    category: "Feedback",
    description: "Slides in from a screen edge; great for filters and detail.",
    code: sheetCode,
    props: [
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        default: '"right"',
        description: "Which edge the sheet attaches to.",
      },
    ],
    Demo: SheetDemo,
  },
  {
    slug: "sonner",
    name: "Sonner",
    category: "Feedback",
    description: "Toast notifications with stacking and theming.",
    code: sonnerCode,
    props: [
      {
        name: "position",
        type: "ToastPosition",
        description: "Set on the Toaster in your layout.",
      },
    ],
    Demo: SonnerDemo,
  },
]

export const navigationDemos: ComponentDemoBundle[] = [
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    category: "Navigation",
    description: "Shows the trail of pages leading to the current route.",
    code: breadcrumbCode,
    props: [
      {
        name: "separator",
        type: "ReactNode",
        description: "Override the default chevron between items.",
      },
    ],
    Demo: BreadcrumbDemo,
  },
  {
    slug: "command",
    name: "Command",
    category: "Navigation",
    description: "⌘K-style searchable command list built on cmdk.",
    code: commandCode,
    props: [
      {
        name: "shouldFilter",
        type: "boolean",
        default: "true",
        description: "Whether cmdk filters items as you type.",
      },
    ],
    Demo: CommandDemo,
  },
  {
    slug: "context-menu",
    name: "Context Menu",
    category: "Navigation",
    description: "Right-click menu for contextual actions.",
    code: contextMenuCode,
    props: [
      {
        name: "modal",
        type: "boolean",
        description: "Whether the menu behaves as a modal layer.",
      },
    ],
    Demo: ContextMenuDemo,
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    category: "Navigation",
    description: "Anchored menu triggered by a button or control.",
    code: dropdownMenuCode,
    props: [
      {
        name: "align",
        type: '"start" | "center" | "end"',
        description: "Alignment relative to the trigger.",
      },
    ],
    Demo: DropdownMenuDemo,
  },
  {
    slug: "menubar",
    name: "Menubar",
    category: "Navigation",
    description: "Horizontal menu bar similar to desktop applications.",
    code: menubarCode,
    props: [
      {
        name: "loop",
        type: "boolean",
        description: "Keyboard wrap behavior between items.",
      },
    ],
    Demo: MenubarDemo,
  },
  {
    slug: "navigation-menu",
    name: "Navigation Menu",
    category: "Navigation",
    description: "Accessible nav with optional mega-menu content.",
    code: navigationMenuCode,
    props: [
      {
        name: "delayDuration",
        type: "number",
        description: "Hover delay before opening (via primitive).",
      },
    ],
    Demo: NavigationMenuDemo,
  },
  {
    slug: "popover",
    name: "Popover",
    category: "Navigation",
    description: "Floating panel anchored to a trigger element.",
    code: popoverCode,
    props: [
      {
        name: "modal",
        type: "boolean",
        description: "Whether interaction outside closes immediately.",
      },
    ],
    Demo: PopoverDemo,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "Navigation",
    description: "Short hint shown on hover or keyboard focus.",
    code: tooltipCode,
    props: [
      {
        name: "delay",
        type: "number",
        description: "Delay before showing (provider-level).",
      },
    ],
    Demo: TooltipDemo,
  },
]
