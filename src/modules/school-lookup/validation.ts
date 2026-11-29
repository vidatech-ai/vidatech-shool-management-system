import { z } from "zod";

export const CODE = /^[A-Z0-9-]{3,20}$/;

export const lookupSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .refine((v) => CODE.test(v), "Enter a valid school code"),
});
