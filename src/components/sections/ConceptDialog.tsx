"use client";

import { useEffect, useRef } from "react";
import { CONTACT_EMAIL } from "@/data/fixture";

/** Opened by any element with [data-open]. Native <dialog>: focus trap, Esc to close, focus returns to the opener. */
export function ConceptDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest?.("[data-open]")) { e.preventDefault(); if (!dlg.open) dlg.showModal(); return; }
      if (t.closest?.("[data-close]") || t === dlg) dlg.close();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return (
    <dialog id="dlg" ref={ref} aria-labelledby="dh">
      <button className="x" type="button" aria-label="Close" data-close>×</button>
      <span className="badge glass"><i />Early access</span>
      <h2 id="dh">Let’s set up your workspace.</h2>
      <p>FINTRIXITY is onboarding teams one at a time. Tell us about your company, the accounts you run and how you track cash today, and we’ll take it from there.</p>
      <div className="ctas">
        <a className="btn btn-p" href={`mailto:${CONTACT_EMAIL}?subject=FINTRIXITY%20early%20access`}>Request access</a>
        <button className="btn btn-g" type="button" data-close>Not now</button>
      </div>
    </dialog>
  );
}
