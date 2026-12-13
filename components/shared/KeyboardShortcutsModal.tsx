"use client";

import { useEffect, useRef, useState } from "react";
import { Keyboard, X } from "lucide-react";
import { trapDialogFocus } from "@/lib/focus-trap";

const shortcuts = [
  { keys: ["Ctrl", "K"], description: "Open Quick Command Palette" },
  { keys: ["T"], description: "Toggle Light / Dark theme" },
  { keys: ["/"], description: "Focus search input on Projects catalog" },
  { keys: ["V"], description: "Toggle Grid / Carousel view on Projects catalog" },
  { keys: ["R"], description: "Reset active filters on Projects catalog" },
  { keys: ["P", "Space"], description: "Play / pause Project Carousel auto-advance" },
  { keys: ["["], description: "Go to Previous project (case study)" },
  { keys: ["]"], description: "Go to Next project (case study)" },
  { keys: ["←", "→"], description: "Navigate slides in Carousel or Lightbox" },
  { keys: ["Home", "End"], description: "First / last slide in Carousel or Lightbox" },
  { keys: ["?"], description: "Toggle this keyboard shortcuts modal" },
  { keys: ["Esc"], description: "Close modal or clear catalog search" },
];

export function KeyboardShortcutsModal() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab" && open) {
        trapDialogFocus(e, dialogRef.current);
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Escape" && open) {
        setOpen(false);
        return;
      }

      if (e.key !== "?") return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const activeDialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      if (activeDialog && !open) return;

      e.preventDefault();
      setOpen((prev) => !prev);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open keyboard shortcuts (?)"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="?"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
      >
        <Keyboard className="h-3.5 w-3.5" />
        <span>Shortcuts</span>
        <kbd className="hidden sm:inline-block rounded border border-border bg-muted/70 px-1 py-0.2 text-[10px]">
          ?
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm"
        >
          <div
            ref={dialogRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[85vh] overflow-y-auto overscroll-contain rounded-3xl border border-border bg-background/95 p-6 shadow-2xl backdrop-blur-xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Keyboard className="h-4 w-4 text-indigo-600 dark:text-sky-300" />
                <h2 className="text-base font-bold text-foreground">
                  Keyboard Shortcuts
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close keyboard shortcuts"
                className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="space-y-3">
              {shortcuts.map((item) => (
                <li
                  key={item.description}
                  className="flex items-center justify-between gap-4 text-xs"
                >
                  <span className="text-muted-foreground">
                    {item.description}
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    {item.keys.map((key) => (
                      <kbd
                        key={key}
                        className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground"
                      >
                        {key}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
