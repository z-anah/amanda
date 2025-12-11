import * as React from "react"
import { cn } from "@/lib/utils"

export function MiniCard({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        "bg-card border rounded-lg shadow-sm flex flex-col",
        className
      )}
      {...props}
    />
  )
}

export function MiniCardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn("px-3 py-1", className)}
      {...props}
    />
  )
}
