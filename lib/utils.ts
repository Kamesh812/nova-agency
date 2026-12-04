/**
 * Joins class names and skips falsy values, so conditional classes stay readable:
 *   cn("base", isOpen && "is-open", className)
 */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
