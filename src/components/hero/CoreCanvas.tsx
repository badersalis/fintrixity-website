"use client";

import { useEffect, useRef } from "react";
import { CORE_FRAGMENT, CORE_TUNE as TUNE, CORE_VERTEX } from "./core-shader";

/**
 * Renders the Core behind #stage and drives the dashboard tilt.
 * Falls back to the CSS poster (.no-gl) when WebGL is unavailable; renders one still frame
 * under prefers-reduced-motion or capture mode.
 */
export default function CoreCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const stage = document.getElementById("stage");
    const coreEl = document.getElementById("core");
    const frame = document.getElementById("frame");
    if (!cv || !stage || !coreEl || !frame) return;

    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CAP = document.documentElement.classList.contains("capture");
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(t, f, o);
      cleanups.push(() => window.removeEventListener(t, f));
    };

    // Dashboard tilt: 14deg -> 0 as the frame enters (desktop, motion allowed).
    const tilt = () => {
      if (RM || window.innerWidth < 900) return frame.style.setProperty("--tilt", "0deg");
      const r = frame.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.9)));
      frame.style.setProperty("--tilt", `${((1 - p) * 14).toFixed(2)}deg`);
    };
    tilt();
    on("scroll", tilt, { passive: true });
    on("resize", tilt);

    const gl = cv.getContext("webgl", { premultipliedAlpha: false, antialias: false, alpha: false });
    type U = Record<"uRes" | "uS" | "uT" | "uR" | "uE" | "uI" | "uBW" | "uC" | "uM", WebGLUniformLocation | null>;
    let u: U | null = null;
    if (gl) {
      try {
        const sh = (type: number, src: string) => {
          const s = gl.createShader(type)!;
          gl.shaderSource(s, src);
          gl.compileShader(s);
          if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
          return s;
        };
        const pr = gl.createProgram()!;
        gl.attachShader(pr, sh(gl.VERTEX_SHADER, CORE_VERTEX));
        gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, CORE_FRAGMENT));
        gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr) ?? "link");
        gl.useProgram(pr);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const al = gl.getAttribLocation(pr, "a");
        gl.enableVertexAttribArray(al);
        gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
        const names = ["uRes", "uS", "uT", "uR", "uE", "uI", "uBW", "uC", "uM"] as const;
        u = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(pr, n)])) as U;
      } catch (err) {
        console.warn("Core: falling back to CSS poster", err);
        u = null;
      }
    }
    if (!gl || !u) {
      stage.classList.add("no-gl");
      return () => cleanups.forEach((c) => c());
    }
    const uni = u;

    const G = { cx: 0, cy: 0, edge: 0, R: TUNE.ringRadius, scale: 1 };
    const layout = () => {
      const sr = stage.getBoundingClientRect(), cr = coreEl.getBoundingClientRect(), fr = frame.getBoundingClientRect();
      const mobile = window.innerWidth < 900;
      G.cx = cr.left - sr.left + cr.width / 2;
      G.cy = cr.top - sr.top + cr.height * (mobile ? 0.34 : 0.28);
      G.edge = fr.top - sr.top;
      G.R = mobile ? Math.min(64, window.innerWidth * 0.15) : TUNE.ringRadius;
      const h = Math.min(sr.height, G.edge + 320);
      G.scale = Math.min(window.devicePixelRatio || 1, TUNE.maxDpr) * TUNE.res;
      const W = Math.round(sr.width * G.scale), H = Math.round(h * G.scale);
      cv.style.height = `${h}px`;
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      frame.style.setProperty("--bx", `${G.cx - (fr.left - sr.left)}px`);
      stage.style.setProperty("--cx", `${(G.cx / sr.width) * 100}%`);
    };

    const mouse = [0, 0], mt = [0, 0];
    const t0 = performance.now();
    const draw = (now: number) => {
      const t = CAP ? TUNE.captureTime : ((now - t0) / 1000) * TUNE.spin;
      mt[0] += (mouse[0] - mt[0]) * 0.05;
      mt[1] += (mouse[1] - mt[1]) * 0.05;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uni.uRes, cv.width, cv.height);
      gl.uniform1f(uni.uS, G.scale);
      gl.uniform1f(uni.uT, t);
      gl.uniform1f(uni.uR, G.R);
      gl.uniform1f(uni.uE, G.edge);
      gl.uniform1f(uni.uI, TUNE.intensity);
      gl.uniform1f(uni.uBW, TUNE.beamWidth);
      gl.uniform2f(uni.uC, G.cx, G.cy);
      gl.uniform2f(uni.uM, mt[0], mt[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    layout();
    const still = () => { layout(); draw(performance.now()); };

    if (RM || CAP) {
      requestAnimationFrame(still);
      on("resize", still);
      on("load", still);
      document.fonts?.ready.then(still);
      return () => cleanups.forEach((c) => c());
    }

    let raf = 0, vis = true, lastTop: number | null = null;
    const loop = (now: number) => {
      raf = 0;
      const ft = frame.getBoundingClientRect().top - stage.getBoundingClientRect().top;
      if (ft !== lastTop) { lastTop = ft; layout(); }
      draw(now);
      if (vis) raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && vis) raf = requestAnimationFrame(loop); };
    start();
    const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting && !document.hidden; start(); });
    io.observe(cv);
    const onVis = () => { vis = !document.hidden; start(); };
    document.addEventListener("visibilitychange", onVis);
    on("resize", layout);
    on("pointermove", (e) => { mouse[0] = (e.clientX / window.innerWidth - 0.5) * 2; mouse[1] = (e.clientY / window.innerHeight - 0.5) * 2; }, { passive: true });
    document.fonts?.ready.then(layout);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      cleanups.forEach((c) => c());
    };
  }, []);

  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}
