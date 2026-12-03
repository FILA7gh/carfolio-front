/** Номер приводим к виду, в котором его пишут на табличке: заглавные, без пробелов. */
export function normalizePlate(raw: string): string {
  return raw.replace(/\s+/g, '').toUpperCase()
}
