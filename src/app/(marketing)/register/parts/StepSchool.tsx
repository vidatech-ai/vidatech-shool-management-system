"use client";
import Field from "./Field";
import TypePicker from "./TypePicker";
import LevelPicker from "./LevelPicker";
import type { Errors, RegisterData, SetField } from "./types";

type Props = { data: RegisterData; errors: Errors; set: SetField };

function preview(slug: string): string {
  const s = slug.trim().toLowerCase() || "your-school";
  if (process.env.NEXT_PUBLIC_ROUTING_MODE === "SUBDOMAIN") return `${s}.${process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? ""}`;
  return `/s/${s}`;
}

export default function StepSchool({ data, errors, set }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">School details</h2>
        <p className="text-sm text-slate-500">Let’s set up your school profile.</p>
      </div>
      <Field label="School name" value={data.schoolName} onChange={(v) => set("schoolName", v)} error={errors.schoolName} autoComplete="organization" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="School code" value={data.code} onChange={(v) => set("code", v)} error={errors.code} placeholder="e.g. 37631213" hint="The official code that identifies your school." autoCapitalize="characters" />
        <Field label="Web address" value={data.slug} onChange={(v) => set("slug", v)} error={errors.slug} placeholder="e.g. alliancehigh" hint={`Your portal: ${preview(data.slug)}`} autoCapitalize="none" spellCheck={false} />
      </div>
      <TypePicker value={data.type} onChange={(v) => set("type", v)} error={errors.type} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="School email" type="email" value={data.schoolEmail} onChange={(v) => set("schoolEmail", v)} error={errors.schoolEmail} autoComplete="email" />
        <Field label="School phone" type="tel" value={data.phone} onChange={(v) => set("phone", v)} error={errors.phone} hint="We will call this number to verify your school." />
      </div>
      <Field label="School address" value={data.address} onChange={(v) => set("address", v)} error={errors.address} autoComplete="street-address" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="County" value={data.county} onChange={(v) => set("county", v)} error={errors.county} />
        <Field label="Sub-county" optional value={data.subCounty} onChange={(v) => set("subCounty", v)} error={errors.subCounty} />
      </div>
      <LevelPicker value={data.stages} onChange={(v) => set("stages", v)} error={errors.stages} />
    </div>
  );
}
