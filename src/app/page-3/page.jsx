"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Page3() {
  const [count, setCount] = useState(0)

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Page 3 — Counter</h1>
        <p className="text-muted-foreground">
          This page demonstrates <code>useState</code> with shadcn <code>Button</code>{" "}
          and <code>Card</code>. Click the buttons to increment, decrement, or reset the
          count.
        </p>
      </div>

      <div className="flex justify-center">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Counter</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <p className="text-6xl font-bold tabular-nums">{count}</p>
            <div className="flex items-center justify-center gap-2">
              <Button variant="outline" onClick={() => setCount((c) => c - 1)}>
                −
              </Button>
              <Button variant="ghost" onClick={() => setCount(0)}>
                Reset
              </Button>
              <Button onClick={() => setCount((c) => c + 1)}>+</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
