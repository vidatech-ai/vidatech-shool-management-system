const LEVELS: [string, string][] = [
  ["ECDE", "ECDE (PP1-PP2)"],
  ["LOWER_PRIMARY", "Lower Primary"],
  ["UPPER_PRIMARY", "Upper Primary"],
  ["JUNIOR_SCHOOL", "Junior School"],
  ["SENIOR_SCHOOL", "Senior School"],
  ["SECONDARY_844", "Secondary (8-4-4)"],
];

type Props = { value: string[]; onChange: (v: string[]) => void; error?: string };

export default function LevelPicker({ value, onChange, error }: Props) {
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-800">
        Education levels offered <span className="text-red-600">*</span>
      </legend>
      <p className="text-xs text-slate-500">Select every level your school offers.</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {LEVELS.map(([v, title]) => (
          <label
            key={v}
            className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
              value.includes(v) ? "border-brand-primary bg-brand-primary/10 text-slate-900" : "border-slate-300 text-slate-700 hover:border-slate-400"
            }`}
          >
            <input type="checkbox" checked={value.includes(v)} onChange={() => toggle(v)} className="h-4 w-4 accent-[rgb(var(--brand-primary))]" />
            {title}
          </label>
        ))}
      </div>
      {error ? <p role="alert" className="mt-1 text-xs text-red-600">{error}</p> : null}
    </fieldset>
  );
}
