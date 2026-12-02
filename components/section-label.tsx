import { cn } from "@/lib/utils"

type SectionLabelProps = {
  children: React.ReactNode
  className?: string
  /** default = muted on light sections; light = on dark video/hero; inverse = on inverted (light-on-dark) blocks */
  tone?: "default" | "light" | "inverse"
  /** section = short uppercase mark; plain = sentence-case eyebrow (hero / long labels) */
  variant?: "section" | "plain"
}

export function SectionLabel({
  children,
  className,
  tone = "default",
  variant = "section",
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-block",
        variant === "section" && "text-[11px] font-medium uppercase tracking-[0.24em]",
        variant === "plain" && "text-sm tracking-wide",
        tone === "default" && "text-muted-foreground",
        tone === "light" && "text-white/55",
        tone === "inverse" && "text-background/45",
        className
      )}
    >
      {children}
    </span>
  )
}
