/** One reversible timeline for the Blender modules and their DOM image surfaces. */
export const REISE_ENDE = 14;
export const WELTEN_START = 4.4;
export const WELTEN_SCHRITT = 1.6;

export const begrenzen = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const weich = (n: number) => { const t = begrenzen(n); return t * t * (3 - 2 * t); };
export const mischen = (a: number, b: number, t: number) => a + (b - a) * t;
export const modulEntfaltung = (p: number, index: number) => weich((p - 1.5 - index * .1) / 1.05);
export const weltenAnkunft = (p: number) => weich((p - 2.8) / 1.45);

/** Affine projection of a module's top surface, in canvas-local CSS pixels. */
export type ModulProjektion = {
  x: number; y: number;
  a: number; b: number; c: number; d: number;
  tiefe: number;
};
