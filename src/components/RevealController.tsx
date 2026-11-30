"use client";

import { useEffect } from "react";
import { kpiValue } from "@/lib/format";

/**
 * Scroll reveals, KPI count-ups, the hero line reveal and the cursor light on bento tiles
 * (motion-spec #4, #5, #6, #8). Content is server-rendered at its final state, so the page reads without JS.
 */
export function RevealController() {
  useEffect(() => {
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CAP = document.documentElement.classList.contains("capture");
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-v]"));
    const final = (el: HTMLElement) => kpiValue(Number(el.dataset.v), el.dataset.f === "months" ? "months" : "usd");

    const countUp = (el: HTMLElement) => {
      const v = Number(el.dataset.v), kind = el.dataset.f === "months" ? "months" : "usd";
      const t0 = performance.now(), dur = 1200;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = kpiValue(v * e, kind);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const targets = Array.from(document.querySelectorAll<HTMLElement>(".rv,.tile,.card,#dmain"));
    requestAnimationFrame(() => document.querySelector(".hero")?.classList.add("ready"));

    let io: IntersectionObserver | null = null;
    if (RM || CAP) {
      targets.forEach((t) => t.classList.add("in", "done"));
      counters.forEach((el) => (el.textContent = final(el)));
    } else {
      counters.forEach((el) => (el.textContent = kpiValue(0, el.dataset.f === "months" ? "months" : "usd")));
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("in");
            io?.unobserve(e.target);
            if (e.target.id === "dmain") e.target.querySelectorAll<HTMLElement>("[data-v]").forEach(countUp);
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      targets.forEach((t) => io!.observe(t));
    }

    const onMove = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest?.<HTMLElement>(".tile");
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`);
      t.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io?.disconnect();
      document.removeEventListener("pointermove", onMove);
    };
  }, []);
  return null;
}
