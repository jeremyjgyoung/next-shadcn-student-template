"use client"

import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentPreview } from "@/components/component-preview"
import { PropsTable } from "@/components/props-table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getRegistryEntry } from "@/components/demos/registry-full"

type ComponentDemoPageProps = {
  slug: string
}

/** Full component reference view: breadcrumbs, live demo, code, and props. */
export function ComponentDemoPage({ slug }: ComponentDemoPageProps) {
  const entry = getRegistryEntry(slug)
  if (!entry) {
    notFound()
  }

  const Demo = entry.Demo

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/#browse" />}>
              Components
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{entry.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">{entry.name}</h1>
          <Badge variant="secondary">{entry.category}</Badge>
        </div>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {entry.description}
        </p>
      </div>

      <Separator />

      <section className="space-y-4">
        <h2 className="text-lg font-medium">Interactive demo</h2>
        <ComponentPreview code={entry.code}>
          <Demo />
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-medium">Common props</h2>
        <PropsTable rows={entry.props} />
      </section>
    </div>
  )
}
