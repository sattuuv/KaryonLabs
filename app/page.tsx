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
  },
  {
    name: "Newgen Esports",
    tag: "ESPORTS",
    status: "LIVE",
    desc: "Free Fire esports — custom matches, streams and community play under the Newgen banner.",
    url: "https://newgen.page",
    cta: "Visit Newgen",
  },
  {
    name: "Karyon AI Labs",
    tag: "FREE AI & DEV TOOLS",
    status: "LIVE",
    desc: "Replace paid AI and cloud bills with free open-source tools. Daily reels, honest free-tier limits, ₹0 fixes.",
    url: "https://www.instagram.com/karyonailabs/",
    cta: "Watch on Instagram",
  },
];

const guides = [
  {
    name: "Karyon Guides",
    lang: "ENGLISH · ALL GUIDES",
    desc: "Step-by-step guides in English — free-tier limits, $0 replacements and setup. The videos are on our Hinglish channel @karyonailabs; English-channel videos are being added gradually, so some guides may not have an English video yet.",
    url: "https://guides.karyonailabs.org",
    cta: "Open the guides",
  },
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Ventures", "#ventures"],
    ["Guides", "#guides"],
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
          <a
            href="https://guides.karyonailabs.org"
            className="rounded bg-lime-400 px-4 py-2 font-mono text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
          >
            GUIDES
          </a>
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
          <a
            href="https://guides.karyonailabs.org"
            className="mt-2 block rounded bg-lime-400 px-4 py-3 text-center font-mono text-sm font-bold text-black"
          >
            GUIDES
          </a>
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
              One umbrella, independent ventures — ClipVault for clipping, Newgen for esports,
              and Karyon AI Labs guides that replace paid AI &amp; cloud bills with free tools.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#ventures" className="rounded bg-lime-400 px-6 py-3.5 text-center font-mono text-sm font-bold text-black transition-transform hover:-translate-y-0.5">
                EXPLORE VENTURES
              </a>
              <a href="#guides" className="rounded border border-white/25 px-6 py-3.5 text-center font-mono text-sm font-bold text-white transition-colors hover:border-lime-400 hover:text-lime-300">
                READ THE GUIDES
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
              Each venture runs on its own domain, under the Karyon AI Labs umbrella.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ventures.map((v) => (
                <Card key={v.name} v={v} />
              ))}
            </div>
          </div>
        </section>

        <section id="guides" className="scroll-mt-20 border-y border-white/10 bg-zinc-950 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              KARYON <span className="text-lime-400">GUIDES</span>
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              Guides are written step-by-step in English, so anyone can follow them. Videos abhi Hinglish channel @karyonailabs pe hain — English channel pe videos dheere-dheere aa rahe hain, isliye har guide ka English video abhi nahi hoga. All guides:{" "}
              <a href="https://guides.karyonailabs.org" className="font-semibold text-lime-300 underline underline-offset-4">
                guides.karyonailabs.org
              </a>
            </p>
            <div className="mt-10 grid gap-5 md:max-w-xl">
              {guides.map((g) => (
                <article key={g.name} className="flex flex-col rounded-xl border border-white/10 bg-black p-6 transition-colors hover:border-lime-400/60">
                  <p className="mb-4 font-mono text-[11px] font-bold tracking-widest text-lime-400">{g.lang}</p>
                  <h3 className="mb-2 text-xl font-bold text-white">{g.name}</h3>
                  <p className="mb-6 flex-1 leading-relaxed text-zinc-400">{g.desc}</p>
                  <a
                    href={g.url}
                    className="rounded bg-lime-400 px-4 py-3 text-center font-mono text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
                  >
                    {g.cta} ↗
                  </a>
                </article>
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
              Karyon AI Labs is an independent studio. We build in public, ship fast, and keep
              every venture honest — real free-tier limits, real prices, no fake numbers.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-sm font-bold">KARYON AI LABS</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              Building digital products under one umbrella — clipping, esports and free AI tools.
            </p>
          </div>
          <nav aria-label="Ventures">
            <p className="mb-4 font-mono text-xs font-bold tracking-widest text-zinc-400">VENTURES</p>
            <ul className="space-y-2.5 text-sm">
              <li><a className="text-zinc-400 hover:text-white" href="https://clipvaultclippings.com" target="_blank" rel="noreferrer">ClipVault</a></li>
              <li><a className="text-zinc-400 hover:text-white" href="https://newgen.page" target="_blank" rel="noreferrer">Newgen Esports</a></li>
              <li><a className="text-zinc-400 hover:text-white" href="https://guides.karyonailabs.org">Karyon Guides</a></li>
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
