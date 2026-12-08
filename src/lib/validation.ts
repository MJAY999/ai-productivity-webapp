// Input checks shared by every tool: length limits plus a block on text that
// looks like an ID number, a card number or a password.

export type ValidationResult = { ok: true } | { ok: false; message: string };

export type TextLimits = { label: string; min: number; max: number };

const DIGIT_RUN = /\d(?:[ -]?\d){12,18}/g;
const PASSWORD_LABEL = /password\s*:/i;

/** Returns a reason when the text seems to contain sensitive data, otherwise null. */
export function findSensitiveData(text: string): string | null {
  if (PASSWORD_LABEL.test(text)) {
    return 'Your text contains "password:". Please remove any passwords before generating.';
  }
  for (const match of text.matchAll(DIGIT_RUN)) {
    const raw = match[0];
    const digits = raw.replace(/[ -]/g, "");
    if (digits.length === 13 && raw === digits) {
      return "Your text contains what looks like a 13-digit ID number. Please remove it before generating.";
    }
    return "Your text contains what looks like a card number. Please remove it before generating.";
  }
  return null;
}

export function validateText(text: string, limits: TextLimits): ValidationResult {
  const trimmed = text.trim();
  if (trimmed.length < limits.min) {
    return {
      ok: false,
      message: `${limits.label} is too short. Please enter at least ${limits.min} characters.`,
    };
  }
  if (trimmed.length > limits.max) {
    return {
      ok: false,
      message: `${limits.label} is too long. Please keep it under ${limits.max.toLocaleString("en")} characters.`,
    };
  }
  const sensitive = findSensitiveData(trimmed);
  if (sensitive) return { ok: false, message: sensitive };
  return { ok: true };
}
