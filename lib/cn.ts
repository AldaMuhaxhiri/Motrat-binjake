type ClassValue = string | false | null | undefined;

/**
 * Conditionally join class names. Keeps call sites readable without a dependency.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
