/** Reads a URL value, ignoring anything the API would reject. */
export function oneOf<T extends string>(
  value: string | undefined,
  allowed: readonly T[]
): T | undefined {
  return allowed.find((option) => option === value)
}
