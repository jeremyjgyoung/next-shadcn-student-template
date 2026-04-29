"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { SearchIcon } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { componentRegistry } from "@/components/demos/registry-full"
import { cn } from "@/lib/utils"

type SiteHeaderProps = {
  className?: string
}

export function SiteHeader({ className }: SiteHeaderProps) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80 md:px-6",
          className
        )}
      >
        <SidebarTrigger className="-ml-1 md:flex" />
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="relative h-8 flex-1 justify-start text-muted-foreground sm:max-w-sm md:flex-none"
          onClick={() => setOpen(true)}
        >
          <SearchIcon className="mr-2 size-4 shrink-0 opacity-50" />
          <span className="inline truncate">Search components…</span>
          <kbd className="pointer-events-none ml-auto hidden h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
        </div>
      </header>

      <CommandDialog open={open} onOpenChange={setOpen} showCloseButton>
        <CommandInput placeholder="Search components…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {COMPONENT_GROUPS.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.slug}
                  value={`${item.name} ${item.slug} ${item.category}`}
                  onSelect={() => {
                    setOpen(false)
                    router.push(`/components/${item.slug}`)
                  }}
                >
                  <span>{item.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">
                    {item.category}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}

const COMPONENT_GROUPS = (() => {
  const byCat = new Map<string, typeof componentRegistry>()
  for (const entry of componentRegistry) {
    const list = byCat.get(entry.category) ?? []
    list.push(entry)
    byCat.set(entry.category, list)
  }
  return Array.from(byCat.entries()).map(([title, items]) => ({
    title,
    items: [...items].sort((a, b) => a.name.localeCompare(b.name)),
  }))
})()
