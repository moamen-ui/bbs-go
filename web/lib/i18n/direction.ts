export type Direction = "ltr" | "rtl"

export function isRtlLocale(locale: string) {
  return /^ar(-|$)/i.test(locale)
}

export function localeDirection(locale: string): Direction {
  return isRtlLocale(locale) ? "rtl" : "ltr"
}
