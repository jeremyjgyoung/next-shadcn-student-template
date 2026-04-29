"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { componentRegistry } from "@/components/demos/registry-full"

/** Inline Command palette on the home page (same data as ⌘K in the header). */
export function LandingHeroCommand() {
  const router = useRouter()

  const groups = React.useMemo(() => {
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
  }, [])

  return (
    <Command className="rounded-xl border bg-popover shadow-md">
      <CommandInput placeholder="Search every component (or press ⌘K globally)…" />
      <CommandList>
        <CommandEmpty>No matches.</CommandEmpty>
        {groups.map((group) => (
          <CommandGroup key={group.title} heading={group.title}>
            {group.items.map((item) => (
              <CommandItem
                key={item.slug}
                value={`${item.name} ${item.slug} ${item.category}`}
                onSelect={() => router.push(`/components/${item.slug}`)}
              >
                <span>{item.name}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {item.category}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </Command>
  )
}
