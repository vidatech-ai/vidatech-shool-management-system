"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import StepIndicator from "./StepIndicator";
import StepSchool from "./StepSchool";
import StepAdmin from "./StepAdmin";
import { validate } from "./validate";
import { EMPTY, type Errors, type RegisterData, type SetField } from "./types";

type Done = { email: string; trialDays: number };

export default function RegisterShell() {
  const [data, setData] = useState<RegisterData>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState("");
  const [done, setDone] = useState<Done | null>(null);

  const set: SetField = (key, value) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBanner("");
    if (step === 1) {
      const errs = validate(data, 1);
      setErrors(errs);
      if (Object.keys(errs).length === 0) setStep(2);
      return;
    }
    const step1 = validate(data, 1);
    if (Object.keys(step1).length > 0) {
      setErrors(step1);
      setStep(1);
      return;
    }
    const errs = validate(data, 2);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setBusy(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { error?: string; trialDays?: number } | null;
      if (!res.ok) {
        setBanner(json?.error ?? "Could not create the school, try again");
        if (res.status === 409) setStep(1);
        return;
      }
      setDone({ email: data.adminEmail.trim().toLowerCase(), trialDays: json?.trialDays ?? 30 });
    } catch {
      setBanner("Network problem, try again");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="py-6 text-center">
        <CheckCircle2 className="mx-auto text-green-600" size={56} aria-hidden />
        <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">Registration received</h2>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          Thank you. We will call your school phone number to verify your school. After that, your {done.trialDays}-day
          free trial starts and you can log in with <strong>{done.email}</strong> and the password you chose.
        </p>
        <Link href="/" className="mt-6 inline-block rounded-xl bg-brand-primary px-6 py-3 font-semibold text-white hover:brightness-110">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <StepIndicator step={step} />
      {step === 1 ? <StepSchool data={data} errors={errors} set={set} /> : <StepAdmin data={data} errors={errors} set={set} />}
      {banner ? <p role="alert" className="mt-5 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{banner}</p> : null}
      <div className="mt-8 flex items-center justify-between gap-3">
        {step === 2 ? (
          <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50">
            <ArrowLeft size={16} aria-hidden /> Back
          </button>
        ) : <span />}
        <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3 font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
          {step === 1 ? "Continue" : busy ? "Creating your school..." : "Complete registration"}
          {step === 1 ? <ArrowRight size={16} aria-hidden /> : null}
        </button>
      </div>
      <p className="mt-6 text-center text-sm text-slate-500">Already registered? Use Login at the top of the home page.</p>
    </form>
  );
}
