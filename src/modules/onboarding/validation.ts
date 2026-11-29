import { z } from "zod";
import { SLUG, RESERVED } from "@/core/tenancy/host-parser";
import { CODE } from "@/modules/school-lookup/validation";

export const STAGES = [
  "ECDE",
  "LOWER_PRIMARY",
  "UPPER_PRIMARY",
  "JUNIOR_SCHOOL",
  "SENIOR_SCHOOL",
  "SECONDARY_844",
] as const;

export const SCHOOL_TYPES = ["PUBLIC", "PRIVATE", "INTERNATIONAL", "SPECIAL_NEEDS"] as const;

const PHONE = /^[+0-9 ()-]{9,20}$/;

export const registerSchema = z
  .object({
    schoolName: z.string().trim().min(3, "School name is too short").max(120),
    code: z
      .string()
      .trim()
      .toUpperCase()
      .refine((v) => CODE.test(v), "School code must be 3-20 characters: letters, digits and hyphens"),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .refine((v) => SLUG.test(v), "Web address must be 3-63 characters: letters, digits and hyphens, not starting or ending with a hyphen")
      .refine((v) => !RESERVED.has(v), "That web address is reserved, choose another"),
    type: z.enum(SCHOOL_TYPES, { message: "Select a school type" }),
    schoolEmail: z.string().trim().toLowerCase().email("Enter a valid school email").max(120),
    phone: z.string().trim().regex(PHONE, "Enter a valid phone number we can call"),
    address: z.string().trim().min(3, "School address is required").max(200),
    county: z.string().trim().min(2, "County is required").max(60),
    subCounty: z.string().trim().max(60).optional().transform((v) => v || undefined),
    stages: z.array(z.enum(STAGES)).min(1, "Select at least one school level"),
    firstName: z.string().trim().min(1, "First name is required").max(60),
    lastName: z.string().trim().min(1, "Last name is required").max(60),
    adminEmail: z.string().trim().toLowerCase().email("Enter a valid email address").max(120),
    adminPhone: z.string().trim().regex(PHONE, "Enter a valid phone number"),
    password: z.string().min(8, "Password must be at least 8 characters").max(100),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((v) => v === true, "You must accept the terms to continue"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;
