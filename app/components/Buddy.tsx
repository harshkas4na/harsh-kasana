"use client";

// Buddy, on the page. The body is the same shape the real one has on Harsh's Mac:
// a mesh-gradient squircle with two eyes and a mouth, mood colours from the voice
// loop's phases (green listens, amber thinks, blue speaks). Here it follows the
// pointer and says one line about whatever carries a `data-buddy` attribute.
// Everything moves through refs inside one rAF loop, so it never re-renders the page.

import { useEffect, useRef, useState } from "react";

export type Mood = "listen" | "think" | "speak";

const MOOD: Record<Mood, [string, string, string]> = {
  listen: ["#5fdd96", "#2bb673", "#b7f5d3"],
  think:  ["#f5c878", "#e8a33e", "#ffe3b0"],
  speak:  ["#7ab8fc", "#4a8df0", "#c9e1ff"],
};

// Rounded-superellipse squircle in a 100×100 box.
const SQUIRCLE = "M50 0 C88 0 100 12 100 50 C100 88 88 100 50 100 C12 100 0 88 0 50 C0 12 12 0 50 0 Z";

export function BuddyBody({
  size = 56,
  mood = "listen",
  look = { x: 0, y: 0 },
  talking = false,
  idPrefix = "bb",
  eyesRef,
}: {
  size?: number;
  mood?: Mood;
  look?: { x: number; y: number };
  talking?: boolean;
  idPrefix?: string;
  eyesRef?: React.Ref<SVGGElement>;
}) {
  const [a, b, c] = MOOD[mood];
  const clip = `${idPrefix}-clip`;
  const blur = `${idPrefix}-blur`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="bb-svg">
      <defs>
        <clipPath id={clip}><path d={SQUIRCLE} /></clipPath>
        <filter id={blur} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="100" height="100" fill={b} style={{ transition: "fill .5s" }} />
        <g filter={`url(#${blur})`}>
          <circle className="bb-blob bb-blob-1" cx="28" cy="30" r="34" fill={a} style={{ transition: "fill .5s" }} />
          <circle className="bb-blob bb-blob-2" cx="78" cy="72" r="30" fill={c} style={{ transition: "fill .5s" }} />
          <circle className="bb-blob bb-blob-3" cx="80" cy="22" r="22" fill="#ffffff" opacity="0.35" />
        </g>
        {/* soft top highlight */}
        <ellipse cx="38" cy="16" rx="26" ry="9" fill="#fff" opacity="0.22" />
      </g>
      <path d={SQUIRCLE} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      {/* eyes: the group translates toward what Buddy looks at */}
      <g ref={eyesRef} style={{ transform: `translate(${look.x}px, ${look.y}px)`, transition: eyesRef ? undefined : "transform .35s ease" }}>
        <g className="bb-eye">
          <ellipse cx="35" cy="44" rx="8.5" ry="11" fill="#0f0f10" />
          <circle cx="37.5" cy="40" r="3" fill="#fff" />
        </g>
        <g className="bb-eye">
          <ellipse cx="65" cy="44" rx="8.5" ry="11" fill="#0f0f10" />
          <circle cx="67.5" cy="40" r="3" fill="#fff" />
        </g>
        <ellipse
          className={talking ? "bb-mouth bb-mouth-talk" : "bb-mouth"}
          cx="50" cy="68" rx="7" ry="3"
          fill="#0f0f10"
        />
      </g>
    </svg>
  );
}

// ─── the roaming companion ───────────────────────────────────────────────────

const GREETING = "hi, I'm Buddy. Harsh built me. Hover anything and I'll tell you about it.";

export function BuddyCompanion() {
  const [enabled, setEnabled] = useState(false);   // decided on mount (touch / reduced motion)
  const [hidden, setHidden] = useState(false);
  const [mood, setMood] = useState<Mood>("listen");
  const [line, setLine] = useState<string>("");
  const [typed, setTyped] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const eyesRef = useRef<SVGGElement>(null);

  // decide whether Buddy can live on this device at all
  useEffect(() => {
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let off = false;
    try { off = localStorage.getItem("buddy-hidden") === "1"; } catch {}
    setEnabled(Boolean(fine) && !calm);
    setHidden(off);
  }, []);

  // greeting once, after the hero has landed
  useEffect(() => {
    if (!enabled || hidden) return;
    const t = setTimeout(() => setLine((l) => l || GREETING), 1400);
    const t2 = setTimeout(() => setLine((l) => (l === GREETING ? "" : l)), 7500);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [enabled, hidden]);

  // typewriter
  useEffect(() => {
    if (!line) { setTyped(""); return; }
    let i = 0;
    setTyped("");
    const id = setInterval(() => {
      i += 2;
      setTyped(line.slice(0, i));
      if (i >= line.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [line]);

  // the motion loop
  useEffect(() => {
    if (!enabled || hidden) return;
    const el = wrapRef.current;
    if (!el) return;

    let mx = window.innerWidth * 0.82, my = window.innerHeight * 0.75;
    let x = mx, y = my, vx = 0, vy = 0;
    let anchor: { x: number; y: number } | null = null;
    let current: Element | null = null;
    let raf = 0;
    let last = performance.now();

    const pick = (t: Element | null) => {
      if (t !== current) {
        current = t;
        if (t) {
          setLine(t.getAttribute("data-buddy") || "");
          setMood("speak");
        } else {
          anchor = null;
          setMood("listen");
          setLine("");
        }
      }
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      pick((e.target as Element | null)?.closest?.("[data-buddy]") ?? null);
    };
    // scrolling moves the page under a still pointer: ask what is under it now
    const onScroll = () => {
      pick(document.elementFromPoint(mx, my)?.closest?.("[data-buddy]") ?? null);
    };
    const onLeave = () => { current = null; anchor = null; setLine(""); setMood("listen"); };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (current && current.isConnected) {
        const r = current.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) { pick(null); }
      }
      if (current && current.isConnected) {
        const r = current.getBoundingClientRect();
        // sit on the element's top-right edge, clamped to the viewport
        anchor = {
          x: Math.min(window.innerWidth - 40, Math.max(40, r.right - 6)),
          y: Math.min(window.innerHeight - 40, Math.max(70, r.top - 6)),
        };
      }
      const tx = anchor ? anchor.x : mx + 34;
      const ty = anchor ? anchor.y : my + 34;

      // critically-damped-ish spring
      const k = 90, d = 16;
      vx += ((tx - x) * k - vx * d) * dt;
      vy += ((ty - y) * k - vy * d) * dt;
      x += vx * dt; y += vy * dt;

      const speed = Math.hypot(vx, vy);
      const tilt = Math.max(-14, Math.min(14, vx * 0.02));
      const stretch = 1 + Math.min(0.12, speed / 9000);
      el.style.transform = `translate3d(${x - 28}px, ${y - 28}px, 0) rotate(${tilt}deg) scale(${stretch}, ${2 - stretch})`;

      // eyes look at the pointer (or the target)
      if (eyesRef.current) {
        const lx = (anchor ? anchor.x - 40 : mx) - x;
        const ly = (anchor ? anchor.y + 30 : my) - y;
        const m = Math.hypot(lx, ly) || 1;
        const s = Math.min(4, m / 40);
        eyesRef.current.style.transform = `translate(${(lx / m) * s}px, ${(ly / m) * s}px)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, hidden]);

  const toggle = () => {
    const next = !hidden;
    setHidden(next);
    try { localStorage.setItem("buddy-hidden", next ? "1" : "0"); } catch {}
  };

  if (!enabled) return null;

  return (
    <>
      {!hidden && (
        <div ref={wrapRef} className="buddy-companion" aria-hidden="true">
          <div className="buddy-float">
            <BuddyBody size={56} mood={mood} talking={Boolean(line) && typed.length < line.length} idPrefix="bbc" eyesRef={eyesRef} />
          </div>
          {typed && (
            <div className="buddy-bubble">
              {typed}
              <span className="buddy-caret" />
            </div>
          )}
        </div>
      )}
      <button className="buddy-toggle" onClick={toggle} aria-pressed={!hidden}
        title={hidden ? "Bring Buddy back" : "Send Buddy away"}>
        <span className={`buddy-toggle-dot ${hidden ? "" : "on"}`} />
        {hidden ? "summon Buddy" : "Buddy is here"}
      </button>
    </>
  );
}
