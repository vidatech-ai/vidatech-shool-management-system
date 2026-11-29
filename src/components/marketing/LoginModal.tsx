"use client";
import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const tab = window.open("about:blank", "_blank");
    try {
      const res = await fetch("/api/schools/lookup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error ?? "Something went wrong, try again");
      if (!tab) throw new Error("Your browser blocked the new tab. Allow pop-ups for this site and try again.");
      tab.opener = null;
      tab.location.href = new URL(data.url, window.location.origin).href;
      onClose();
    } catch (err) {
      tab?.close();
      setError(err instanceof Error ? err.message : "Something went wrong, try again");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-white/10 border-t-4 border-t-brand-secondary bg-navy p-6 text-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-white/70 hover:bg-white/10"
        >
          <X size={18} />
        </button>
        <h2 id="login-title" className="font-display text-2xl font-bold">Enter your school code</h2>
        <p className="mt-1 text-sm text-white/70">Your school’s portal opens in a new tab.</p>
        <form onSubmit={submit} className="mt-5 space-y-3">
          <input
            autoFocus
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. 37631213"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            aria-label="School code"
            className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-brand-secondary"
          />
          {error ? <p role="alert" className="text-sm text-red-300">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-brand-primary px-5 py-3 font-semibold transition hover:brightness-110 disabled:opacity-60"
          >
            {busy ? "Checking..." : "Continue"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-white/60">
          Don’t know your code? Ask your school administrator.
        </p>
      </div>
    </div>
  );
}
