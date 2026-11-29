const TYPES: [string, string, string][] = [
  ["PUBLIC", "Public school", "Government funded"],
  ["PRIVATE", "Private school", "Privately owned"],
  ["INTERNATIONAL", "International school", "Foreign curriculum"],
  ["SPECIAL_NEEDS", "Special needs school", "Specialised support"],
];

type Props = { value: string; onChange: (v: string) => void; error?: string };

export default function TypePicker({ value, onChange, error }: Props) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-800">
        School type <span className="text-red-600">*</span>
      </legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {TYPES.map(([v, title, sub]) => (
          <label
            key={v}
            className={`cursor-pointer rounded-lg border px-3 py-2.5 transition ${
              value === v ? "border-brand-primary bg-brand-primary/10 ring-2 ring-brand-primary/20" : "border-slate-300 hover:border-slate-400"
            }`}
          >
            <input type="radio" name="type" value={v} checked={value === v} onChange={() => onChange(v)} className="sr-only" />
            <span className="block text-sm font-semibold text-slate-900">{title}</span>
            <span className="block text-xs text-slate-500">{sub}</span>
          </label>
        ))}
      </div>
      {error ? <p role="alert" className="mt-1 text-xs text-red-600">{error}</p> : null}
    </fieldset>
  );
}
