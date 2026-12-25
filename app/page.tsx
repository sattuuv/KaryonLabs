"use client";

import { useState } from "react";

const ventures = [
  {
    name: "ClipVault",
    tag: "CLIPPING PLATFORM",
    status: "LIVE",
    desc: "Clipping platform for creators and clippers — campaigns, view tracking and payouts in one place.",
    url: "https://clipvaultclippings.com",
    cta: "Visit ClipVault",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Newgen Esports",
    tag: "ESPORTS",
    status: "LIVE",
    desc: "Free Fire esports — custom matches, streams and community play under the Newgen banner.",
    url: "https://newgen.page",
    cta: "Visit Newgen",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon AI Labs Reviews",
    tag: "INSTAGRAM REVIEWS",
    status: "LIVE",
    desc: "Our Instagram review venture — honest reviews of free AI & dev tools that replace paid bills, with step-by-step guides under Reviews.",
    url: "https://www.instagram.com/karyonailabs/",
    cta: "Watch the reviews",
    secondaryUrl: "https://guides.karyonailabs.org",
    secondaryCta: "Read the guides",
  },
  {
    name: "Karyon Forge",
    tag: "APPS & BOTS",
    status: "LIVE",
    desc: "Our apps & bots showcase — Discord bots, counters, moderation tools and web apps built under Karyon AI Labs, all in one forge.",
    url: "https://forge.karyonailabs.org",
    cta: "Explore the Forge",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "MLBB Counter",
    tag: "GAMING TOOL",
    status: "LIVE",
    desc: "Mobile Legends counter-pick and draft simulator with a daily-updated hero database, hero photos and AI-assisted recommendations.",
    url: "https://mlbb.karyonailabs.org",
    cta: "Open MLBB Counter",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Canvas",
    tag: "DESIGN TOOL",
    status: "LIVE",
    desc: "Free, open-source design editor in your browser — 26 templates, AI background remover, Magic Resize, PDF tools (merge, split, rotate, images-to-PDF) and watermark-free export. No account, no Pro plan.",
    url: "https://canvas.karyonailabs.org",
    cta: "Open Karyon Canvas",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Clips",
    tag: "VIDEO TOOL",
    status: "LIVE",
    desc: "Free in-browser short-video clipper — trim, aspect presets, timed captions, WebM export. No upload, no account.",
    url: "https://clips.karyonailabs.org",
    cta: "Open Karyon Clips",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Voice",
    tag: "TEXT-TO-SPEECH",
    status: "LIVE",
    desc: "Free TTS studio on your browser's real built-in voices — presets, pauses, saved scripts. No fake AI voices.",
    url: "https://voice.karyonailabs.org",
    cta: "Open Karyon Voice",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Write",
    tag: "WRITING TOOL",
    status: "LIVE",
    desc: "Free writing checker — grammar, style, readability and tone, rule-based and 100% in your browser.",
    url: "https://write.karyonailabs.org",
    cta: "Open Karyon Write",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Notes",
    tag: "NOTES WORKSPACE",
    status: "LIVE",
    desc: "Free Notion-like notes — nested pages, blocks, search, tags, Markdown import/export. Notes stay on your device.",
    url: "https://notes.karyonailabs.org",
    cta: "Open Karyon Notes",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Image",
    tag: "IMAGE TOOL",
    status: "LIVE",
    desc: "Free image prompt studio — build the prompt, generate via the free Pollinations API, honest fallback if it's down.",
    url: "https://image.karyonailabs.org",
    cta: "Open Karyon Image",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon QR",
    tag: "QR + LINK TOOLS",
    status: "LIVE",
    desc: "Free QR codes for text, Wi-Fi, vCard and UPI with PNG/SVG export, plus local link tools with honest limits.",
    url: "https://qr.karyonailabs.org",
    cta: "Open Karyon QR",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Photo",
    tag: "PHOTO TOOL",
    status: "LIVE",
    desc: "Free photo converter, resizer & merger — PNG/JPG/WebP/AVIF, pixel & KB resize, batch ZIP, collage merger. No upload.",
    url: "https://photo.karyonailabs.org",
    cta: "Open Karyon Photo",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Resume",
    tag: "RESUME BUILDER",
    status: "LIVE",
    desc: "Free resume builder + ATS checker — 3 templates, live preview, transparent scoring heuristic. No upload.",
    url: "https://resume.karyonailabs.org",
    cta: "Open Karyon Resume",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Social",
    tag: "CONTENT PLANNER",
    status: "LIVE",
    desc: "Free content planner — per-platform limits, calendar, queue, hashtags, CSV/ICS export. Plans, never auto-posts.",
    url: "https://social.karyonailabs.org",
    cta: "Open Karyon Social",
    secondaryUrl: null,
    secondaryCta: null,
  },
  {
    name: "Karyon Meet",
    tag: "MEETING NOTES",
    status: "LIVE",
    desc: "Free meeting notes & transcriber — record, transcript where supported, rule-based action items. No fake AI.",
    url: "https://meet.karyonailabs.org",
    cta: "Open Karyon Meet",
    secondaryUrl: null,
    secondaryCta: null,
  },
];


function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Ventures", "#ventures"],
    ["Forge", "https://forge.karyonailabs.org"],
    ["About", "#about"],
  ] as const;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Karyon AI Labs" className="h-8 w-auto shrink-0" />
          <span className="truncate font-mono text-sm font-bold tracking-wide text-white sm:text-base">
            KARYON AI LABS
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="rounded border border-white/20 px-3 py-2 font-mono text-xs font-bold text-zinc-200 md:hidden"
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-black px-4 py-3 md:hidden" aria-label="Mobile">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-medium text-zinc-200"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Card({ v }: { v: (typeof ventures)[number] }) {
  return (
    <article className="flex flex-col rounded-xl border border-white/10 bg-zinc-950 p-6 transition-colors hover:border-lime-400/60">
      <div className="mb-4 flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] font-bold tracking-widest text-lime-400">{v.tag}</p>
        <span className="shrink-0 rounded border border-lime-400/50 px-2 py-0.5 font-mono text-[11px] font-bold text-lime-300">
          {v.status}
        </span>
      </div>
      <h3 className="mb-2 text-xl font-bold text-white">{v.name}</h3>
      <p className="mb-6 flex-1 leading-relaxed text-zinc-400">{v.desc}</p>
      <a
        href={v.url}
        target="_blank"
        rel="noreferrer"
        className="rounded border border-white/20 px-4 py-3 text-center font-mono text-sm font-bold text-white transition-colors hover:border-lime-400 hover:bg-lime-400 hover:text-black"
      >
        {v.cta} ↗
      </a>
      {v.secondaryUrl && v.secondaryCta && (
        <a
          href={v.secondaryUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 rounded border border-lime-400/40 px-4 py-3 text-center font-mono text-sm font-bold text-lime-300 transition-colors hover:bg-lime-400 hover:text-black"
        >
          {v.secondaryCta} ↗
        </a>
      )}
    </article>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-black text-white">
      <Header />
      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
          <div aria-hidden className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <p className="mb-5 inline-block rounded border border-white/15 px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-zinc-300">
              KARYONAILABS.ORG
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              WE BUILD <span className="text-lime-400">DIGITAL</span> PRODUCTS
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
              Karyon AI Labs sits at the top — one umbrella over independent ventures:
              ClipVault for clipping, Newgen for esports, and Karyon AI Labs Reviews on Instagram.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#ventures" className="rounded bg-lime-400 px-6 py-3.5 text-center font-mono text-sm font-bold text-black transition-transform hover:-translate-y-0.5">
                EXPLORE VENTURES
              </a>
            </div>
          </div>
        </section>

        <section id="ventures" className="scroll-mt-20 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              OUR <span className="text-lime-400">VENTURES</span>
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              Karyon AI Labs is the top umbrella. Each venture below runs under it, on its own domain or channel.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ventures.map((v) => (
                <Card key={v.name} v={v} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              ABOUT <span className="text-lime-400">KARYON</span>
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Karyon AI Labs is the umbrella at the top. Under it: ClipVault, Newgen Esports,
              and Karyon AI Labs Reviews — our Instagram page where we review free AI &amp; dev tools.
              We build in public, ship fast, and keep every venture honest — real free-tier limits,
              real prices, no fake numbers.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-sm font-bold">KARYON AI LABS</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              The top umbrella — ClipVault, Newgen Esports and Karyon AI Labs Reviews work under Karyon AI Labs.
            </p>
          </div>
          <nav aria-label="Ventures">
            <p className="mb-4 font-mono text-xs font-bold tracking-widest text-zinc-400">VENTURES</p>
            <ul className="space-y-2.5 text-sm">
              <li><a className="text-zinc-400 hover:text-white" href="https://clipvaultclippings.com" target="_blank" rel="noreferrer">ClipVault</a></li>
              <li><a className="text-zinc-400 hover:text-white" href="https://newgen.page" target="_blank" rel="noreferrer">Newgen Esports</a></li>
              <li><a className="text-zinc-400 hover:text-white" href="https://www.instagram.com/karyonailabs/" target="_blank" rel="noreferrer">Karyon AI Labs Reviews</a></li>
              <li><a className="text-zinc-400 hover:text-white" href="https://forge.karyonailabs.org" target="_blank" rel="noreferrer">Karyon Forge — Apps &amp; Bots</a></li>
            </ul>
          </nav>
          <nav aria-label="Connect">
            <p className="mb-4 font-mono text-xs font-bold tracking-widest text-zinc-400">CONNECT</p>
            <ul className="space-y-2.5 text-sm">
              <li><a className="text-zinc-400 hover:text-white" href="https://www.instagram.com/karyonailabs/" target="_blank" rel="noreferrer">Instagram — @karyonailabs</a></li>
              <li><a className="text-zinc-400 hover:text-white" href="https://github.com/sattuuv" target="_blank" rel="noreferrer">GitHub — sattuuv</a></li>
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-sm text-zinc-600">
          © {new Date().getFullYear()} Karyon AI Labs. Built with human hands.
        </p>
      </footer>
    </div>
  );
}
