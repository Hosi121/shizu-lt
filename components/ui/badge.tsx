import * as React from "react";
import { cn } from "@/lib/utils";

const badgeStyles =
  "inline-flex items-center rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement>;

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, ...props }, ref) => (
    <span ref={ref} className={cn(badgeStyles, className)} {...props} />
  ),
);
Badge.displayName = "Badge";

export { Badge };
