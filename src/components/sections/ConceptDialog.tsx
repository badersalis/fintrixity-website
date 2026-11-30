"use client";

import { useEffect, useRef } from "react";
import { BEHANCE_URL, CONTACT_EMAIL } from "@/data/fixture";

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
      <span className="badge glass"><i />Concept project</span>
      <h2 id="dh">FINTRIXITY is a design concept.</h2>
      <p>There’s no live product behind this page. It was designed and built by bader.salis to show product design and front-end craft. Want something like it for your company?</p>
      <span className="mail">{CONTACT_EMAIL}</span>
      <div className="ctas">
        <a className="btn btn-p" href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`}>Hire the designer</a>
        <a className="btn btn-g" href={BEHANCE_URL}>Behance</a>
      </div>
    </dialog>
  );
}
