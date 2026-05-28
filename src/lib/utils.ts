export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}

export function formatList(items: string[]) {
  return items.filter(Boolean).join(", ");
}
