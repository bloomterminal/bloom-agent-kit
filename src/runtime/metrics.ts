export function nowIso(): string {
  return new Date().toISOString();
}

export function durationMs(start: number): number {
  return Math.max(0, Date.now() - start);
}
