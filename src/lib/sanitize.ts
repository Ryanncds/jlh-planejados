export const MAX_CUSTOM_ENV_LENGTH = 120;

export function sanitizeCustomEnvironment(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_CUSTOM_ENV_LENGTH);
}
