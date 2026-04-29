"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { z } from "zod/v3"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export default function Page2() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  })

  function onSubmit(values) {
    toast.success(`Submitted: ${values.name} | ${values.email} | ${values.message}`)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Page 2 — Form</h1>
        <p className="text-muted-foreground">
          This page demonstrates shadcn&apos;s <code>Form</code> component, which wraps{" "}
          <code>react-hook-form</code> and <code>zod</code> for validation. On submit, a{" "}
          <code>Sonner</code> toast displays the submitted values.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md space-y-4">
          {["name", "email"].map((field) => (
            <FormField
              key={field}
              control={form.control}
              name={field}
              render={({ field: f }) => (
                <FormItem>
                  <FormLabel className="capitalize">{field}</FormLabel>
                  <FormControl>
                    <Input {...f} type={field === "email" ? "email" : "text"} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message</FormLabel>
                <FormControl>
                  <Textarea {...field} rows={4} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </form>
      </Form>
    </div>
  )
}
