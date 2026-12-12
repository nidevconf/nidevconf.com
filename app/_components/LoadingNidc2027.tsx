"use client";

import { useEffect, useState } from "react";

/* A joke progress bar for next year: a fake build that races to 99% and then
   sticks there, which is how every real build behaves. Purely decorative, so the
   animated part is hidden from screen readers and a plain sentence stands in. */

const TICK_MS = 150;
const RAMP = 60; // ticks to reach 99%
const HOLD = 32; // ticks spent stuck at 99% before the build "restarts"

// [progress at which the line appears, text]
const LOG: [number, string][] = [
  [0, "git checkout -b nidc-2027"],
  [10, "npm install craic speakers villages workshops exhibitions"],
  [26, "added 700 techies, 0 vulnerabilities (allegedly)"],
  [42, "npm run build"],
  [58, "compiling agenda... TODO: more coffee"],
  [80, "warn: deprecated: Wi-Fi password \"password123\""],  
  [87, "1 package is looking for funding"],
  [88, "  email `organisers@nidevconf.com` for details"],
  [99, "stuck at 99%: waiting on a merge conflict in the coffee queue"],
];

const STATIC_TICK = RAMP; // what reduced-motion visitors see: the stuck frame

export default function LoadingNidc2027() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // jump to the stuck frame and stop; set from a callback, not the effect body
      const id = window.setTimeout(() => setTick(STATIC_TICK), 0);
      return () => window.clearTimeout(id);
    }
    const id = window.setInterval(() => setTick((t) => (t + 1) % (RAMP + HOLD)), TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  const pct = Math.min(99, Math.floor((tick / RAMP) * 99));
  const lines = LOG.filter(([at]) => pct >= at).slice(-5);
  const stuck = pct >= 99;

  return (
    <figure className="loading-nidc">
      <p className="sr-only">NIDC 2027 is loading. Details to follow.</p>
      <div className="loading-nidc-term mono" aria-hidden="true">
        <div className="loading-nidc-bar">
          <span>nidc-2027 ~ build</span>
          <span>{stuck ? "still going..." : "working..."}</span>
        </div>
        <ul className="loading-nidc-log">
          {lines.map(([at, text]) => (
            <li key={at}>
              {at === 99 ? (
                <span className="loading-nidc-warn">{text}</span>
              ) : at === 0 || at === 10 || at === 42 ? (
                <>
                  <span className="prompt">$</span> {text}
                </>
              ) : (
                text
              )}
            </li>
          ))}
        </ul>
        <div className="loading-nidc-meter" style={{ "--p": `${pct}%` } as React.CSSProperties}>
          <div className="loading-nidc-track">
            <div className="loading-nidc-fill" />
          </div>
          <span className="loading-nidc-pct">{pct}%</span>
        </div>
        <p className="loading-nidc-title">
          <span className="prompt">&gt;</span> NIDC 2027 loading<span className="cursor" />
        </p>
      </div>
    </figure>
  );
}
