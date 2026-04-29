import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function Page1() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Page 1 — Buttons & Inputs</h1>
        <p className="text-muted-foreground">
          This page demonstrates shadcn&apos;s <code>Button</code>, <code>Input</code>,{" "}
          <code>Label</code>, and <code>Textarea</code> components. Buttons come in six
          variants for different visual emphasis; inputs and textareas are paired with
          labels for accessibility.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>

      <div className="max-w-md space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" placeholder="you@example.com" />
      </div>

      <div className="max-w-md space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" placeholder="Write something..." />
      </div>
    </div>
  )
}
