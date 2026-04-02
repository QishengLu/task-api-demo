/**
 * Utility functions for the Task API
 */

/**
 * Format a date string to a human-readable format.
 * Accepts ISO 8601 strings like "2024-03-15T10:30:00Z".
 *
 * BUG #1: This function does NOT handle null / undefined / empty input.
 * Calling formatDate(undefined) will throw a TypeError.
 */
export function formatDate(dateStr: string): string {
  // ❌ No null/undefined check — crashes when dateStr is missing
  const normalized = dateStr.trim();
  const date = new Date(normalized);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

/**
 * Create a URL-friendly slug from a string.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Simple CSV line parser (does not handle quoted fields).
 */
export function parseCSVLine(line: string): string[] {
  return line.split(",").map((field) => field.trim());
}

/**
 * Calculate the priority score for sorting.
 * high = 3, medium = 2, low = 1
 */
export function priorityScore(priority: string): number {
  const scores: Record<string, number> = {
    high: 3,
    medium: 2,
    low: 1,
  };
  return scores[priority] ?? 0;
}
