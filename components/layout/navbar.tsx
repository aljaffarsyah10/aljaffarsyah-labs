"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import {
  CommandPalette,
  type CommandPaletteProject,
} from "@/components/shared/CommandPalette";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

interface NavbarProps {
  projects?: CommandPaletteProject[];
}

export function Navbar({ projects = [] }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const isOpen = openPathname === pathname;
  const setIsOpen = (next: boolean) => setOpenPathname(next ? pathname : null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`print:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 border-b border-border shadow-lg shadow-slate-950/5 dark:shadow-black/40 backdrop-blur-xl"
          : "bg-background/60 border-b border-border/50 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-6 sm:px-8"
      >
        <Link
          href="/"
          className="text-xl sm:text-2xl font-black tracking-tight text-foreground hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          ALJAFFARSYAH
          <span className="gradient-text font-semibold">.LABS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`transition-colors hover:text-foreground py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded ${
                  isActive
                    ? "text-foreground font-bold border-b-2 border-indigo-600 dark:border-sky-400"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions: Command Palette + Theme Toggle + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <CommandPalette projects={projects} />
          <ThemeToggle />
          <Link
            href="/contact"
            className="gradient-cta rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg hover:shadow-indigo-500/30 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile Actions: Quick Search + Theme Toggle + Hamburger Sheet */}
        <div className="flex md:hidden items-center gap-2">
          <CommandPalette projects={projects} compact />
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={isOpen}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[280px] sm:w-[320px] bg-background border-l border-border text-foreground p-6"
            >
              <SheetHeader className="text-left mb-8">
                <SheetTitle className="text-lg font-black tracking-tight text-foreground">
                  ALJAFFARSYAH
                  <span className="gradient-text font-semibold">.LABS</span>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 text-sm uppercase tracking-wider">
                {navItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsOpen(false)}
                      className={`min-h-[44px] flex items-center py-2 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded ${
                        isActive
                          ? "text-foreground font-bold"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-4 border-t border-border">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="gradient-cta inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Let&apos;s Talk
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
