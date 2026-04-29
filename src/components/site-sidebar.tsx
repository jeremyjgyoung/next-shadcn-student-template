"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { componentRegistry } from "@/components/demos/registry-full"
import type { ComponentCategory } from "@/lib/component-types"
import { BookOpenIcon, GraduationCapIcon } from "lucide-react"

const CATEGORY_ORDER: ComponentCategory[] = [
  "Layout",
  "Forms",
  "Data Display",
  "Feedback",
  "Navigation",
  "Extended",
]

export function SiteSidebar() {
  const pathname = usePathname()

  const grouped = React.useMemo(() => {
    const map = new Map<ComponentCategory, typeof componentRegistry>()
    for (const entry of componentRegistry) {
      const arr = map.get(entry.category) ?? []
      arr.push(entry)
      map.set(entry.category, arr)
    }
    for (const [, arr] of map) {
      arr.sort((a, b) => a.name.localeCompare(b.name))
    }
    return map
  }, [])

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="border-b border-sidebar-border px-2 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <GraduationCapIcon className="size-5 shrink-0" />
          <span className="truncate group-data-[collapsible=icon]:hidden">
            shadcn Student
          </span>
        </Link>
        <p className="px-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          Component reference
        </p>
      </SidebarHeader>
      <SidebarContent>
        {CATEGORY_ORDER.map((category) => {
          const items = grouped.get(category)
          if (!items?.length) return null
          return (
            <SidebarGroup key={category}>
              <SidebarGroupLabel className="flex items-center gap-1.5">
                <BookOpenIcon className="size-3.5 opacity-70" />
                {category}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => {
                    const href = `/components/${item.slug}`
                    const active =
                      pathname === href ||
                      pathname.startsWith(`${href}/`)
                    return (
                      <SidebarMenuItem key={item.slug}>
                        <SidebarMenuButton
                          render={<Link href={href} />}
                          isActive={active}
                          tooltip={item.name}
                        >
                          {item.name}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )
        })}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
