"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function strength(pw: string): number {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

const LABELS = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const COLORS = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-lime-500", "bg-green-600"];

type Props = { label: string; value: string; onChange: (v: string) => void; meter?: boolean; error?: string; autoComplete: string };

export default function PasswordField({ label, value, onChange, meter, error, autoComplete }: Props) {
  const [show, setShow] = useState(false);
  const s = strength(value);
  return (
    <label className="block text-sm font-semibold text-slate-800">
      {label} <span className="text-red-600">*</span>
      <span className="relative mt-1 block">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5 pr-11 font-normal outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </span>
      {meter && value ? (
        <span className="mt-2 block">
          <span className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full ${i < s ? COLORS[s] : "bg-slate-200"}`} />
            ))}
          </span>
          <span className="mt-1 block text-xs font-normal text-slate-500">{LABELS[s]}</span>
        </span>
      ) : null}
      {error ? <span role="alert" className="mt-1 block text-xs font-normal text-red-600">{error}</span> : null}
    </label>
  );
}
