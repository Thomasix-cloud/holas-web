let counter = 0;

/** Jednoznačné id pro prvky SVG v rámci jednoho sestavení. */
export const uid = (prefix: string) => `${prefix}-${++counter}`;
