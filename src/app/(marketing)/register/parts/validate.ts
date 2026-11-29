import { registerSchema } from "@/modules/onboarding/validation";
import type { Errors, RegisterData } from "./types";

const STEP1: (keyof RegisterData)[] = [
  "schoolName", "code", "slug", "type", "schoolEmail", "phone", "address", "county", "subCounty", "stages",
];

export function validate(data: RegisterData, step: 1 | 2): Errors {
  const r = registerSchema.safeParse(data);
  if (r.success) return {};
  const errors: Errors = {};
  for (const issue of r.error.issues) {
    const key = issue.path[0] as keyof RegisterData;
    if (!key || errors[key]) continue;
    if (step === 1 && !STEP1.includes(key)) continue;
    errors[key] = issue.message;
  }
  return errors;
}
