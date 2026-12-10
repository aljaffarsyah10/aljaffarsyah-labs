/**
 * Traps Tab / Shift+Tab keyboard focus within a modal dialog container.
 */
export function trapDialogFocus(
  e: KeyboardEvent,
  container: HTMLElement | null
): void {
  if (e.key !== "Tab" || !container) return;

  const focusable = Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);

  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey) {
    if (
      document.activeElement === first ||
      !container.contains(document.activeElement)
    ) {
      e.preventDefault();
      last.focus();
    }
  } else if (
    document.activeElement === last ||
    !container.contains(document.activeElement)
  ) {
    e.preventDefault();
    first.focus();
  }
}
