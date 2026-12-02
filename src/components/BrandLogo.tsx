import { cn } from "@/lib/utils";

interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <img
        src={inverted ? "/images/acba-logo-light.png" : "/images/acba-logo.png"}
        alt=""
        aria-hidden="true"
        className="h-8 w-8 shrink-0 object-contain"
      />
      <span className="flex items-baseline gap-1.5 text-sm tracking-tight whitespace-nowrap sm:text-base">
        <span
          className={cn(
            "font-display font-bold",
            inverted ? "text-white" : "text-slate-900",
          )}
        >
          ACBA
        </span>
        <span
          className={cn(
            "font-display font-medium",
            inverted ? "text-slate-300" : "text-slate-600",
          )}
        >
          Business Solutions
        </span>
      </span>
    </span>
  );
}
