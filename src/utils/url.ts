/** Prefix a root-relative path with the site's base (e.g. "/semestr-ln--projekt/"). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:)?\/\//.test(path)) return path;
  return `${base}/${path.replace(/^\//, "")}`;
}
