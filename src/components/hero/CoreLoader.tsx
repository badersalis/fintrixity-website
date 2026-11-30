"use client";

import dynamic from "next/dynamic";

/** Loads the WebGL Core after first paint; the CSS poster is server-rendered beneath it. */
const CoreCanvas = dynamic(() => import("./CoreCanvas"), { ssr: false });

export function CoreLoader() {
  return <CoreCanvas />;
}
