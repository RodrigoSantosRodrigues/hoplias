export function intlText(
  messages: Record<string, unknown> | undefined,
  id: string,
  fallback: string,
) {
  const value = messages?.[id];
  return typeof value === 'string' && value.length > 0 ? value : fallback;
}
