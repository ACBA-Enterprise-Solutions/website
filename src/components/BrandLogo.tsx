import { cn } from "@/lib/utils";

interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="7"
          fill={inverted ? "#1E293B" : "#0B1221"}
        />
        <path
          d="M9.5 22.5L15.75 8.5L22 22.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.75 17.5H19.75"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="23.5" cy="9.5" r="2" fill="#2563EB" />
      </svg>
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
          Enterprise Solutions
        </span>
      </span>
    </span>
  );
}
