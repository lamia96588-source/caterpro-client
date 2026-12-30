export type Query = Record<string, string>;

/** Keeps the listed keys, once each, and drops everything else in the URL. */
export function pickQuery(
  params: Record<string, string | string[] | undefined>,
  keys: readonly string[],
): Query {
  return Object.fromEntries(
    keys.flatMap((key) => {
      const value = params[key];
      return typeof value === "string" && value ? [[key, value]] : [];
    }),
  );
}

export function withQuery(path: string, query: Query) {
  const text = new URLSearchParams(
    Object.entries(query).filter(([, value]) => value),
  ).toString();
  return text ? `${path}?${text}` : path;
}
