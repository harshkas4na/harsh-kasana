import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Github, Lock } from "lucide-react";

// The systems live here rather than in app/data.ts on purpose: data.ts is link-only
// (every entry there renders as a public link), and most of these repos are private.
// They are described, never linked. Every number below is copied from
// job-ops/profile/facts.yaml and is checkable there; do not round or restate.

const C = {
  bg:           "#0f0f0f",
  bgCard:       "#181818",
  bgInset:      "#111111",
  border:       "#303030",
  text:         "#f2eee8",
  textSub:      "#c4c0b8",
  textMuted:    "#888480",
  accent:       "#e8b45e",
  accentBg:     "rgba(232,180,94,0.1)",
  accentBorder: "rgba(232,180,94,0.28)",
  accentText:   "#f5c878",
};

const FONT_DISPLAY = "var(--font-fraunces), Georgia, 'Times New Roman', serif";
const W = "min(760px, 100%)";
const px = "clamp(20px, 5vw, 32px)";

type SystemEntry = {
  name: string;
  tagline: string;
  body: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  github?: string;   // only when the repo is public
  live?: string;
};

const SYSTEMS: SystemEntry[] = [
  {
    name: "screen-tutor (Buddy)",
    tagline: "A voice that watches my screen, explains it, and points at what it is talking about.",
    body:
      "The model never gets a move-the-cursor tool. It appends one text tag to its spoken answer and the host parses it with a single regex; on a structured surface the coordinate becomes an element id, which is what stops a pointer being hallucinated. I measured three architectures before keeping one, and the whole loop now runs locally: a streaming ASR ear, a long-lived headless Claude process, a neural TTS on the Neural Engine. The silence after a question is covered by a resident small model that speaks a six-word acknowledgement and is guarded so it can never state a fact, a promise or a number. An end-of-turn model replaced the fixed silence timeout, so a finished question is answered at once and a sentence that stopped on \"the\" is held. Evaluated without me in the room: a harness drives it with typed turns and a silent fake device, which is what caught every answer starting at exactly 2.2 s. Since November it is Buddy, the voice front door to my other tools: it reads other agents' session logs, switches repo by voice with a tool set the server enforces, and directs product demos end to end (performs the run, records with the mic, derives zooms from the real targets, splices a retake). Every new reach is limited in code, not only in the prompt: its hands cannot press Post on X, client facts are refused before they are queued, and self-repair commits only when its tests pass.",
    metrics: [
      { value: "p50 906 ms", label: "opener, vs 2.7 s fresh process" },
      { value: "1.4-1.6 s", label: "first word after I stop, from 2.4-3.3 s" },
      { value: "0.14-0.3 s", label: "TTS per clause, warm" },
      { value: "1100+", label: "tests" },
    ],
    stack: ["Node", "Swift", "Python", "Parakeet", "Kokoro-82M", "Claude Code headless"],
  },
  {
    name: "meeting-recorder",
    tagline: "On-device call and interview recorder with speaker identification. Nothing leaves the machine.",
    body:
      "Hosted note-takers upload the audio, which is not an option when the calls are under NDA. So it records two tracks, my mic and the call's own audio, through a signed Swift CLI on Core Audio process taps, which means self-attribution is exact by construction and voice ID only has to run on the other side. The virtual-driver route it replaced produced a silent call track whenever a Bluetooth headset shifted the channel map by one; I proved that by playing a 19 kHz tone into each device and measuring per-channel levels. It checks its own audio now (a dropout detector found a 119.9-holes-per-minute recording in about a second, where I had found it days late by hand), live captions are scheduled on audio-seconds rather than requests so neither track starves, and the filed archive is a read-only MCP server scoped to one company at a time.",
    metrics: [
      { value: "48.4 s to 17.5 s", label: "median caption lag on a busy stretch" },
      { value: "52 to 19", label: "repetition markers across 3 code-switched calls" },
      { value: "2-4 s", label: "who-said-what after each utterance, live" },
      { value: "~1 s", label: "to locate a 4-minute capture loss" },
    ],
    stack: ["Node", "Swift", "Python", "whisper.cpp", "sherpa-onnx", "MCP"],
  },
  {
    name: "brain-ops",
    tagline: "Local long-term memory over everything I write and build, served to every agent session over MCP.",
    body:
      "Hybrid retrieval in one SQLite file: FTS5 keyword search, bge-small embeddings and a link graph, ranked with Personalized PageRank. Recall understands time (\"last week\", \"in September\") and intent (\"what did I decide\"), memories carry an FSRS-style strength that fades unless used, and confidence is calibrated so \"low\" means \"I don't remember\" rather than a guess. One shared server on a Unix socket holds the graph and the model for every session instead of ~500 MB each. Privacy is an allowlist in code: the most private repos and secrets are refused at index time. Adding a 535-chapter book library as a source took recall@5 to 1.0, and I damped it to 0.4 because 0.6 pushed my own note out of the top 5 on a question it should have won.",
    metrics: [
      { value: "0.929 to 1.0", label: "recall@5 on my own eval set" },
      { value: "~30 ms", label: "warm retrieval" },
      { value: "127 to 229 ms", label: "warm p95, the cost of the library" },
      { value: "44", label: "tests" },
    ],
    stack: ["Node", "SQLite FTS5", "transformers.js", "MCP", "launchd"],
  },
  {
    name: "agent-memory",
    tagline: "A store for what an agent session finds out while working. Git-shaped, for five specific reasons.",
    body:
      "Four records already existed on this machine and none of them owned experience: git holds what changed, the event log holds what was built, CLAUDE.md holds the contract. I measured the baseline before writing anything, and that number is the argument for the whole repo. Entries are content-addressed, so the same lesson learned in six sessions becomes one entry seen six times, and that count is what the digest ranks on. Merge, three-way diff and packfiles are deliberately absent, and the repo says why. The read path is the half that decides whether any of it is worth it: a 35-line budget enforced in code, open loops first, and three guards between a memory and a session that would believe it. Nothing can be pinned fresh by hand; reconfirmation by use is the only honest signal.",
    metrics: [
      { value: "246 of 246", label: "sessions that left nothing behind, before" },
      { value: "35 lines", label: "read budget, enforced in code" },
      { value: "10 writers", label: "concurrent, one linear chain, no forks" },
      { value: "53", label: "tests" },
    ],
    stack: ["Node", "JSONL", "launchd", "Claude Code skills"],
  },
  {
    name: "JobOps",
    tagline: "A job-application pipeline built as an agent system with a hard human gate.",
    body:
      "It researches, drafts and scores; nothing is sent or submitted automatically, except one deliberately carved-out lane for the lowest grade of lead. The measurement half came out of an audit of where the leads were coming from: five new sources, a shared geo filter backtested against history, and word-boundary keyword matching to kill silent substring hits (defi was matching undefined, rag was matching storage). Then its own record-keeping got the same treatment. Four stores recorded the same company at different moments with nothing reconciling them, so I wrote a join that derives one canonical status per company and surfaces every disagreement as drift instead of resolving it quietly. That join caught two parser bugs that had been dropping real applications from every view.",
    metrics: [
      { value: "138 of 178", label: "leads from a single source, pre-audit" },
      { value: "0 false drops", label: "geo filter, across 20 historical A/B leads" },
      { value: "80 issues", label: "closed by hand before the drift join existed" },
      { value: "1 in 4", label: "low-grade leads that clear all five gates" },
    ],
    stack: ["Node", "Chrome extension", "GitHub Actions", "whisper.cpp", "headless Chrome"],
  },
  {
    name: "ops-center",
    tagline: "One command centre across every repo, with a push-to-talk orb in front of it.",
    body:
      "Built after an audit said a third copy of the per-repo board was the wrong fix, because N copies means N heartbeats to keep alive. It is a window and a launcher, never an owner: every fact on screen is read through its source repo's own parser, so deleting it would lose nothing. The first build put every data source on the page at equal weight; rebuilt around a ranking engine that clusters and picks one hero. The slow poll was not slow git either: each git call ran under 40 ms, the cost was 36 subprocess spawns, so reading .git/HEAD directly fixed it. The voice path keeps no LLM in the loop by design, a fuzzy grammar over 14 repos and roughly 100 skills, with a two-second editable box before anything reaches a session, so a misheard word is corrected first.",
    metrics: [
      { value: "229 to 12", label: "things on the page (153 to 8 clickable)" },
      { value: "1483 ms to 10 ms", label: "status poll across twelve repos" },
      { value: "0.5 s", label: "first word of streamed speech, 82 ms per slice" },
      { value: "2297 to 44", label: "words on the page" },
    ],
    stack: ["Node", "Swift", "Parakeet via FluidAudio", "iTerm2 automation"],
  },
  {
    name: "lifelog",
    tagline: "An append-only event log in Go that keeps every system describing me current from evidence, not memory.",
    body:
      "One ordered JSONL stream and a cursor per consumer, so a consumer added later replays all history into itself and nothing is ever applied twice. Commits log themselves through a single global git-hooks dispatcher covering every repo on the machine, including ones cloned later. Summaries are extracted deterministically (conventional type and scope, file churn, languages, dependency diffs) with no model in the loop. Corrections are appended as events and resolved on read rather than mutating the log, project status decays on its own, and salience ranking means the digest ranks commits instead of dumping them. It ships its own macOS integration: launchd agents, a code-signed app bundle, and a global-hotkey capture panel in Objective-C. It is the source every other system on this page reads from.",
    metrics: [
      { value: "1 cursor", label: "per consumer, replay-safe" },
      { value: "6", label: "manifest formats diffed for dependency changes" },
      { value: "0 models", label: "in the summariser" },
    ],
    stack: ["Go", "Objective-C", "JSONL", "launchd", "git hooks"],
  },
];

export const metadata: Metadata = {
  title: "Systems I run on my own machine | Harsh Kasana",
  description:
    "Local-first tools I built for my own workflow and measure as I go: voice tutor, on-device call recorder, agent memory, a job pipeline, a command centre and the event log under them.",
  alternates: { canonical: "/systems" },
  openGraph: {
    title: "Systems I run on my own machine | Harsh Kasana",
    description:
      "Local-first tools I built for my own workflow and measure as I go, with the numbers.",
    url: "https://harshkasana.dev/systems",
    type: "website",
  },
};

export default function SystemsPage() {
  return (
    <main style={{ background: C.bg, color: C.text, minHeight: "100vh", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <div style={{ maxWidth: W, margin: "0 auto", padding: `28px ${px} 80px` }}>

        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: C.textMuted, textDecoration: "none", marginBottom: 32 }}>
          <ArrowLeft size={14} /> back to portfolio
        </Link>

        {/* hero */}
        <header style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: C.accent, fontFamily: "ui-monospace, monospace", margin: "0 0 10px" }}>
            Systems
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5.5vw, 38px)", fontWeight: 600, margin: 0, lineHeight: 1.12, letterSpacing: "-0.02em", fontFamily: FONT_DISPLAY }}>
            Systems I run on my own machine
          </h1>
          <p style={{ fontSize: 15.5, color: C.textSub, margin: "14px 0 0", lineHeight: 1.65, maxWidth: 620 }}>
            Local-first tools I built for my own workflow, each with a number I can defend.
            Most of these repos are private because they hold my own calls, notes and applications, so they are described here, not linked.
          </p>
        </header>

        {/* list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {SYSTEMS.map((s) => (
            <SystemCard key={s.name} s={s} />
          ))}
        </div>

        {/* footer */}
        <div style={{ marginTop: 44, paddingTop: 28, borderTop: `1px solid ${C.border}` }}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "24px 26px" }}>
            <p style={{ fontSize: 20, fontWeight: 600, color: C.text, margin: "0 0 8px", letterSpacing: "-0.02em", fontFamily: FONT_DISPLAY }}>
              Want this kind of work inside your tools?
            </p>
            <p style={{ fontSize: 14.5, color: C.textSub, lineHeight: 1.65, margin: "0 0 16px", maxWidth: 560 }}>
              I do fractional work: agents and integrations built inside a customer&apos;s own systems, measured before and after.
            </p>
            <Link href="/fractional" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14, fontWeight: 700, color: "#0f0f0f", textDecoration: "none", padding: "10px 18px", borderRadius: 9, background: C.accent }}>
              Fractional work <ArrowRight size={14} />
            </Link>
          </div>
          <p style={{ fontSize: 12.5, color: C.textMuted, margin: "18px 0 0", lineHeight: 1.6 }}>
            Numbers on this page are measured on my own machine and my own data. They are what I got, not a benchmark.
          </p>
        </div>

      </div>
    </main>
  );
}

function SystemCard({ s }: { s: SystemEntry }) {
  return (
    <article style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "22px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
        <h2 style={{ fontSize: 19, fontWeight: 700, margin: 0, letterSpacing: "-0.01em", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
          {s.name}
        </h2>
        {s.github ? (
          <a href={s.github} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: C.textSub, textDecoration: "none", border: `1px solid ${C.border}`, borderRadius: 5, padding: "2px 8px" }}>
            <Github size={11} /> GitHub
          </a>
        ) : (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: C.textMuted, border: `1px solid ${C.border}`, borderRadius: 5, padding: "2px 8px", fontFamily: "ui-monospace, monospace", letterSpacing: "0.04em" }}>
            <Lock size={10} /> private repo
          </span>
        )}
        {s.live && (
          <a href={s.live} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11.5, color: C.textSub, textDecoration: "none", border: `1px solid ${C.border}`, borderRadius: 5, padding: "2px 8px" }}>
            Live
          </a>
        )}
      </div>
      <p style={{ fontSize: 14.5, color: C.text, margin: "0 0 12px", lineHeight: 1.5 }}>{s.tagline}</p>
      <p style={{ fontSize: 14, color: C.textSub, margin: "0 0 16px", lineHeight: 1.7 }}>{s.body}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8, marginBottom: 14 }}>
        {s.metrics.map((m) => (
          <div key={m.label} style={{ padding: "8px 12px", background: C.bgInset, border: `1px solid ${C.border}`, borderRadius: 8, display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: C.accent, letterSpacing: "-0.01em", lineHeight: 1.15 }}>{m.value}</span>
            <span style={{ fontSize: 11, color: C.textMuted, fontFamily: "ui-monospace, monospace", letterSpacing: "0.03em", lineHeight: 1.4 }}>{m.label}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {s.stack.map((t) => (
          <span key={t} style={{ fontSize: 12, padding: "3px 9px", borderRadius: 5, background: "#1e1e1e", color: C.textMuted, border: `1px solid ${C.border}` }}>
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
