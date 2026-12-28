import type { Window } from "./types.ts";

function toDate(text: string): Date {
  const date = new Date(text);
  if (Number.isNaN(date.getTime()))
    throw new TypeError(`"${text}" is not a time, such as 2026-03-02 or 2026-03-02T09:00Z`);
  return date;
}

/** The window from one time up to, but not including, another. A date alone means its midnight in UTC. */
export function toWindow(from: string, to: string): Window {
  const window = { from: toDate(from), to: toDate(to) };
  if (window.from >= window.to) throw new Error(`the window ends (${to}) before it starts (${from})`);
  return window;
}
