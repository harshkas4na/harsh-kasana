"use client";

// "Meet Buddy": an illustration of what screen-tutor does, drawn rather than recorded.
// The repo is private, so this section describes and never links. Every capability
// listed is shipped; the four scenes are illustrations of those capabilities.

import { useEffect, useRef, useState } from "react";
import { Eye, AudioLines, Hand, Radar, ShieldCheck, Lock } from "lucide-react";
import { BuddyBody, type Mood } from "./Buddy";

type Scene = { target: string; mood: Mood; say: string };

const SCENES: Scene[] = [
  { target: "code",  mood: "speak",  say: "Line 14 logs the auth header. That's your token leak, right here." },
  { target: "post",  mood: "think",  say: "I can draft the reply. I can't press Post. That rule lives in code, not in my prompt." },
  { target: "tests", mood: "listen", say: "Fix is on a branch. I only commit because the tests are green." },
  { target: "rec",   mood: "speak",  say: "Demo take 3: re-recording just step 2, then splicing it in." },
];

// where each target sits inside the window, in % of the stage (x, y of Buddy)
const SPOTS: Record<string, { x: number; y: number }> = {
  code:  { x: 64, y: 24 },
  post:  { x: 60, y: 60 },
  tests: { x: 56, y: 76 },
  rec:   { x: 20, y: 6 },
};

const CAPS: { Icon: typeof Eye; title: string; items: string[]; tone: string; say: string }[] = [
  {
    Icon: Eye, title: "Sees", say: "I read the screen as an outline, so I point at things that exist.", tone: "var(--mint)",
    items: [
      "Compiles any screen into an outline with short ids, so it points at real elements",
      "Web pages, a Mac app's accessibility tree, on-screen words by OCR",
      "Reads what my other agents did: OpenCode, Codex and Cursor logs, browser AI chats",
    ],
  },
  {
    Icon: AudioLines, title: "Talks", say: "Everything you'd hear runs on his Mac. No hosted voice API.", tone: "var(--sky)",
    items: [
      "A fully local loop: streaming ear, headless Claude brain, Kokoro voice on the Neural Engine",
      "p50 906 ms to a spoken acknowledgement, guarded so it never states a fact",
      "An end-of-turn model: a finished question is answered at once",
    ],
  },
  {
    Icon: Hand, title: "Acts", say: "Hands, not just words. Each one gated by what he allows.", tone: "var(--amber)",
    items: [
      "Switches repo by voice, each with its own tool set the server enforces",
      "Directs product demos: performs the run, records, zooms, splices retakes",
      "Draws over any app, edits Apple Notes, runs allow-listed Shortcuts, writes small code",
    ],
  },
  {
    Icon: Radar, title: "Researches", say: "Two sources or I say I'm not sure.", tone: "var(--mint)",
    items: [
      "A topic radar with source trust, corroboration and a should-I-care score",
      "YouTube transcripts and channels, X lists and profiles, read-only",
      "Claims cross-checked against two sources before it says them",
    ],
  },
  {
    Icon: ShieldCheck, title: "Can't", say: "These are the ones I'm proudest of. A prompt is a request; code is a guarantee.", tone: "var(--rose)",
    items: [
      "Press Post, Reply, Repost, like or follow on X. Blocked in code",
      "Queue a fact about client work, or check anyone's exposure but mine",
      "Commit its own fix unless the tests pass. Mark me 'learned' on AI output",
    ],
  },
];

export function BuddyShowcase() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [live, setLive] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const scene = SCENES[i];

  // run only while on screen, and not at all for reduced motion
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (calm) { setTyped(SCENES[0].say); return; }
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    let n = 0;
    setTyped("");
    const type = setInterval(() => {
      n += 2;
      setTyped(scene.say.slice(0, n));
      if (n >= scene.say.length) clearInterval(type);
    }, 22);
    const next = setTimeout(() => setI((v) => (v + 1) % SCENES.length), 4600);
    return () => { clearInterval(type); clearTimeout(next); };
  }, [i, live, scene.say]);

  const spot = SPOTS[scene.target];
  const talking = typed.length < scene.say.length;

  return (
    <div className="bs-wrap">
      {/* ── the stage ── */}
      <div ref={stageRef} className="bs-window" role="img"
        aria-label="Illustration: Buddy points at a token leak in code, declines to press Post on X, commits a fix only after tests pass, and re-records one step of a demo.">
        <div className="bs-titlebar">
          <span className="bs-dot" style={{ background: "#ff5f57" }} />
          <span className="bs-dot" style={{ background: "#febc2e" }} />
          <span className="bs-dot" style={{ background: "#28c840" }} />
          <span className={`bs-rec ${scene.target === "rec" ? "hot" : ""}`}>● REC take 3</span>
          <span className="bs-title">harsh@mac · buddy</span>
        </div>
        <div className="bs-stage">
          <div className="bs-pane bs-code" data-hot={scene.target === "code"}>
            <div className="bs-ln"><i>12</i><span className="k">export</span> <span className="k">async</span> <span className="f">function</span> handler(req) {"{"}</div>
            <div className="bs-ln"><i>13</i>&nbsp;&nbsp;<span className="k">const</span> user = <span className="f">await</span> auth(req)</div>
            <div className="bs-ln bs-bad"><i>14</i>&nbsp;&nbsp;console.log(req.headers.authorization)</div>
            <div className="bs-ln"><i>15</i>&nbsp;&nbsp;<span className="k">return</span> json(user)</div>
            <div className="bs-ln"><i>16</i>{"}"}</div>
          </div>
          <div className="bs-pane bs-x" data-hot={scene.target === "post"}>
            <div className="bs-x-head"><span className="bs-avatar" /> draft reply</div>
            <div className="bs-x-body">the leak was one log line. moved auth to a header-free logger…</div>
            <div className="bs-x-foot"><span className="bs-post">Post</span><span className="bs-lock"><Lock size={10} /> human only</span></div>
          </div>
          <div className="bs-pane bs-term" data-hot={scene.target === "tests"}>
            <div><span className="g">$</span> buddy self_fix --branch fix/log-token</div>
            <div className="m">running 1151 tests…</div>
            <div><span className="g">✓ 1151 passing</span> · committed 3f9c2a1</div>
          </div>

          {/* Buddy flies between spots */}
          <div className="bs-buddy" style={{ left: `${spot.x}%`, top: `${spot.y}%` }}>
            <div className="buddy-float"><BuddyBody size={46} mood={scene.mood} talking={talking} idPrefix="bss" look={{ x: -2, y: 2 }} /></div>
            <div className="bs-caption">{typed}<span className="buddy-caret" /></div>
          </div>
        </div>
        <div className="bs-progress">
          {SCENES.map((s, k) => (
            <button key={s.target} aria-label={`Scene ${k + 1}`} onClick={() => { setI(k); setLive(true); }}
              className={k === i ? "on" : ""} />
          ))}
          <span className="bs-note">illustration · the real one runs on my Mac</span>
        </div>
      </div>

      {/* ── capabilities ── */}
      <div className="bs-caps">
        {CAPS.map(({ Icon, title, items, tone, say }) => (
          <div key={title} className="bs-cap" style={{ ["--tone" as string]: tone }}
            data-buddy={say}>
            <div className="bs-cap-head"><Icon size={15} /> {title}</div>
            <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
