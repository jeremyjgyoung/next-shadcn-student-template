"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "Home", href: "/" },
  { label: "Page 1", href: "/page-1" },
  { label: "Page 2", href: "/page-2" },
  { label: "Page 3", href: "/page-3" },
  { label: "Page 4", href: "/page-4" },
]

export function NavBar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 block w-full border-b bg-muted shadow-sm">
      <nav className="flex h-16 w-full items-center px-4 md:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          ProjectName
        </Link>
        <div className="ml-auto flex items-center gap-2">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Button
                key={link.href}
                render={<Link href={link.href} />}
                nativeButton={false}
                size="default"
                variant="ghost"
                className={cn(
                  "rounded-md px-3 text-base active:translate-y-0",
                  isActive
                    ? "bg-foreground/10 text-foreground hover:bg-foreground/10"
                    : "bg-transparent text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                )}
              >
                {link.label}
              </Button>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
