"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CodeBlock } from "@/components/code-block"

type ComponentPreviewProps = {
  /** Live demo (interactive). */
  children: React.ReactNode
  /** Source code shown in the Code tab. */
  code: string
}

/**
 * Wraps a component demo with Preview / Code tabs and a syntax-highlighted,
 * copyable code panel.
 */
export function ComponentPreview({ children, code }: ComponentPreviewProps) {
  return (
    <Tabs defaultValue="preview" className="w-full gap-4">
      <TabsList className="grid w-full max-w-xs grid-cols-2">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent
        value="preview"
        className="rounded-xl border bg-card p-6 shadow-sm"
      >
        <div className="flex min-h-[12rem] flex-col items-start justify-center gap-4">
          {children}
        </div>
      </TabsContent>
      <TabsContent value="code" className="mt-0">
        <CodeBlock code={code} />
      </TabsContent>
    </Tabs>
  )
}
