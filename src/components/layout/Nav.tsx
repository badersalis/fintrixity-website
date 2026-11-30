"use client";

import { useEffect, useState } from "react";
import { Brand } from "@/components/ui/Logo";

const links = [
  ["#dashboard", "Product"],
  ["#features", "Features"],
  ["#pricing", "Pricing"],
  ["#faq", "FAQ"],
] as const;

export function Nav() {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav${small ? " small" : ""}`}>
      <div className="bar glass">
        <Brand />
        <nav aria-label="Primary">
          <ul className="links">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="tag">Concept</span>
        <a className="btn btn-p" href="#get-started">Get started</a>
      </div>
    </header>
  );
}
