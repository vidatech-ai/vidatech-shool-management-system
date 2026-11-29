import { Check } from "lucide-react";

const STEPS = ["School info", "Admin account"];

export default function StepIndicator({ step }: { step: 1 | 2 }) {
  return (
    <ol className="mb-8 flex items-center gap-3" aria-label="Progress">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = step > n;
        const active = step === n;
        return (
          <li key={label} className="flex flex-1 items-center gap-3" aria-current={active ? "step" : undefined}>
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${
                done || active ? "bg-brand-primary text-white" : "bg-slate-200 text-slate-500"
              }`}
            >
              {done ? <Check size={16} aria-hidden /> : n}
            </span>
            <span className={`text-sm font-semibold ${active || done ? "text-slate-900" : "text-slate-400"}`}>{label}</span>
            {n < STEPS.length ? <span className={`h-0.5 flex-1 ${done ? "bg-brand-primary" : "bg-slate-200"}`} /> : null}
          </li>
        );
      })}
    </ol>
  );
}
