import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const demos = [
  {
    title: "Page 1 — Buttons & Inputs",
    href: "/page-1",
    text: "Visual tour of Button variants plus Input, Label, and Textarea components.",
  },
  {
    title: "Page 2 — Form",
    href: "/page-2",
    text: "A validated contact form built with Form, react-hook-form, zod, and Sonner.",
  },
  {
    title: "Page 3 — Counter",
    href: "/page-3",
    text: "A tiny state demo using useState with shadcn Button and Card primitives.",
  },
  {
    title: "Page 4 — Data Display",
    href: "/page-4",
    text: "Client-side row filtering with Tabs, plus status badges inside a Table.",
  },
]

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="py-10 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">shadcn Component Demos</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          A minimal tour of basic shadcn primitives with small, working examples.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {demos.map((demo) => (
          <Card key={demo.href}>
            <CardHeader>
              <CardTitle>{demo.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{demo.text}</p>
              <Button render={<Link href={demo.href} />} nativeButton={false}>
                Open demo
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
