"use client"

import * as React from "react"
import { SidebarInset } from "@/components/ui/sidebar"
import { SiteHeader } from "@/components/site-header"
import { SiteSidebar } from "@/components/site-sidebar"

type AppShellProps = {
  children: React.ReactNode
}

/** Main chrome: collapsible sidebar, top bar with search, and content area. */
export function AppShell({ children }: AppShellProps) {
  return (
    <>
      <SiteSidebar />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col gap-8 p-4 md:p-8">{children}</div>
      </SidebarInset>
    </>
  )
}
