import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap" style={{ minHeight: "100svh", display: "grid", placeContent: "center", textAlign: "center", gap: 16 }}>
      <span className="badge glass" style={{ justifySelf: "center" }}><i />404 · Concept project</span>
      <h1 style={{ margin: 0 }}>Lost in the <span className="acc" style={{ color: "var(--amber)" }}>dark.</span></h1>
      <p className="lede" style={{ margin: "0 auto" }}>This page doesn’t exist. The light is back on the homepage.</p>
      <div className="ctas" style={{ justifyContent: "center" }}><Link className="btn btn-p" href="/">Back to FINTRIXITY</Link></div>
    </main>
  );
}
