"use client"

import * as React from "react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism"
import { useTheme } from "next-themes"
import { CheckIcon, CopyIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type CodeBlockProps = {
  code: string
  language?: string
  className?: string
}

export function CodeBlock({
  code,
  language = "tsx",
  className,
}: CodeBlockProps) {
  const { resolvedTheme } = useTheme()
  const [copied, setCopied] = React.useState(false)
  const isDark = resolvedTheme === "dark"

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    toast.success("Copied to clipboard!")
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-muted/30",
        className
      )}
    >
      <Button
        type="button"
        size="icon-xs"
        variant="secondary"
        className="absolute top-2 right-2 z-10 size-7"
        onClick={handleCopy}
        aria-label="Copy code"
      >
        {copied ? (
          <CheckIcon className="size-3.5" />
        ) : (
          <CopyIcon className="size-3.5" />
        )}
      </Button>
      <SyntaxHighlighter
        language={language}
        style={isDark ? oneDark : oneLight}
        customStyle={{
          margin: 0,
          padding: "1rem",
          paddingRight: "2.75rem",
          background: "transparent",
          fontSize: "0.8125rem",
          lineHeight: 1.6,
        }}
        codeTagProps={{
          className: "font-mono",
        }}
      >
        {code.trimEnd()}
      </SyntaxHighlighter>
    </div>
  )
}
