/** Format an integer with a space every three digits: 12345 → "12 345". */
export const nb = (value: number): string => String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** Format a number with at most two decimals and a French comma: 1.25 → "1,25". */
export const fr = (value: number): string => String(Math.round(value * 100) / 100).replace('.', ',');

/** Format a multiplier with at most four decimals (NG+ × mutators: up to 4 decimals). */
export const fm = (value: number): string => String(Math.round(value * 10000) / 10000).replace('.', ',');
