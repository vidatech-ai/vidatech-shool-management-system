import type { InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  label: string;
  onChange: (v: string) => void;
  hint?: string;
  error?: string;
  optional?: boolean;
};

export default function Field({ label, onChange, hint, error, optional, required = !optional, ...rest }: Props) {
  return (
    <label className="block text-sm font-semibold text-slate-800">
      {label}{" "}
      {optional ? <span className="font-normal text-slate-400">(optional)</span> : <span className="text-red-600">*</span>}
      <input
        {...rest}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1 w-full rounded-lg border px-3 py-2.5 font-normal outline-none focus:ring-2 ${
          error ? "border-red-400 focus:ring-red-200" : "border-slate-300 focus:border-brand-primary focus:ring-brand-primary/20"
        }`}
      />
      {hint && !error ? <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span> : null}
      {error ? <span role="alert" className="mt-1 block text-xs font-normal text-red-600">{error}</span> : null}
    </label>
  );
}
