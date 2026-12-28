// Reads the window a run was asked for.

import type { Window } from "./types.ts";

function toDate(text: string): Date {
  const date = new Date(text);
  if (Number.isNaN(date.getTime()))
    throw new TypeError(`"${text}" is not a time, such as 2026-03-02 or 2026-03-02T09:00Z`);
  return date;
}

/** The window between two times. A date alone means its midnight in UTC. */
export function toWindow(from: string, to: string): Window {
  const window = { from: toDate(from).toISOString(), to: toDate(to).toISOString() };
  if (window.from >= window.to) throw new Error(`the window ends (${to}) before it starts (${from})`);
  return window;
}

/** The window of so many days that ends at a time. */
export function lastDays(days: string, to: string): Window {
  const length = Number(days);
  if (!Number.isFinite(length) || length <= 0) throw new Error(`"${days}" is not a number of days`);
  return toWindow(new Date(toDate(to).getTime() - length * 86_400_000).toISOString(), to);
}
