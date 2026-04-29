import { notFound } from "next/navigation"
import { COMPONENT_SLUGS } from "@/lib/component-slugs"
import { getAllSlugs } from "@/lib/component-registry"
import { ComponentDemoPage } from "@/components/component-demo-page"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

function humanizeSlug(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  if (!isValidSlug(slug)) {
    return { title: "Not found" }
  }
  const label = humanizeSlug(slug)
  return {
    title: `${label} · shadcn Student`,
    description: `Interactive shadcn/ui demo and copy-paste source for ${label}.`,
  }
}

function isValidSlug(slug: string): boolean {
  return (COMPONENT_SLUGS as readonly string[]).includes(slug)
}

export default async function ComponentReferencePage({ params }: PageProps) {
  const { slug } = await params
  if (!isValidSlug(slug)) {
    notFound()
  }
  return <ComponentDemoPage slug={slug} />
}
