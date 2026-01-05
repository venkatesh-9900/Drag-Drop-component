import * as React from "react"
import { cn } from "@/components/libs/utils"

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-9 w-full rounded-md border px-3 py-1 text-sm",
        className
      )}
      {...props}
    />
  )
}
