import { cn } from "@/components/libs/utils"

export function Button({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "rounded-md px-2 py-1 text-sm hover:bg-neutral-200",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
