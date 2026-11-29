"use client";
import { useState, type ReactNode } from "react";
import LoginModal from "./LoginModal";

export default function LoginButton({ className, children }: { className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open ? <LoginModal onClose={() => setOpen(false)} /> : null}
    </>
  );
}
