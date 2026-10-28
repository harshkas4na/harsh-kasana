import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Mail, Twitter } from "lucide-react";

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
const W = "min(680px, 100%)";
const px = "clamp(20px, 5vw, 32px)";

// TODO(Harsh): replace with your booking link (cal.com / Calendly). The button is hidden
// until this stops being the placeholder, so the page ships without a dead link.
const CAL_LINK: string = "CAL_LINK_TODO";
const EMAIL = "harshkasana05@gmail.com";
const X_HANDLE = "0xkasana";

export const metadata: Metadata = {
  title: "Fractional forward deployed engineer | Harsh Kasana",
  description:
    "15-20 hours a week building agents and integrations inside your own tools. Go, TypeScript, Python. Measured before and after.",
  alternates: { canonical: "/fractional" },
  openGraph: {
    title: "Fractional forward deployed engineer | Harsh Kasana",
    description:
      "15-20 hours a week building agents and integrations inside your own tools. Measured before and after.",
    url: "https://harshkasana.dev/fractional",
    type: "website",
  },
};

const WHAT = [
  {
    head: "Agents inside your own tools",
    body: "Scheduled and event-driven agents that live where your team already works: ClickUp, Slack, your CRM, your data warehouse. Not a new dashboard to check.",
  },
  {
    head: "Backend code you keep",
    body: "Go, TypeScript or Python, in your repo, under your review. Integrations, pipelines, the glue between an LLM and a system of record.",
  },
  {
    head: "Measurement first",
    body: "Before I change anything I measure the current number. After, I measure again. You get both, and the thing stays or goes on that.",
  },
];

const PROOF = [
  "Scheduled agents running weekly inside enterprise customers' own tools, at a US SaaS company.",
  "Code merged into a 500k-line Go product, under review.",
];

export default function FractionalPage() {
  const hasCal = CAL_LINK !== "CAL_LINK_TODO" && CAL_LINK.startsWith("http");

  return (
    <main style={{ background: C.bg, color: C.text, minHeight: "100vh", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <div style={{ maxWidth: W, margin: "0 auto", padding: `28px ${px} 80px` }}>

        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: C.textMuted, textDecoration: "none", marginBottom: 32 }}>
          <ArrowLeft size={14} /> back to portfolio
        </Link>

        {/* hero */}
        <header style={{ marginBottom: 36 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: C.accent, fontFamily: "ui-monospace, monospace", margin: "0 0 10px" }}>
            Fractional
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5.5vw, 38px)", fontWeight: 600, margin: 0, lineHeight: 1.12, letterSpacing: "-0.02em", fontFamily: FONT_DISPLAY }}>
            A forward deployed engineer, 15-20 hours a week
          </h1>
          <p style={{ fontSize: 15.5, color: C.textSub, margin: "14px 0 0", lineHeight: 1.65 }}>
            I am a forward deployed engineer at a US B2B SaaS startup. On the side I take one more engagement:
            agents and integrations built inside a customer&apos;s own tools, with a number before and a number after.
          </p>
        </header>

        {/* what */}
        <section style={{ marginBottom: 32 }}>
          <SectionLabel>What I do</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {WHAT.map((w) => (
              <div key={w.head} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 16px" }}>
                <p style={{ fontSize: 14.5, fontWeight: 600, color: C.text, margin: "0 0 4px" }}>{w.head}</p>
                <p style={{ fontSize: 13.5, color: C.textSub, margin: 0, lineHeight: 1.6 }}>{w.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* proof */}
        <section style={{ marginBottom: 32 }}>
          <SectionLabel>Proof</SectionLabel>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
            {PROOF.map((p) => (
              <li key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, color: C.textSub, lineHeight: 1.6 }}>
                <span aria-hidden style={{ color: C.accent, flexShrink: 0, marginTop: 1 }}>&#8226;</span>
                <span>{p}</span>
              </li>
            ))}
            <li style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, color: C.textSub, lineHeight: 1.6 }}>
              <span aria-hidden style={{ color: C.accent, flexShrink: 0, marginTop: 1 }}>&#8226;</span>
              <span>
                The tools I built and measure for myself are on the{" "}
                <Link href="/systems" style={{ color: C.accentText, textDecoration: "none", borderBottom: `1px solid ${C.accentBorder}` }}>Systems page</Link>.
              </span>
            </li>
          </ul>
        </section>

        {/* terms */}
        <section style={{ marginBottom: 32 }}>
          <SectionLabel>Terms</SectionLabel>
          <div style={{ background: C.bgInset, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
            <Row k="Time">15-20 hours a week, remote, from India, with overlap into US mornings.</Row>
            <Row k="Rate">From USD 2,500 a month for a half-time engagement. Hourly on request.</Row>
            <Row k="Disclosure">I hold one other engagement and tell every client about it. Non-exclusive, written down, no surprises.</Row>
            <Row k="Stack">Go, TypeScript, Python. LLM APIs and MCP on one side, whatever your warehouse and CRM expose on the other.</Row>
          </div>
        </section>

        {/* contact */}
        <section>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "24px 26px" }}>
            <p style={{ fontSize: 20, fontWeight: 600, color: C.text, margin: "0 0 8px", letterSpacing: "-0.02em", fontFamily: FONT_DISPLAY }}>
              Start with the problem
            </p>
            <p style={{ fontSize: 14, color: C.textSub, lineHeight: 1.65, margin: "0 0 16px" }}>
              Send me the workflow that is slow or manual today and which tool it lives in. I reply with what I would measure first.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a href={`mailto:${EMAIL}`}
                style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14, fontWeight: 700, color: "#0f0f0f", textDecoration: "none", padding: "10px 18px", borderRadius: 9, background: C.accent }}>
                <Mail size={14} /> {EMAIL}
              </a>
              <a href={`https://x.com/${X_HANDLE}`} target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14, fontWeight: 600, color: C.text, textDecoration: "none", padding: "10px 16px", borderRadius: 9, background: C.bgInset, border: `1px solid ${C.border}` }}>
                <Twitter size={14} /> @{X_HANDLE}
              </a>
              {hasCal && (
                <a href={CAL_LINK} target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14, fontWeight: 600, color: C.text, textDecoration: "none", padding: "10px 16px", borderRadius: 9, background: C.bgInset, border: `1px solid ${C.border}` }}>
                  <Calendar size={14} /> Book 20 minutes
                </a>
              )}
            </div>
          </div>
          <p style={{ fontSize: 12.5, color: C.textMuted, margin: "18px 0 0", lineHeight: 1.6 }}>
            Looking for the full-time side instead? The <Link href="/" style={{ color: C.textSub }}>portfolio</Link> has the projects and the resume.
            <Link href="/systems" style={{ display: "inline-flex", alignItems: "center", gap: 4, color: C.textSub, marginLeft: 10 }}>Systems <ArrowRight size={11} /></Link>
          </p>
        </section>

      </div>
    </main>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: C.textMuted, fontFamily: "ui-monospace, monospace", margin: "0 0 12px" }}>
      {children}
    </p>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "92px 1fr", gap: 12, alignItems: "baseline" }}>
      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: C.accent, fontFamily: "ui-monospace, monospace" }}>{k}</span>
      <span style={{ fontSize: 14, color: C.textSub, lineHeight: 1.6 }}>{children}</span>
    </div>
  );
}
