
"use client";

import { useEffect, useRef, useState } from "react";
import Effects from "./Effects";
import SideRays from "./SideRays";
import ReflectiveCard from "./ReflectiveCard";

/* ===================== DATA ===================== */

const WA = "919015321788";
const wa = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

type Project = {
  slug: string;
  name: string;
  type: string;
  desc: string;
  url: string;
  tags: string[];
};

const projects: Project[] = [
  {
    slug: "aurelia-table",
    name: "The Aurelia Table",
    type: "Luxury Fine Dining",
    desc: "Black-and-gold fine-dining site with a filterable menu, reservations and a table booking form.",
    url: "https://the-aurelia-table.vercel.app/",
    tags: ["Restaurant", "Reservations", "Menu"],
  },
  {
    slug: "ironvault",
    name: "IronVault Elite Fitness",
    type: "Gym & Fitness",
    desc: "High-energy gym website with programs, trainers, membership plans and a join form.",
    url: "https://ironvault-elite-fitness.vercel.app",
    tags: ["Fitness", "Memberships", "Lead form"],
  },
  {
    slug: "aurelia-dental",
    name: "Aurelia Dental Studio",
    type: "Dental Clinic",
    desc: "Calm, trustworthy clinic site with treatments, doctor profiles and appointment booking.",
    url: "https://aurelia-dental-studio-omega.vercel.app",
    tags: ["Healthcare", "Appointments", "WhatsApp"],
  },
  {
    slug: "northstar",
    name: "NorthStar Institute",
    type: "Coaching Institute",
    desc: "Coaching institute website with courses, faculty, results and a free demo class enquiry.",
    url: "https://northstar-institute-kappa.vercel.app/",
    tags: ["Education", "Courses", "Enquiry"],
  },
  {
    slug: "ebr",
    name: "The EBR Cafe",
    type: "Cafe & Kitchen",
    desc: "Warm, friendly cafe site with menu highlights, timings, location and quick contact.",
    url: "https://the-ebr-cafe.vercel.app/",
    tags: ["Cafe", "Menu", "Local business"],
  },
];

type Plan = {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  msg: string;
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    name: "Website",
    price: "4,999",
    tagline: "A clean, fast business website that gets you online.",
    features: ["Modern responsive design", "Up to 5 sections / pages", "WhatsApp & call buttons", "Contact enquiry form", "Basic SEO setup"],
    cta: "Get a Website",
    msg: "Hi, I want the Website package (₹4,999).",
  },
  {
    name: "Premium 3D Website",
    price: "7,999",
    tagline: "A premium, animated site designed to impress and convert.",
    features: ["Custom premium design", "Smooth animations & effects", "Menu / services / gallery sections", "Booking or lead form with notifications", "Advanced SEO & fast loading"],
    cta: "Get Premium",
    msg: "Hi, I want the Premium Website package (₹7,999).",
    highlight: true,
  },
  {
    name: "AI Chatbot",
    price: "1,299",
    tagline: "A chatbot that answers customers and collects leads 24/7.",
    features: ["FAQ and customer-support flow", "Lead capture questions", "Custom branding & colours", "Added to your website"],
    cta: "Get a Chatbot",
    msg: "Hi, I want an AI chatbot (₹1,299).",
  },
  {
    name: "Integrations",
    price: "1,999",
    tagline: "Connect your business to the apps you already use.",
    features: ["WhatsApp integration", "Gmail notifications", "Telegram alerts", "Form → sheet / inbox automation"],
    cta: "Get Integrations",
    msg: "Hi, I want WhatsApp / Gmail / Telegram integrations (₹1,999).",
  },
];

const steps = [
  { n: "01", title: "Discuss", text: "Tell me about your business, your customers and what the site or bot has to achieve. No jargon, just a clear plan." },
  { n: "02", title: "Design", text: "I map out the sections, colours and content, then share a design direction before a single line is built." },
  { n: "03", title: "Build", text: "A fast, responsive build with smooth animations, working forms and every integration you asked for." },
  { n: "04", title: "Launch", text: "Final checks, going live and a walkthrough, so you know exactly how everything works." },
];

// 6 commonly used mein se sabse zyada kaam aane wale 4 tools
const featuredTools = [
  {
    name: "PDF AI Summarizer",
    description: "Summarize lengthy PDF documents, identify important information and understand documents faster.",
    href: "https://pdfaisummarizer.krishaiworks.com/",
  },
  {
    name: "AI Resume Generator",
    description: "Create a structured resume that presents your skills, education and experience in a professional format.",
    href: "https://airesumegenerator.krishaiworks.com",
  },
  {
    name: "YouTube Video AI Summarizer",
    description: "Extract the important ideas from longer YouTube videos when you need the key information quickly.",
    href: "https://youtubeaisummarizer.krishaiworks.com",
  },
  {
    name: "AI Email Writer",
    description: "Create clearer and more professional emails for everyday communication, work and formal situations.",
    href: "https://aiemailwriter.krishaiworks.com",
  },
];

const stack = ["Next.js", "React", "TypeScript", "Tailwind CSS", "n8n Automation", "Typebot Chatbots", "Vercel"];

const facts: [string, string][] = [
  ["Role", "Web developer & SaaS builder"],
  ["Experience", "1 year of building for the web"],
  ["Delivered", "5 live business websites"],
  ["Products", "29+ AI & utility tools"],
  ["Services", "Websites, chatbots, integrations"],
];

const principles = [
  { t: "Fast by default", d: "Light pages, smooth animations and quick loading, even on a mid-range phone." },
  { t: "Designed, not templated", d: "Every site gets its own look, built around your brand and your customers." },
  { t: "Straight to the builder", d: "You talk to the person who actually builds it. No middlemen, no waiting." },
];

const marquee = ["Premium Websites", "AI Chatbots", "WhatsApp Automation", "SaaS Tools", "Gmail & Telegram Alerts", "Lead Generation"];

const faqs = [
  {
    question: "What kind of websites do you build?",
    answer:
      "Business websites for restaurants, cafes, clinics, gyms, coaching institutes and other local businesses, from clean starter sites to premium animated ones. You can see five of them in the portfolio above.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "A Website package starts at ₹4,999 and a Premium Website starts at ₹7,999. Chatbots start at ₹1,299 and WhatsApp, Gmail or Telegram integrations start at ₹1,999. The final quote depends on pages, features and content.",
  },
  {
    question: "How long will my website take?",
    answer:
      "It depends on the size of the project and how quickly content like logo, photos and text is ready. After we talk, I share a realistic timeline before starting.",
  },
  {
    question: "What do I need to give you to get started?",
    answer:
      "Your business name, logo, photos, services or menu, contact details and any examples of websites you like. If you do not have everything yet, we can start with what you have.",
  },
  {
    question: "Can you add a chatbot or WhatsApp, Gmail and Telegram integrations?",
    answer:
      "Yes. I build chatbots that answer questions and collect leads, and I connect enquiry forms to WhatsApp, Gmail, Telegram or a spreadsheet so you are notified when someone reaches out.",
  },
  {
    question: "Will my website work on mobile?",
    answer:
      "Yes. Every site is built mobile-first and checked on phone and desktop screen sizes, because most visitors will open it on their phone.",
  },
  {
    question: "Do you build custom tools or SaaS products?",
    answer:
      "Yes. I have built and run 29+ AI and utility tools as SaaS products under KrishAIWorks, and I can build a custom tool or small web app around a specific workflow.",
  },
  {
    question: "Do I also get a domain and hosting?",
    answer:
      "My sites are deployed on Vercel. Domain names are a separate yearly cost, and I can help you buy one and connect it to your website.",
  },
  {
    question: "How do we start?",
    answer:
      "Message me on WhatsApp with a few lines about your business and what you need. I will reply with the right package and next steps.",
  },
];

const NAV: [string, string][] = [
  ["About", "#about"],
  ["Work", "#portfolio"],
  ["Services", "#services"],
  ["Tools", "#tools"],
  ["FAQ", "#faq"],
];

/* ===================== HELPERS ===================== */

// Bhaari cheezein (WebGL / video) sirf screen ke aas-paas hone par mount hoti hain, taaki 3.3 GB RAM par site halki rahe
function InView({
  children,
  margin = "300px",
  className = "",
  style,
}: {
  children: React.ReactNode;
  margin?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setVis(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className} style={style}>
      {vis ? children : null}
    </div>
  );
}

function Heading({
  no,
  kicker,
  children,
  sub,
}: {
  no: string;
  kicker: string;
  children: React.ReactNode;
  sub?: string;
}) {
  return (
    <div data-reveal className="max-w-5xl">
      <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-orange-500">
        <span className="font-mono">{no}</span>
        <span className="h-px w-12 bg-orange-500/60" />
        {kicker}
      </p>
      <h2 className="mt-6 font-[family-name:var(--font-display)] text-[length:clamp(2.4rem,6.2vw,5.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]">
        {children}
      </h2>
      {sub && <p className="mt-6 max-w-2xl text-base font-medium leading-8 text-zinc-400 sm:text-lg">{sub}</p>}
    </div>
  );
}

const Hl = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">{children}</span>
);

function Words({ text, start = 0, hl = false }: { text: string; start?: number; hl?: boolean }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="hw mr-[0.2em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0">
          <span
            className={`hw-in inline-block ${hl ? "bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent" : ""}`}
            style={{ "--d": `${start + i * 0.12}s` } as React.CSSProperties}
          >
            {w}
          </span>
        </span>
      ))}
    </>
  );
}

/* ===================== PAGE ===================== */

export default function Home() {
  const [raysOn, setRaysOn] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  /* ---- TYPEBOT: bilkul pehle jaisa, koi change nahi ---- */
  useEffect(() => {
    const script = document.createElement("script");

    script.type = "module";

    script.textContent = `
      import Typebot from "https://cdn.jsdelivr.net/npm/@typebot.io/js@0/dist/web.js";

      Typebot.initBubble({
        typebot: "krish-a-iworks-m4z1a0v",

        previewMessage: {
          message: "Hey! 👋 Need help with KrishAIWorks?",
          autoShowDelay: 5000,
          avatarUrl: "/logo.png",
        },

        theme: {
          button: {
            backgroundColor: "#2563EB",
            iconColor: "#FFFFFF",
          },

          previewMessage: {
            backgroundColor: "#0A0A0F",
            textColor: "#FFFFFF",
          },

          chatWindow: {
            backgroundColor: "#FFFFFF",
            maxWidth: "420px",
            maxHeight: "600px",
            borderRadius: "20px",
          },
        },
      });
    `;

    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  /* ---- Light rays sirf tab chalte hain jab hero screen par ho (aur reduce-motion off ho) ---- */
  useEffect(() => {
    const el = heroRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setRaysOn(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#0A0A0B] text-white selection:bg-orange-500/40">
      <style>{CSS}</style>
      <Effects />

      {/* ========================= PRELOADER ========================= */}
      <div className="pre fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0B]" aria-hidden="true">
        <img src="/logo.png" alt="" className="h-16 w-16 rounded-full border border-orange-500/40 object-cover" />
        <p className="mt-5 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Krish<span className="text-orange-500">AI</span>Works
        </p>
        <div className="mt-6 h-px w-48 overflow-hidden bg-white/10">
          <div className="pre-bar h-full w-full origin-left bg-orange-500" />
        </div>
      </div>

      {/* ========================= NAVBAR ========================= */}
      <header id="site-header" data-compact="false" className="fixed inset-x-0 top-0 z-40">
        <div className="hdr mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-black/45 px-4 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:px-5">
            <a href="#home" className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-orange-500/40 bg-white/[0.05] shadow-lg shadow-orange-500/10">
                <img src="/logo.png" alt="KrishAIWorks Logo" className="h-full w-full object-cover" />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-white sm:text-lg">
                  Krish
                  <span className="text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.6)]">AI</span>
                  Works
                </h2>
                <p className="text-[9px] font-semibold tracking-[0.12em] text-zinc-500 sm:text-[10px]">AI solutions that work</p>
              </div>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {NAV.map(([l, h]) => (
                <a key={h} href={h} className="rounded-xl px-4 py-2 text-sm font-semibold text-zinc-400 transition hover:bg-white/[0.05] hover:text-orange-400">
                  {l}
                </a>
              ))}
              <button
                onClick={() => scrollTo("contact")}
                data-magnetic
                className="ml-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2 text-sm font-bold text-black shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 active:scale-95"
              >
                Contact
              </button>
            </div>

            <details className="menu relative md:hidden">
              <summary className="flex h-10 cursor-pointer list-none items-center rounded-xl border border-orange-500/40 bg-orange-500/10 px-4 text-xs font-bold text-orange-300 [&::-webkit-details-marker]:hidden">
                Menu
              </summary>
              <div className="absolute right-0 top-12 w-56 rounded-2xl border border-white/10 bg-[#111113]/95 p-2 shadow-2xl backdrop-blur">
                {NAV.map(([l, h]) => (
                  <a key={h} href={h} className="block rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-orange-400">
                    {l}
                  </a>
                ))}
                <a href="#contact" className="mt-1 block rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3 text-center text-sm font-bold text-black">
                  Contact
                </a>
              </div>
            </details>
          </nav>
        </div>
      </header>

      {/* ========================= HERO ========================= */}
      <section id="home" ref={heroRef} className="hero-bg relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <div className="hero-rays absolute inset-0">
          {raysOn && (
            <div style={{ width: "100%", height: "100%", position: "relative" }}>
              <SideRays
                rayColor1="#FFC46B"
                rayColor2="#96c8ff"
                origin="top-right"
                speed={3.9}
                intensity={2}
                spread={2}
                density={5}
                followMouse
                blend={0.6}
                sharpness={0.5}
                tilt={0}
                falloff={1.6}
                glow={1}
                saturation={1}
                dust={0}
                mouseInfluence={0.5}
                intro
                lightMode={false}
                opacity={1}
              />
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#0A0A0B]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />

        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-5 pb-14 pt-40 sm:px-8">
          <div
            className="hero-fade pointer-events-auto inline-flex items-center gap-3 border-l-2 border-orange-500 pl-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-300 sm:text-xs"
            style={{ "--d": "1.2s" } as React.CSSProperties}
          >
            AI solutions that work
          </div>

          <h1 className="mt-8 max-w-4xl text-left font-[family-name:var(--font-display)] text-[length:clamp(2.35rem,6.8vw,6.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-white">
            <span className="block"><Words text="Websites that" start={1.3} /></span>
            <span className="block"><Words text="people remember." start={1.65} hl /></span>
          </h1>


          <div className="hero-fade pointer-events-auto mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--d": "2.5s" } as React.CSSProperties}>
            <button
              onClick={() => scrollTo("portfolio")}
              data-magnetic
              className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-black shadow-xl shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-orange-500/40 active:scale-95"
            >
              See my work →
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="rounded-xl border border-white/20 bg-white/[0.05] px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-white backdrop-blur-xl transition hover:border-orange-500/60 hover:bg-white/[0.09] active:scale-95"
            >
              Start a project
            </button>
          </div>
        </div>

        {/* Animated scroll indicator */}
<div className="relative z-20 -mt-2 mb-8 flex justify-center">
  <button
    onClick={() => scrollTo("about")}
    aria-label="Scroll down to About section"
    className="scroll-indicator flex h-10 w-10 items-center justify-center rounded-full border border-orange-500/40 bg-white/[0.04] text-orange-400 backdrop-blur-md transition hover:border-orange-400 hover:bg-orange-500/10"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 10l5 5 5-5" />
    </svg>
  </button>
</div>

        {/* stats strip */}
        <div className="relative z-10 mt-16 border-t border-white/10 bg-black/40 backdrop-blur-md">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
            {[
              [1, "+", "Year of building"],
              [5, "", "Live websites"],
              [29, "+", "Tools built"],
              [4999, "", "Websites from ₹"],
            ].map(([n, s, l], i) => (
              <div key={String(l)} className={`py-6 md:py-8 ${i > 0 ? "md:border-l md:border-white/10 md:pl-8" : ""} ${i % 2 === 1 ? "border-l border-white/10 pl-6 md:pl-8" : ""}`}>
                <p className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  <span data-count={n} data-suffix={s}>{String(n)}{s}</span>
                </p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= ABOUT ========================= */}
      <section id="about" className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-8 px-5 py-28 sm:px-8">
        <Heading no="01" kicker="Get to know me">
          <span className="font-extrabold text-white">About me.</span>
        </Heading>

        <div data-reveal className="mb-14 mt-8 max-w-4xl border-l-2 border-orange-500 pl-6 sm:pl-10">
          <p className="font-[family-name:var(--font-display)] text-[length:clamp(1.7rem,4vw,3.5rem)] font-semibold leading-[1.15] tracking-tight text-zinc-200">
            “I build websites that{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              work as hard as you do.
            </span>”
          </p>
        </div>

        <div className="mt-0 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div data-reveal className="space-y-6 text-base font-medium leading-8 text-zinc-400 sm:text-lg sm:leading-9">
            <p>
              For the last year I have done one thing every single day: build for the web. Restaurants, cafes, clinics,
              gyms and coaching institutes come to me with the same problem. They are brilliant at what they do, but
              their online presence does not show it. I fix that with <span className="font-bold text-white">premium, fast, mobile-first websites</span> that
              look sharp and turn visitors into enquiries.
            </p>
            <p>
              I do not stop at design. I wire every site into the way you actually work: enquiry forms that land on your
              WhatsApp, Gmail or Telegram, <span className="font-bold text-white">chatbots that answer customers while you sleep</span>, and
              automations that remove repetitive work from your day.
            </p>
            <p>
              Alongside client projects I build my own SaaS. Under KrishAIWorks I have shipped{" "}
              <span className="font-bold text-white">29+ AI and utility tools for daily use</span>, from PDF summarizers to resume
              generators and email writers, each one built, hosted and maintained by me. That is the same discipline I
              bring to your website.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-3">
              {stack.map((s) => (
                <span key={s} className="border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 transition hover:border-orange-500/60 hover:text-orange-300">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div data-reveal style={{ "--d": "0.1s" } as React.CSSProperties}>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">At a glance</p>
            <dl className="mt-5 border-t border-white/15">
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 border-b border-white/10 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.25em] text-orange-500">{k}</dt>
                  <dd className="font-[family-name:var(--font-body)] text-sm font-semibold text-zinc-200 sm:text-right sm:text-base">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.t} data-reveal style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className="group bg-[#0A0A0B] p-8 transition hover:bg-[#111113] sm:p-10">
              <span className="font-mono text-sm font-bold text-orange-500">0{i + 1}</span>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold uppercase leading-tight tracking-tight sm:text-3xl">{p.t}</h3>
              <p className="mt-4 text-base font-medium leading-7 text-zinc-500">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================= PORTFOLIO ========================= */}
      <section id="portfolio" className="relative z-10 scroll-mt-8 border-y border-white/[0.06] bg-[#0E0E10]">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
          <Heading
            no="02"
            kicker="Selected work"
            sub="Five live websites for five different kinds of businesses. Tap any card to open the real site."
          >
            Work that <Hl>speaks for itself.</Hl>
          </Heading>

          <div className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-2 lg:grid-cols-6">
            {projects.map((p, i) => (
              <article
                key={p.slug}
                data-reveal
                style={{ "--d": `${(i % 3) * 0.1}s` } as React.CSSProperties}
                className={`lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""} ${i === 1 ? "lg:mt-16" : ""}`}
              >
                <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name}`} className="block">
                  <InView
                    className="card-shell relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[24px] bg-cover bg-center"
                    style={{ backgroundImage: `url(/videos/${p.slug}.jpg)` }}
                  >
                    <ReflectiveCard
                      name={p.name}
                      role={p.type}
                      videoSrc={`/videos/${p.slug}.mp4`}
                      webcam={false}
                      tint="#ffffff"
                      metalness={1}
                      roughness={0.3}
                      blurStrength={6}
                      shine={1}
                      glare={0.5}
                      grayscale={0}
                      warp={0.6}
                      warpScale={1}
                      bevel={3}
                      tiltStrength={12}
                      radius={24}
                      enableTilt
                      intro
                    />
                  </InView>
                </a>

                <div className="mx-auto mt-7 max-w-[420px]">
                  <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-orange-500">
                    <span className="font-mono">0{i + 1} / 0{projects.length}</span>
                    <span className="h-px flex-1 bg-white/10" />
                    <span className="text-zinc-500">{p.type}</span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold uppercase leading-none tracking-tight">{p.name}</h3>
                  <p className="mt-4 text-base font-medium leading-7 text-zinc-500">{p.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="border border-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">{t}</span>
                    ))}
                  </div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-orange-400 transition hover:gap-3 hover:text-orange-300">
                    Visit live site ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= SERVICES & PRICING ========================= */}
      <section id="services" className="relative z-10 mx-auto max-w-7xl scroll-mt-8 px-5 py-28 sm:px-8">
        <Heading
          no="03"
          kicker="Services & pricing"
          sub="Simple starting prices, no surprises. Tell me what you need and I will suggest the right package."
        >
          Pick a package. <Hl>Launch fast.</Hl>
        </Heading>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((pl, i) => (
            <article
              key={pl.name}
              data-reveal
              style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
              className={`relative flex flex-col p-8 transition duration-500 hover:-translate-y-2 ${
                pl.highlight
                  ? "bg-gradient-to-b from-orange-500 to-orange-600 text-black shadow-[0_30px_80px_-30px_rgba(249,115,22,0.7)]"
                  : "border border-white/10 bg-[#111113] hover:border-orange-500/50"
              }`}
            >
              {pl.highlight && (
                <span className="absolute -top-3 left-6 bg-black px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-400">
                  Most popular
                </span>
              )}
              <span className={`font-mono text-sm font-bold ${pl.highlight ? "text-black/60" : "text-orange-500"}`}>0{i + 1}</span>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-bold uppercase leading-none tracking-tight">{pl.name}</h3>
              <p className={`mt-3 min-h-[3.5rem] text-sm font-medium leading-6 ${pl.highlight ? "text-black/75" : "text-zinc-500"}`}>{pl.tagline}</p>
              <p className={`mt-6 text-[11px] font-bold uppercase tracking-[0.2em] ${pl.highlight ? "text-black/60" : "text-zinc-500"}`}>Starting at</p>
              <p className="font-[family-name:var(--font-display)] text-6xl font-bold tracking-tight">
                <span className={`mr-1 align-top text-2xl ${pl.highlight ? "text-black" : "text-orange-500"}`}>₹</span>
                {pl.price}
              </p>
              <ul className="mt-7 flex-1 space-y-3">
                {pl.features.map((f) => (
                  <li key={f} className={`flex items-start gap-3 text-sm font-semibold ${pl.highlight ? "text-black/85" : "text-zinc-400"}`}>
                    <span className={pl.highlight ? "text-black" : "text-orange-500"}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={wa(pl.msg)}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                className={`mt-9 block px-5 py-4 text-center text-sm font-extrabold uppercase tracking-wider transition active:scale-95 ${
                  pl.highlight
                    ? "bg-black text-orange-400 hover:bg-zinc-900"
                    : "border border-white/20 bg-white/[0.04] text-white hover:border-orange-500/60 hover:bg-orange-500/10"
                }`}
              >
                {pl.cta} →
              </a>
            </article>
          ))}
        </div>

        <p className="mt-7 text-xs font-medium text-zinc-600">
          Prices are starting prices. The final quote depends on pages, features and content.
        </p>
      </section>

      {/* ========================= PROCESS ========================= */}
      <section id="process" className="relative z-10 scroll-mt-8 border-y border-white/[0.06] bg-[#0E0E10]">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
          <Heading no="04" kicker="How I work" sub="A simple four-step process from the first message to a live, working product.">
            From idea to <Hl>live</Hl> in four steps.
          </Heading>
          <div className="mt-20 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <article
                key={s.n}
                data-reveal
                style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
                className="group bg-[#0E0E10] p-8 transition duration-500 hover:bg-[#151517] sm:p-10"
              >
                <span className="font-[family-name:var(--font-display)] text-8xl font-bold leading-none text-white/[0.07] transition group-hover:text-orange-500">{s.n}</span>
                <h3 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold uppercase tracking-tight">{s.title}</h3>
                <p className="mt-4 text-base font-medium leading-7 text-zinc-500">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= TOOLS (SaaS) ========================= */}
      <section id="tools" className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-8 px-5 py-28 sm:px-8">
        <Heading
          no="05"
          kicker="SaaS & tools"
          sub="Besides client websites, I build and run my own products: 29+ AI and utility tools made for everyday use."
        >
          Tools I built for <Hl>daily use.</Hl>
        </Heading>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools.map((tool, i) => (
            <a
              key={tool.name}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
              className="group flex flex-col border border-white/10 bg-[#111113] p-7 transition duration-500 hover:-translate-y-2 hover:border-orange-500/60 hover:shadow-[0_25px_60px_-25px_rgba(249,115,22,0.45)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-[family-name:var(--font-display)] text-5xl font-bold leading-none text-white/[0.12] transition group-hover:text-orange-500">0{i + 1}</span>
                <span className="text-xl text-zinc-600 transition group-hover:text-orange-400">↗</span>
              </div>
              <h3 className="mt-8 font-[family-name:var(--font-display)] text-2xl font-bold uppercase leading-tight tracking-tight transition group-hover:text-orange-300">{tool.name}</h3>
              <p className="mt-4 flex-1 text-sm font-medium leading-7 text-zinc-500">{tool.description}</p>
              <span className="mt-7 text-xs font-extrabold uppercase tracking-wider text-orange-400 transition group-hover:text-orange-300">Open tool →</span>
            </a>
          ))}
        </div>

        <div data-reveal className="mt-12">
          <a
            href="/tools"
            data-magnetic
            className="inline-flex items-center gap-3 border border-orange-500/60 bg-orange-500/10 px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-500/20 active:scale-95"
          >
            Explore all 29+ tools →
          </a>
        </div>
      </section>

      {/* ========================= CTA BAND ========================= */}
      <section className="relative z-10 overflow-hidden border-y border-orange-500/30 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-black">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:py-20">
          <h2 data-reveal className="max-w-3xl font-[family-name:var(--font-display)] text-[length:clamp(2rem,5vw,4.2rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]">
            Your business deserves a website this good.
          </h2>
          <a
            href={wa("Hi, I saw your website and I want to start a project.")}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="shrink-0 bg-black px-10 py-5 text-sm font-extrabold uppercase tracking-wider text-orange-400 shadow-2xl transition hover:-translate-y-1 hover:bg-zinc-900 active:scale-95"
          >
            Message me on WhatsApp →
          </a>
        </div>
      </section>

      {/* ========================= FAQ ========================= */}
      <section id="faq" className="relative z-10 mx-auto max-w-5xl scroll-mt-8 px-5 py-28 sm:px-8">
        <Heading no="06" kicker="FAQ" sub="Quick answers about working with me. Can't find yours? Just message me.">
          Questions, <Hl>answered.</Hl>
        </Heading>
        <div className="mt-16 border-t border-white/15">
          {faqs.map((faq, i) => (
            <details key={faq.question} className="group border-b border-white/10 py-6 transition open:border-orange-500/40">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <div className="flex items-center justify-between gap-6">
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-sm font-bold text-orange-500">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-[family-name:var(--font-display)] text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">{faq.question}</span>
                  </span>
                  <span className="text-3xl font-light text-orange-500 transition group-open:rotate-45">+</span>
                </div>
              </summary>
              <p className="faq-a mt-5 max-w-3xl pl-0 text-base font-medium leading-8 text-zinc-400 sm:pl-12">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ========================= CONTACT ========================= */}
      <section id="contact" className="relative z-10 mx-auto max-w-5xl scroll-mt-8 px-5 py-24 sm:px-8">
        <div data-reveal className="rounded-[2rem] border border-orange-500/30 bg-gradient-to-br from-orange-500/[0.16] via-[#111113] to-[#111113] p-7 text-center shadow-[0_30px_100px_rgba(249,115,22,0.12)] sm:p-12">
          <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.25em] text-orange-200">
            Work with KrishAIWorks
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-6xl">
            Have an idea?
            <br />
            <span className="text-orange-500">Let&apos;s build it.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Looking for a website, AI chatbot, automation, lead-generation system or custom digital solution? Share what
            you want to build and we can discuss the most practical approach.
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a href="https://wa.me/919015321788" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm font-bold transition hover:-translate-y-0.5 hover:bg-emerald-400/10">
              💬 WhatsApp
            </a>
            <a href="https://instagram.com/krishaiworks" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm font-bold transition hover:-translate-y-0.5 hover:bg-pink-400/10">
              📸 Instagram
            </a>
            <a href="https://t.me/KrishAIworks" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm font-bold transition hover:-translate-y-0.5 hover:bg-sky-400/10">
              ✈️ Telegram
            </a>
            <a href="mailto:krishaiworks@gmail.com" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm font-bold transition hover:-translate-y-0.5 hover:bg-orange-400/10">
              ✉️ Email
            </a>
          </div>

          <p className="mt-7 text-xs text-zinc-600">@krishaiworks · krishaiworks@gmail.com</p>
        </div>
      </section>

      {/* ========================= FOOTER ========================= */}
      <footer className="relative z-10 border-t border-white/[0.06] px-5 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-full border border-orange-500/40">
                  <img src="/logo.png" alt="KrishAIWorks" className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] font-bold text-white">
                    Krish<span className="text-orange-500">AI</span>Works
                  </p>
                  <p className="text-[10px] font-medium tracking-wide text-zinc-500">AI solutions that work</p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-6 text-zinc-600">
                Premium websites, chatbots, integrations, SaaS tools and custom digital solutions.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Explore</h3>
              <div className="mt-4 space-y-3 text-xs text-zinc-600">
                {[...NAV, ["All Tools", "/tools"] as [string, string]].map(([l, h]) => (
                  <a key={h} href={h} className="block transition hover:text-orange-400">{l}</a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Legal</h3>
              <div className="mt-4 space-y-3 text-xs text-zinc-600">
                <a href="https://krishaiworks.com/privacy-policy" className="block transition hover:text-orange-400">Privacy Policy</a>
                <a href="https://krishaiworks.com/terms-and-conditions" className="block transition hover:text-orange-400">Terms & Conditions</a>
                <a href="mailto:krishaiworks@gmail.com" className="block transition hover:text-orange-400">Contact</a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.06] pt-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p className="text-xs text-zinc-700">© {new Date().getFullYear()} KrishAIWorks. All rights reserved.</p>
            <p className="text-xs text-zinc-700">Built with AI, code and curiosity.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ===================== CSS (animations) ===================== */
const CSS = `
html{scroll-behavior:smooth}
main{color:#fff}

/* preloader */
.pre{animation:preOut .7s ease 1.5s forwards}
.pre-bar{animation:preBar 1.4s cubic-bezier(.65,0,.35,1) both}
@keyframes preBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes preOut{to{opacity:0;visibility:hidden;pointer-events:none}}

/* glossy orange sphere */
.orange-ball{
  position:absolute;
  z-index:5;
  width:clamp(76px,10vw,132px);
  aspect-ratio:1;
  border-radius:50%;
  pointer-events:none;
  background:radial-gradient(circle at 29% 22%,#fff8e9 0%,#ffe0ad 4%,#ffbd69 10%,#ff982e 24%,#f4770b 48%,#c94b00 73%,#702400 100%);
  box-shadow:inset -13px -16px 25px rgba(55,15,0,.38),inset 8px 8px 18px rgba(255,244,215,.62),0 18px 55px rgba(255,111,0,.24),0 0 32px rgba(255,140,30,.18);
  will-change:transform;
}
.orange-ball::before{
  content:"";position:absolute;inset:5%;border-radius:50%;
  background:linear-gradient(135deg,rgba(255,255,255,.48),transparent 32%,transparent 68%,rgba(70,20,0,.22));
}
.orange-ball-shine{
  position:absolute;left:17%;top:12%;width:31%;height:17%;border-radius:50%;
  background:rgba(255,255,255,.72);filter:blur(5px);transform:rotate(-35deg);
}
.orange-ball-loader{
  position:fixed;z-index:120;top:50%;left:50%;
  animation:ballDrop 1.5s cubic-bezier(.2,.75,.25,1) both;
}
@keyframes ballDrop{
  0%{transform:translate(-50%,-120vh) rotate(-22deg)}
  62%{transform:translate(-50%,13vh) rotate(14deg)}
  78%{transform:translate(-50%,-5vh) rotate(-7deg)}
  90%{transform:translate(-50%,2vh) rotate(3deg)}
  100%{transform:translate(-50%,0) rotate(0)}
}
.orange-ball-hero{top:24%;right:15%;animation:ballAppear .65s ease 1.35s both}
@keyframes ballAppear{from{opacity:0;scale:.72}to{opacity:1;scale:1}}

/* hero */
.hero-bg{background:radial-gradient(70% 60% at 85% 0%,rgba(255,196,107,.20),transparent 60%),radial-gradient(50% 50% at 100% 20%,rgba(150,200,255,.12),transparent 60%),#0A0A0B}
.hero-rays{animation:raysIn 1.6s ease 1s both}
@keyframes raysIn{from{opacity:0}to{opacity:1}}
.hw-in{transform:translateY(115%);animation:wordUp .9s cubic-bezier(.2,.8,.2,1) calc(var(--d,0s)) forwards}
@keyframes wordUp{to{transform:translateY(0)}}
.hero-fade{opacity:0;animation:fadeUp .9s ease var(--d,0s) forwards}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}

/* marquee */
.marq{animation:marq 38s linear infinite}
@keyframes marq{to{transform:translateX(-50%)}}
.stroke-text{color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.35)}

/* header */
.hdr{padding-top:1rem;transition:padding .4s}
#site-header[data-compact="true"] .hdr{padding-top:.5rem}
.menu[open] summary{background:rgba(249,115,22,.2)}

/* portfolio cards: ReflectiveCard ko poora card bharne do */
.card-shell > *{width:100%;height:100%}

/* scroll reveal (sirf JS chalne par hide hota hai) */
.fx [data-reveal]{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--d,0s),transform .9s cubic-bezier(.2,.7,.2,1) var(--d,0s)}
.fx [data-reveal].in{opacity:1;transform:none}

/* faq */
.faq-a{animation:faqIn .45s ease}
@keyframes faqIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}

@media(max-width:768px){.orange-ball-hero{top:19%;right:9%;width:76px}}

/* accessibility */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  .pre{display:none}
  .hw-in{transform:none}.hero-fade{opacity:1}
  /* animated scroll button */
.scroll-indicator {
  animation: scrollNudge 1.6s ease-in-out infinite;
}

@keyframes scrollNudge {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(7px);
  }
}
}
`;
