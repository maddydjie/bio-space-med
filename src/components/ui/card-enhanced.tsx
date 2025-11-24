import * as React from "react";
import { cn } from "@/lib/utils";

const CardEnhanced = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }
>(({ className, glow = false, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border backdrop-blur-xl bg-card/50 text-card-foreground shadow-xl transition-all duration-300",
      glow && "shadow-primary/20 hover:shadow-primary/40",
      className
    )}
    {...props}
  />
));
CardEnhanced.displayName = "CardEnhanced";

export { CardEnhanced };
