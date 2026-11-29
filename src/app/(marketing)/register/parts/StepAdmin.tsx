"use client";
import Field from "./Field";
import PasswordField from "./PasswordField";
import type { Errors, RegisterData, SetField } from "./types";

type Props = { data: RegisterData; errors: Errors; set: SetField };

export default function StepAdmin({ data, errors, set }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Super admin account</h2>
        <p className="text-sm text-slate-500">Create your administrator credentials.</p>
      </div>
      <p className="rounded-lg border border-brand-primary/30 bg-brand-primary/10 px-3 py-2 text-sm text-slate-700">
        This account has full access to manage your school, users and system settings.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" value={data.firstName} onChange={(v) => set("firstName", v)} error={errors.firstName} autoComplete="given-name" />
        <Field label="Last name" value={data.lastName} onChange={(v) => set("lastName", v)} error={errors.lastName} autoComplete="family-name" />
      </div>
      <Field label="Email address" type="email" value={data.adminEmail} onChange={(v) => set("adminEmail", v)} error={errors.adminEmail} hint="You will log in with this email." autoComplete="email" />
      <Field label="Phone number" type="tel" value={data.adminPhone} onChange={(v) => set("adminPhone", v)} error={errors.adminPhone} autoComplete="tel" />
      <PasswordField label="Password" value={data.password} onChange={(v) => set("password", v)} error={errors.password} meter autoComplete="new-password" />
      <PasswordField label="Confirm password" value={data.confirmPassword} onChange={(v) => set("confirmPassword", v)} error={errors.confirmPassword} autoComplete="new-password" />
      <div>
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={data.acceptTerms} onChange={(e) => set("acceptTerms", e.target.checked)} className="mt-1 h-4 w-4" />
          <span>I agree to the Terms of Service, Privacy Policy and Cookie Policy.</span>
        </label>
        {errors.acceptTerms ? <p role="alert" className="mt-1 text-xs text-red-600">{errors.acceptTerms}</p> : null}
      </div>
    </div>
  );
}
