import { useState } from "react";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const NAV_LINKS = [
  { label: "Solutions", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Portfolio", href: "#projects" },
  { label: "About", href: "#about" },
];

const MOBILE_LINKS = [
  { label: "Solutions", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Portfolio", href: "#projects" },
  { label: "Delivery Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="ACBA Enterprise Solutions Home"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 lg:px-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#contact">Request a Consultation</a>
          </Button>

          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-4 w-4" strokeWidth={1.75} />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader className="pr-8">
                  <SheetTitle>
                    <BrandLogo />
                  </SheetTitle>
                  <SheetDescription>
                    Custom Software &amp; Business Systems
                  </SheetDescription>
                </SheetHeader>
                <Separator className="my-5" />
                <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                  {MOBILE_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex h-11 items-center rounded-md px-3 text-base font-medium text-slate-900 transition-colors hover:bg-slate-100"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-auto pt-6">
                  <Button asChild size="lg" className="w-full">
                    <a href="#contact" onClick={() => setMobileOpen(false)}>
                      Request a Consultation
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
