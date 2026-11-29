import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import LoginButton from "@/components/marketing/LoginButton";
import RegisterShell from "./parts/RegisterShell";

export const metadata = { title: "Start your free trial" };

const POINTS = [
  { icon: CheckCircle2, title: "30 days free", text: "Full access, no payment details needed." },
  { icon: PhoneCall, title: "We verify by phone", text: "A short call to your school number first." },
  { icon: ShieldCheck, title: "Your data stays yours", text: "Each school gets its own private space." },
];

export default function Page() {
  return (
    <main className="relative isolate bg-slate-50">
      <Image src="/images/register-bg.png" alt="" fill sizes="100vw" className="-z-10 object-cover" priority />
      <div className="absolute inset-0 -z-10 bg-white/30" aria-hidden />
      <div className="relative mx-auto flex max-w-6xl px-4 pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-white"
        >
          <ArrowLeft size={16} aria-hidden /> Back to home
        </Link>
        <LoginButton className="ml-auto inline-flex items-center rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:brightness-110">
          Log in
        </LoginButton>
        <LoginButton className="ml-auto inline-flex items-center rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:brightness-110">
          Log in
        </LoginButton>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-5 lg:py-16">
        <section
          className="relative self-start overflow-hidden rounded-3xl bg-brand-primary p-8 text-white lg:sticky lg:top-24 lg:col-span-2 lg:p-10"
        >
          <Image
            src="/images/vidatech-students-hero.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover opacity-20"
            priority
          />
          <div className="relative">
            <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              Start your 30-day free trial
            </h1>
            <p className="mt-3 text-white/85">Set up your school in two quick steps.</p>
            <ul className="mt-8 space-y-5">
              {POINTS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <Icon size={22} className="mt-0.5 shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-white/80">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:col-span-3"
        >
          <RegisterShell />
        </section>
      </div>
    </main>
  );
}
