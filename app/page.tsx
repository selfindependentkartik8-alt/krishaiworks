"use client";

import { useEffect, useMemo, useState } from "react";
import Effects from "./Effects";

type Tool = {
  name: string;
  description: string;
  category: "AI" | "Utility";
  icon: string;
  href: string;
};

const tools: Tool[] = [
  { name: "PDF AI Summarizer", description: "Summarize lengthy PDF documents, identify important information and understand documents faster.", category: "AI", icon: "📑", href: "https://pdfaisummarizer.krishaiworks.com/" },
  { name: "Smart Note AI", description: "Turn notes and study material into clearer, more organized and easier-to-understand information.", category: "AI", icon: "🧠", href: "https://smartnotes.krishaiworks.com" },
  { name: "YouTube Video AI Summarizer", description: "Extract the important ideas from longer YouTube videos when you need the key information quickly.", category: "AI", icon: "▶️", href: "https://youtubeaisummarizer.krishaiworks.com" },
  { name: "AI Email Writer", description: "Create clearer and more professional emails for everyday communication, work and formal situations.", category: "AI", icon: "✉️", href: "https://aiemailwriter.krishaiworks.com" },
  { name: "AI Resume Generator", description: "Create a structured resume that presents your skills, education and experience in a professional format.", category: "AI", icon: "📄", href: "https://airesumegenerator.krishaiworks.com" },
  { name: "AI Study Assistant", description: "Get help understanding study topics, revising concepts and organizing learning material.", category: "AI", icon: "🎓", href: "https://aistudyassistant.krishaiworks.com" },
  { name: "AI Resume Analyzer", description: "Review a resume for common weaknesses, clarity issues and areas that could be improved.", category: "AI", icon: "🔎", href: "https://airesumeanalyzer.krishaiworks.com" },
  { name: "AI Cover Letter Generator", description: "Create tailored cover letters for different job applications and professional opportunities.", category: "AI", icon: "📨", href: "https://aicoverlettergenerator.krishaiworks.com" },
  { name: "AI YouTube Title & Description Generator", description: "Generate title and description ideas for YouTube videos and improve the presentation of your content.", category: "AI", icon: "🎬", href: "https://aiyoutubetitledescriptiongenerator.krishaiworks.com" },
  { name: "AI Instagram Caption Generator", description: "Create caption ideas for Instagram posts, reels and different content styles.", category: "AI", icon: "📸", href: "https://aiinstagramcaptiongenerator.krishaiworks.com" },
  { name: "AI LinkedIn Post Generator", description: "Create professional LinkedIn post ideas for sharing knowledge, updates and career content.", category: "AI", icon: "💼", href: "https://ailinkedinpostgenerator.krishaiworks.com" },
  { name: "AI Blog Generator", description: "Create structured first drafts and content ideas when starting a blog or long-form article.", category: "AI", icon: "✍️", href: "https://aibloggenerator.krishaiworks.com" },
  { name: "AI Subtitle Generator", description: "Create subtitles for video content and make spoken content easier to follow.", category: "AI", icon: "💬", href: "https://aisubtitlegenerator.krishaiworks.com" },
  { name: "AI Email Reply Generator", description: "Generate useful reply ideas for incoming emails and everyday professional communication.", category: "AI", icon: "↩️", href: "https://aiemailreplyngenerator.krishaiworks.com" },
  { name: "AI Text Humanizer", description: "Rewrite text to make it sound more natural, readable and suitable for human communication.", category: "AI", icon: "🧠", href: "https://aitexthumanizer.krishaiworks.com" },
  { name: "AI Grammar & Writing Fixer", description: "Improve grammar, sentence clarity and overall writing quality.", category: "AI", icon: "✓", href: "https://aigrammarwritingfixer.krishaiworks.com" },
  { name: "Image Resizer & Compressor", description: "Resize images and reduce their file size when preparing images for websites or sharing.", category: "Utility", icon: "🖼️", href: "https://imageresizercompressor.krishaiworks.com" },
  { name: "PDF Compressor", description: "Reduce PDF file size when you need a smaller document for uploading, sharing or storage.", category: "Utility", icon: "🗜️", href: "https://pdfcompressor.krishaiworks.com" },
  { name: "PDF Merger & Splitter", description: "Combine multiple PDF files or split a document into smaller sections.", category: "Utility", icon: "📚", href: "https://pdfmergersplitter.krishaiworks.com" },
  { name: "Image to PDF", description: "Convert images into PDF documents for easier sharing, submission and organization.", category: "Utility", icon: "📷", href: "https://imagetopdfconverter.krishaiworks.com" },
  { name: "QR Code Generator & Scanner", description: "Create QR codes and scan QR information for everyday digital use.", category: "Utility", icon: "▦", href: "https://qrcodegeneratorscanner.krishaiworks.com" },
  { name: "Password Generator", description: "Generate strong random passwords when creating accounts or updating credentials.", category: "Utility", icon: "🔐", href: "https://passwordgenerator.krishaiworks.com" },
  { name: "ZIP File Creator", description: "Package multiple files into a ZIP archive for easier storage and sharing.", category: "Utility", icon: "🗃️", href: "https://zipfilecreator.krishaiworks.com" },
  { name: "JSON Formatter & Validator", description: "Format JSON into a readable structure and identify common JSON formatting problems.", category: "Utility", icon: "{ }", href: "https://jsonformattervalidator.krishaiworks.com" },
  { name: "Unit Converter", description: "Convert between common measurement units quickly without installing software.", category: "Utility", icon: "↔️", href: "https://unitconverter.krishaiworks.com" },
  { name: "Base64 Encoder & Decoder", description: "Encode text into Base64 or decode Base64 data when working with common technical workflows.", category: "Utility", icon: "64", href: "https://base64encoderdecoder.krishaiworks.com" },
  { name: "Word Counter & Reading Time", description: "Count words and characters and estimate reading time for written content.", category: "Utility", icon: "🔢", href: "https://wordcounterreadingtime.krishaiworks.com" },
  { name: "Markdown ↔ HTML Converter", description: "Convert Markdown content to HTML and work between the two formats more easily.", category: "Utility", icon: "</>", href: "https://markdownhtmlconverter.krishaiworks.com" },
  { name: "Timestamp Converter", description: "Convert Unix timestamps and human-readable dates when working with time-based data.", category: "Utility", icon: "🕐", href: "https://timestampconverter.krishaiworks.com" },
];

const commonlyUsedNames = [
  "PDF AI Summarizer",
  "Smart Note AI",
  "YouTube Video AI Summarizer",
  "AI Email Writer",
  "AI Resume Generator",
  "AI Study Assistant",
];

const services = [
  { icon: "⚙️", title: "AI Automations", description: "Automate repetitive business workflows using AI, APIs and modern automation tools." },
  { icon: "💬", title: "AI Chatbots", description: "Build customer-support, FAQ and lead-generation chatbots around a specific business workflow." },
  { icon: "🌐", title: "Website Building", description: "Create modern responsive websites and useful web applications around a clear purpose." },
  { icon: "📈", title: "Lead Generation", description: "Build practical systems for collecting, organizing and notifying businesses about new leads." },
];

const faqs = [
  { question: "What is KrishAIWorks?", answer: "KrishAIWorks is a collection of practical AI-powered, productivity and utility tools along with custom digital solutions. The goal is to make common digital tasks easier through focused tools rather than complicated software." },
  { question: "Who can use KrishAIWorks?", answer: "The tools are designed for a broad range of users including students, job seekers, creators, professionals and small businesses. Different tools solve different problems, so users can choose only what is relevant to their current task." },
  { question: "Are the tools useful for students?", answer: "Yes. Students can use tools such as the PDF AI Summarizer, Smart Note AI, AI Study Assistant, Word Counter and other utilities for studying, organizing information and preparing written work." },
  { question: "Can professionals use these tools?", answer: "Yes. Tools such as AI Email Writer, AI Resume Generator, AI Resume Analyzer, AI Cover Letter Generator and AI LinkedIn Post Generator are designed around common professional and career-related tasks." },
  { question: "Do I need technical knowledge?", answer: "No. The tools are designed around simple browser-based interfaces so that users can focus on the task instead of learning complicated technical workflows." },
  { question: "Are the utility tools only for developers?", answer: "No. Utilities such as PDF Compressor, Image to PDF, QR Code Generator, Password Generator, Unit Converter and Word Counter can be useful for everyday personal, academic and professional tasks." },
  { question: "Can I use AI-generated results without checking them?", answer: "AI can make mistakes or produce incomplete information. Generated content should be reviewed by the user, especially when it involves academic work, professional documents, important decisions or factual information." },
  { question: "Does KrishAIWorks provide custom AI solutions?", answer: "Yes. KrishAIWorks also works on custom AI chatbots, automation systems, websites, lead-generation workflows and other digital products based on a specific requirement." },
];

/* ===================== NAYA DATA: PORTFOLIO + PRICING ===================== */

const WA = "919015321788";
const wa = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

type Project = {
  name: string;
  type: string;
  desc: string;
  url: string;
  img?: string;
  tags: string[];
  accent: string; // sirf image na ho tab typographic card ke liye
};

const projects: Project[] = [
  {
    name: "The Aurelia Table",
    type: "Luxury Fine Dining",
    desc: "Black-and-gold fine-dining site with a filterable menu, reservations and a table booking form.",
    url: "https://the-aurelia-table.vercel.app/",
    img: "/portfolio/aurelia-table.jpg",
    tags: ["Restaurant", "Reservations", "Menu"],
    accent: "from-[#34291F] to-[#171512]",
  },
  {
    name: "IronVault Elite Fitness",
    type: "Gym & Fitness",
    desc: "High-energy gym website with programs, trainers, membership plans and a join form.",
    url: "https://ironvault-elite-fitness.vercel.app",
    img: "/portfolio/ironvault.jpg",
    tags: ["Fitness", "Memberships", "Lead form"],
    accent: "from-red-900 to-black",
  },
  {
    name: "Aurelia Dental Studio",
    type: "Dental Clinic",
    desc: "Calm, trustworthy clinic site with treatments, doctor profiles and appointment booking.",
    url: "https://aurelia-dental-studio-omega.vercel.app",
    img: "/portfolio/aurelia-dental.jpg",
    tags: ["Healthcare", "Appointments", "WhatsApp"],
    accent: "from-teal-900 to-slate-950",
  },
  {
    name: "NorthStar Institute",
    type: "Coaching Institute",
    desc: "Coaching institute website with courses, faculty, results and a free demo class enquiry.",
    url: "https://northstar-institute-kappa.vercel.app/",
    img: "/portfolio/northstar.jpg",
    tags: ["Education", "Courses", "Enquiry"],
    accent: "from-blue-900 to-slate-950",
  },
  {
    name: "The EBR Cafe",
    type: "Cafe & Kitchen",
    desc: "Warm, friendly cafe site with menu highlights, timings, location and quick contact.",
    url: "https://the-ebr-cafe.vercel.app/",
    img: "/portfolio/ebr.jpg",
    tags: ["Cafe", "Menu", "Local business"],
    accent: "from-amber-700 to-stone-950",
  },
  {
    name: "Wood Street Cafe",
    type: "Cafe",
    desc: "Cosy cafe website built to showcase the menu, ambience and make visiting easy.",
    url: "https://wood-street-cafe-sepia.vercel.app",
    tags: ["Cafe", "Menu", "Local business"],
    accent: "from-[#6b4423] to-[#1c120a]",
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
  icon: string;
};

const plans: Plan[] = [
  {
    name: "Website",
    price: "4,999",
    tagline: "A clean, fast business website that gets you online.",
    features: ["Modern responsive design", "Up to 5 sections / pages", "WhatsApp & call buttons", "Contact enquiry form", "Basic SEO setup"],
    cta: "Get a Website",
    msg: "Hi KrishAIWorks, I want the Website package (₹4,999).",
    icon: "🌐",
  },
  {
    name: "Premium Website",
    price: "7,999",
    tagline: "A premium, animated site designed to impress and convert.",
    features: ["Custom premium design", "Smooth animations & hero video", "Menu / services / gallery sections", "Booking or lead form with notifications", "Advanced SEO & fast loading"],
    cta: "Get Premium",
    msg: "Hi KrishAIWorks, I want the Premium Website package (₹7,999).",
    highlight: true,
    icon: "💎",
  },
  {
    name: "AI Chatbot",
    price: "1,299",
    tagline: "A chatbot that answers customers and collects leads 24/7.",
    features: ["FAQ and customer-support flow", "Lead capture questions", "Custom branding & colours", "Added to your website"],
    cta: "Get a Chatbot",
    msg: "Hi KrishAIWorks, I want an AI chatbot (₹1,299).",
    icon: "💬",
  },
  {
    name: "Integrations",
    price: "1,999",
    tagline: "Connect your business to the apps you already use.",
    features: ["WhatsApp integration", "Gmail notifications", "Telegram alerts", "Form → sheet / inbox automation"],
    cta: "Get Integrations",
    msg: "Hi KrishAIWorks, I want WhatsApp / Gmail / Telegram integrations (₹1,999).",
    icon: "🔗",
  },
];

const steps = [
  { n: "01", title: "Discuss", text: "Tell me about your business, customers and what the site or bot should achieve." },
  { n: "02", title: "Design", text: "I plan the sections, colours and content, then share a design direction." },
  { n: "03", title: "Build", text: "Fast, responsive build with animations, forms and the integrations you need." },
  { n: "04", title: "Launch", text: "Final checks, going live and a walkthrough so you know how everything works." },
];

const ticker = [
  "Premium Websites",
  "AI Chatbots",
  "WhatsApp Integration",
  "Gmail & Telegram Automation",
  "Lead Generation",
  "29 Practical Tools",
];

/* ===================== COMPONENTS ===================== */

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-white/[0.07] bg-[#111113] p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/[0.08]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] text-xl transition group-hover:border-orange-500/40 group-hover:bg-orange-500/10">
          {tool.icon}
        </div>
        <span className="text-zinc-600 transition group-hover:text-orange-400">↗</span>
      </div>
      <h3 className="mt-5 text-sm font-bold text-white transition group-hover:text-orange-300">{tool.name}</h3>
      <p className="mt-2 flex-1 text-xs leading-6 text-zinc-500">{tool.description}</p>
      <div className="mt-5 text-xs font-semibold text-orange-400 transition group-hover:text-orange-300">Open tool →</div>
    </a>
  );
}

function Heading({
  kicker,
  children,
  sub,
  center = false,
}: {
  kicker: string;
  children: React.ReactNode;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div data-reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">{kicker}</p>
      <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
        {children}
      </h2>
      {sub && <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">{sub}</p>}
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
        <span key={i} className="hw mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom last:mr-0">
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

const NAV: [string, string][] = [
  ["Portfolio", "#portfolio"],
  ["Services", "#services"],
  ["Process", "#process"],
  ["Tools", "#tools"],
  ["FAQ", "#faq"],
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [showCommonlyUsed, setShowCommonlyUsed] = useState(true);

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

  const commonlyUsedTools = tools.filter((tool) => commonlyUsedNames.includes(tool.name));

  // search likhne par saare 29 tools mein dhundhta hai, nahi to Commonly Used dikhata hai
  const filteredTools = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return commonlyUsedTools;
    return tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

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
                <p className="text-[9px] font-medium tracking-wide text-zinc-500 sm:text-[10px]">AI Solutions That Work</p>
              </div>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {NAV.map(([l, h]) => (
                <a key={h} href={h} className="rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.05] hover:text-orange-400">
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

      {/* ========================= HERO (loop video) ========================= */}
      <section id="home" className="hero-bg relative flex min-h-[100svh] items-center overflow-hidden">
        <video
          className="hero-video absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/poster.jpg"
          data-autopause
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-[#0A0A0B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-5 pb-20 pt-36 sm:px-8">
          <div className="hero-fade inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-semibold text-orange-200 backdrop-blur-xl" style={{ "--d": "1.3s" } as React.CSSProperties}>
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-lg shadow-orange-500/70" />
            Websites · AI Chatbots · Automation · Tools
          </div>

          <h1 className="mt-7 max-w-5xl font-[family-name:var(--font-display)] text-[length:clamp(2.8rem,8.5vw,7rem)] font-bold leading-[1] tracking-[-0.03em] text-white">
            <span className="block"><Words text="Build faster." start={1.4} /></span>
            <span className="block"><Words text="Work smarter." start={1.75} hl /></span>
          </h1>

          <p className="hero-fade mt-7 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg" style={{ "--d": "2.3s" } as React.CSSProperties}>
            I build premium websites, AI chatbots and WhatsApp, Gmail and Telegram integrations that help businesses
            get more customers, plus 29 practical AI and utility tools for everyday work.
          </p>

          <div className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--d": "2.5s" } as React.CSSProperties}>
            <button
              onClick={() => scrollTo("portfolio")}
              data-magnetic
              className="h-13 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-sm font-bold text-black shadow-xl shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-orange-500/40 active:scale-95"
            >
              See my work →
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="rounded-xl border border-white/15 bg-white/[0.05] px-8 py-4 text-sm font-bold text-white backdrop-blur-xl transition hover:border-orange-500/50 hover:bg-white/[0.09] active:scale-95"
            >
              Start a project
            </button>
            <button
              onClick={() => scrollTo("tools")}
              className="px-4 py-4 text-sm font-semibold text-zinc-400 transition hover:text-orange-400"
            >
              Explore tools ↓
            </button>
          </div>

          <div className="hero-fade mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4" style={{ "--d": "2.8s" } as React.CSSProperties}>
            {[
              [6, "", "Websites Built"],
              [29, "", "Tools"],
              [16, "", "AI Tools"],
              [4999, "", "Websites from (₹)"],
            ].map(([n, s, l]) => (
              <div key={String(l)} className="rounded-2xl border border-white/10 bg-black/40 px-4 py-5 backdrop-blur-xl">
                <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
                  <span data-count={n} data-suffix={s}>{String(n)}</span>
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= TICKER ========================= */}
      <div className="relative z-10 overflow-hidden border-y border-orange-500/30 bg-orange-500 py-3.5" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.2em] text-black">
              {t}
              <span className="text-black/50">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ========================= ABOUT ========================= */}
      <section id="about" className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-8 px-5 py-24 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div data-reveal className="rounded-3xl border border-white/[0.08] bg-[#111113] p-7 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">About KrishAIWorks</p>
            <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl">
              Practical technology for <Hl>everyday work.</Hl>
            </h2>
            <div className="mt-6 space-y-5 text-sm leading-7 text-zinc-400">
              <p>
                KrishAIWorks is a growing collection of practical AI-powered, productivity and utility tools created
                around real everyday tasks. The focus is on making useful technology easier to access without forcing
                users through complicated workflows.
              </p>
              <p>
                The platform brings together tools for students, creators, professionals, job seekers and businesses.
                Depending on the task, a user can summarize a document, organize information, write an email, prepare a
                resume, work with content or use a simple browser utility.
              </p>
              <p>
                KrishAIWorks also builds custom digital solutions such as AI chatbots, business automations, websites
                and lead-generation systems. These projects are approached around the actual workflow or problem rather
                than adding technology simply for the sake of it.
              </p>
            </div>
          </div>

          <div data-reveal style={{ "--d": "0.1s" } as React.CSSProperties} className="rounded-3xl border border-orange-500/25 bg-gradient-to-br from-orange-500/[0.12] via-[#111113] to-[#111113] p-7 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-xl">✨</div>
            <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-bold">What can you do here?</h3>
            <div className="mt-6 space-y-3">
              {[
                "Get a premium website for your business",
                "Add an AI chatbot that answers customers",
                "Connect WhatsApp, Gmail and Telegram",
                "Summarize documents and long-form content",
                "Create and review professional resumes",
                "Work with PDFs, images, text and data",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm leading-6 text-zinc-400">
                  <span className="mt-1 text-orange-500">▸</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================= PORTFOLIO ========================= */}
      <section id="portfolio" className="relative z-10 scroll-mt-8 border-y border-white/[0.06] bg-[#0E0E10]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Heading kicker="Portfolio" sub="Real, live websites built for different kinds of businesses. Open any of them and see how they look and feel.">
            Websites that <Hl>look premium</Hl> and work hard.
          </Heading>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                style={{ "--d": `${(i % 3) * 0.1}s` } as React.CSSProperties}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111113] transition duration-500 hover:-translate-y-2 hover:border-orange-500/50 hover:shadow-[0_25px_60px_-25px_rgba(249,115,22,0.45)]"
              >
                <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-black/40 px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="ml-3 truncate text-[10px] text-zinc-600">{p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  {p.img ? (
                    <img src={p.img} alt={`${p.name} website preview`} loading="lazy" className="zoom absolute inset-0 h-full w-full object-cover object-top" />
                  ) : (
                    <div className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${p.accent} text-center`}>
                      <p className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight">{p.name}</p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">{p.type}</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111113]/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-4 right-4 translate-y-3 rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-black opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    Visit live site ↗
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-500">{p.type}</p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold transition group-hover:text-orange-300">{p.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-zinc-500">{p.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-zinc-400">{t}</span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= SERVICES & PRICING ========================= */}
      <section id="services" className="relative z-10 mx-auto max-w-7xl scroll-mt-8 px-5 py-24 sm:px-8">
        <Heading center kicker="Services & Pricing" sub="Simple, transparent starting prices. Tell me what you need and I will suggest the right package.">
          Pick a package. <Hl>Launch fast.</Hl>
        </Heading>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((pl, i) => (
            <article
              key={pl.name}
              data-reveal
              style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
              className={`relative flex flex-col rounded-3xl border p-7 transition duration-500 hover:-translate-y-2 ${
                pl.highlight
                  ? "border-orange-500 bg-gradient-to-b from-orange-500/[0.14] to-[#111113] shadow-[0_25px_70px_-30px_rgba(249,115,22,0.6)]"
                  : "border-white/[0.08] bg-[#111113] hover:border-orange-500/40"
              }`}
            >
              {pl.highlight && (
                <span className="absolute -top-3 left-6 rounded-full bg-orange-500 px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-black">
                  Most popular
                </span>
              )}
              <div className="text-3xl">{pl.icon}</div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold">{pl.name}</h3>
              <p className="mt-2 min-h-[3.5rem] text-sm leading-6 text-zinc-500">{pl.tagline}</p>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">Starting at</p>
              <p className="font-[family-name:var(--font-display)] text-5xl font-bold text-white">
                <span className="mr-1 align-top text-2xl text-orange-500">₹</span>
                {pl.price}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {pl.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-zinc-400">
                    <span className="mt-0.5 text-orange-500">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={wa(pl.msg)}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                className={`mt-8 block rounded-xl px-5 py-3.5 text-center text-sm font-bold transition active:scale-95 ${
                  pl.highlight
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-black shadow-lg shadow-orange-500/25 hover:shadow-orange-500/45"
                    : "border border-white/15 bg-white/[0.04] text-white hover:border-orange-500/50 hover:bg-orange-500/10"
                }`}
              >
                {pl.cta} →
              </a>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600">
          Prices are starting prices. The final quote depends on pages, features and content.
        </p>

        {/* Custom digital solutions */}
        <div className="mt-16">
          <div data-reveal className="mb-8 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">Custom Digital Solutions</p>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold sm:text-4xl">Need something beyond a ready package?</h3>
            <p className="mt-4 text-sm leading-7 text-zinc-500">
              The right solution depends on the workflow, users and business problem, so projects are discussed before
              deciding what should actually be built.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.filter((sv) => ["AI Automations", "Lead Generation"].includes(sv.title)).map((service, i) => (
              <article
                key={service.title}
                data-reveal
                style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
                className="rounded-3xl border border-white/[0.08] bg-[#111113] p-6 transition hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div className="text-2xl">{service.icon}</div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">{service.description}</p>
                <a href={wa(`Hi KrishAIWorks, I need a custom quote for ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-xs font-bold text-orange-400 transition hover:text-orange-300">Get a custom quote →</a>
              </article>
            ))}
          </div>
          <div data-reveal className="mt-6 rounded-3xl border border-orange-500/25 bg-gradient-to-r from-orange-500/[0.1] via-[#111113] to-[#111113] p-7">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">A custom project starts with the problem.</h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-500">
              Describe what currently takes too much time, what information needs to move between systems, who will use
              the solution and what result you want. That makes it easier to decide whether a chatbot, automation,
              website, dashboard or another approach is right.
            </p>
          </div>
        </div>
      </section>

      {/* ========================= PROCESS ========================= */}
      <section id="process" className="relative z-10 scroll-mt-8 border-y border-white/[0.06] bg-[#0E0E10]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Heading center kicker="How I work" sub="A simple four-step process from first message to a live, working product.">
            From idea to <Hl>live</Hl> in four steps.
          </Heading>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <article
                key={s.n}
                data-reveal
                style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
                className="group rounded-3xl border border-white/[0.08] bg-[#111113] p-7 transition duration-500 hover:-translate-y-1 hover:border-orange-500/40"
              >
                <span className="font-[family-name:var(--font-display)] text-6xl font-bold text-orange-500/30 transition group-hover:text-orange-500">{s.n}</span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= TOOLS ========================= */}
      <section id="tools" className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-8 px-5 py-24 sm:px-8">
        <Heading center kicker="Explore Tools" sub="Choose an AI tool for a specific task, use a browser utility for a quick operation, or explore the complete tool directory.">
          Useful tools, <Hl>all in one place.</Hl>
        </Heading>

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111113] transition focus-within:border-orange-500/50">
            <div className="relative flex items-center">
              <span className="pointer-events-none pl-5 text-xl text-zinc-500">⌕</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tools..."
                aria-label="Search KrishAIWorks tools"
                className="h-14 w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-zinc-600"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="mr-3 rounded-lg px-3 py-2 text-xs text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-zinc-600">
            <span>Search by tool name or what you want to accomplish.</span>
            {search && <span className="text-orange-400">Searching for “{search}”</span>}
          </div>
        </div>

        <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
          <a
            href="/tools"
            className="group rounded-2xl border border-white/[0.08] bg-[#111113] p-5 text-left transition hover:-translate-y-0.5 hover:border-orange-500/40 hover:bg-orange-500/[0.05]"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-lg">✦</div>
              <span className="text-zinc-600 transition group-hover:text-orange-400">→</span>
            </div>
            <h3 className="mt-5 font-[family-name:var(--font-display)] text-base font-bold text-white">All Tools</h3>
            <p className="mt-2 text-xs leading-6 text-zinc-500">Explore the complete KrishAIWorks collection of AI tools and practical utilities.</p>
          </a>

          <button
            onClick={() => setShowCommonlyUsed(true)}
            className={`group rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 ${
              showCommonlyUsed ? "border-orange-500/40 bg-orange-500/[0.07]" : "border-white/[0.08] bg-[#111113]"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-lg">⚡</div>
              <span className="text-zinc-600 transition group-hover:text-amber-300">↓</span>
            </div>
            <h3 className="mt-5 font-[family-name:var(--font-display)] text-base font-bold text-white">Commonly Used</h3>
            <p className="mt-2 text-xs leading-6 text-zinc-500">Quickly access a selection of tools for common everyday tasks.</p>
          </button>
        </div>

        {(showCommonlyUsed || search) && (
          <div className="mt-10 rounded-3xl border border-white/[0.08] bg-[#0E0E10] p-5 sm:p-7">
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-lg">⚡</div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {search ? "Search results" : "Commonly Used Tools"}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600">
                    {search ? "Matching tools from the full collection." : "A quick selection of practical tools to get started."}
                  </p>
                </div>
              </div>
              <span className="w-fit rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-orange-300">
                {filteredTools.length} {filteredTools.length === 1 ? "Tool" : "Tools"}
              </span>
            </div>

            {filteredTools.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTools.map((tool) => (
                  <ToolCard key={tool.name} tool={tool} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-12 text-center">
                <div className="text-3xl">⌕</div>
                <h3 className="mt-4 text-base font-semibold text-white">No tool found</h3>
                <p className="mt-2 text-sm text-zinc-600">Try another search term or open the complete tool directory.</p>
                <a href="/tools" className="mt-5 inline-flex rounded-xl bg-orange-500/10 px-5 py-2.5 text-xs font-bold text-orange-300 transition hover:bg-orange-500/20">
                  Explore All Tools →
                </a>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ========================= AI TOOLS EXPLAINED ========================= */}
      <section className="relative z-10 border-y border-white/[0.06] bg-[#0E0E10]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Heading kicker="AI Tools" sub="AI becomes more useful when it is connected to a clear task. Instead of one general-purpose tool for everything, KrishAIWorks provides focused tools for writing, studying, careers and content workflows.">
            AI tools built around <Hl>specific tasks.</Hl>
          </Heading>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🎓", title: "Study & Learning", text: "Students can work with notes, PDFs and study material, summarize information and get assistance while revising difficult topics." },
              { icon: "💼", title: "Career & Jobs", text: "Job seekers can prepare resumes, analyze existing resumes, create cover letters and improve professional communication." },
              { icon: "✍️", title: "Writing & Communication", text: "Use focused tools for emails, replies, grammar improvements and other everyday writing tasks." },
              { icon: "🎥", title: "Creators", text: "Creators can generate content ideas, captions, YouTube titles, descriptions and subtitles as starting points for their workflow." },
              { icon: "📚", title: "Information", text: "Long documents and other information-heavy material can be easier to understand when the right summarization workflow is used." },
              { icon: "🧩", title: "Everyday Productivity", text: "Small focused tools can remove repetitive steps and help users spend less time on simple digital operations." },
            ].map((item, i) => (
              <article
                key={item.title}
                data-reveal
                style={{ "--d": `${(i % 3) * 0.08}s` } as React.CSSProperties}
                className="rounded-3xl border border-white/[0.08] bg-[#111113] p-6 transition hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-xl">{item.icon}</div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= HOW IT WORKS (TOOLS) ========================= */}
      <section id="how" className="relative z-10 scroll-mt-8">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Heading center kicker="How the tools work" sub="The easiest way to use the collection is to identify what you actually need to accomplish and then choose the smallest tool that solves that problem.">
            Start with the task, <Hl>not the technology.</Hl>
          </Heading>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { title: "Identify the task", text: "Decide what you are trying to accomplish. For example, summarize a PDF, improve an email, create a resume or convert a file." },
              { title: "Choose the right tool", text: "Use the search above or open the complete tools directory. Focused tools are easier to use when their purpose matches your task." },
              { title: "Review the result", text: "Use the output as a starting point and check important information before relying on it for academic, professional or business decisions." },
            ].map((step, i) => (
              <article key={step.title} data-reveal style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className="rounded-3xl border border-white/[0.08] bg-[#111113] p-7">
                <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-orange-500">0{i + 1}</span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">{step.text}</p>
              </article>
            ))}
          </div>

          <div data-reveal className="mx-auto mt-8 max-w-4xl rounded-3xl border border-amber-400/20 bg-amber-400/[0.04] p-6">
            <p className="text-sm leading-7 text-zinc-400">
              <span className="font-bold text-amber-300">Important:</span> AI-generated information can contain errors,
              omissions or incorrect assumptions. Always review generated results before using them for important
              academic, professional, financial, legal, medical or business decisions.
            </p>
          </div>
        </div>
      </section>

      {/* ========================= USE CASES ========================= */}
      <section className="relative z-10 border-y border-white/[0.06] bg-[#0E0E10]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Heading kicker="Everyday Use Cases" sub="The collection is intentionally broad because people use digital tools differently. A student may need help understanding a PDF, while a creator may need a caption or a professional may need to prepare a resume.">
            Built for different <Hl>kinds of work.</Hl>
          </Heading>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              { icon: "🎓", title: "For Students", text: "Use study-focused tools to organize notes, understand long documents, revise information and simplify repetitive academic tasks. The tools are designed to assist learning, not replace the student's own understanding.", links: ["Smart Note AI", "PDF AI Summarizer", "AI Study Assistant", "Word Counter & Reading Time"] },
              { icon: "💼", title: "For Job Seekers", text: "Preparing an application often requires several separate tasks. Resume, cover-letter and professional-writing tools can help create a stronger starting point that the user can then personalize.", links: ["AI Resume Generator", "AI Resume Analyzer", "AI Cover Letter Generator", "AI LinkedIn Post Generator"] },
              { icon: "🎨", title: "For Creators", text: "Content creation involves research, writing, editing and presentation. Focused AI tools can help generate starting ideas and reduce repetitive parts of the workflow.", links: ["AI Instagram Caption Generator", "AI YouTube Title & Description Generator", "AI Blog Generator", "AI Subtitle Generator"] },
              { icon: "🏢", title: "For Professionals & Businesses", text: "Professionals can use tools for communication and productivity, while businesses can request custom chatbots, automations, websites and lead-generation workflows.", links: ["AI Email Writer", "AI Email Reply Generator", "AI Grammar & Writing Fixer", "Custom AI Solutions"] },
            ].map((useCase, i) => (
              <article key={useCase.title} data-reveal style={{ "--d": `${(i % 2) * 0.1}s` } as React.CSSProperties} className="rounded-3xl border border-white/[0.08] bg-[#111113] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-xl">{useCase.icon}</div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold">{useCase.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">{useCase.text}</p>
                <div className="mt-6 space-y-2">
                  {useCase.links.map((link) => (
                    <div key={link} className="flex items-center gap-2 text-xs text-zinc-500">
                      <span className="text-orange-500">▸</span>
                      <span>{link}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= PRACTICAL GUIDANCE ========================= */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Heading center kicker="Practical Guidance" sub="A tool is only useful when it fits the workflow around it. These simple principles can help you use AI and digital utilities more effectively.">
          Get more value <Hl>from the tools.</Hl>
        </Heading>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Use specific inputs", text: "For AI tools, clearer context generally produces more useful results. Include the relevant goal, audience, format and important details when the interface allows it." },
            { title: "Treat AI output as a draft", text: "AI-generated text can be useful as a starting point, but it should still be edited for accuracy, tone, context and personal experience." },
            { title: "Choose simple tools when possible", text: "If a task only requires a conversion, calculation or formatting operation, a focused utility may be more appropriate than an AI workflow." },
            { title: "Protect sensitive information", text: "Before uploading information to any online service, consider whether the material contains passwords, confidential business information, private documents or other sensitive data." },
            { title: "Check important information", text: "Summaries can omit details and generated answers can contain mistakes. Verify information when accuracy matters." },
            { title: "Build a repeatable workflow", text: "If you regularly perform the same sequence of tasks, combining focused tools with a consistent workflow can save more time than using a tool only once." },
          ].map((guide, i) => (
            <article key={guide.title} data-reveal style={{ "--d": `${(i % 3) * 0.08}s` } as React.CSSProperties} className="rounded-3xl border border-white/[0.08] bg-[#111113] p-6 transition hover:border-orange-500/30">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">{guide.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-500">{guide.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ========================= PRIVACY / RESPONSIBLE USE ========================= */}
      <section className="relative z-10 border-y border-white/[0.06] bg-[#0E0E10]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div data-reveal className="rounded-3xl border border-white/[0.08] bg-[#111113] p-7">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">Privacy & Data Awareness</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold">Think about the information you upload.</h2>
              <p className="mt-5 text-sm leading-7 text-zinc-500">
                Online tools can involve processing information in a browser, through a server or through third-party
                services depending on how an individual tool works. Users should avoid uploading sensitive information
                unless they understand the relevant privacy implications.
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-500">
                KrishAIWorks provides a{" "}
                <a href="https://krishaiworks.com/privacy-policy" className="text-orange-400 hover:text-orange-300">Privacy Policy</a>{" "}
                explaining the platform&apos;s general approach to information, analytics, advertising and third-party services.
              </p>
            </div>
            <div data-reveal style={{ "--d": "0.1s" } as React.CSSProperties} className="rounded-3xl border border-white/[0.08] bg-[#111113] p-7">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">Responsible AI Use</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold">Technology should assist judgment.</h2>
              <p className="mt-5 text-sm leading-7 text-zinc-500">
                AI tools are useful for drafting, organizing, summarizing and exploring ideas, but they do not guarantee
                that every output is accurate or appropriate. Users remain responsible for reviewing and deciding how
                generated content is used.
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-500">
                For important decisions or sensitive areas, use appropriate professional or authoritative sources rather
                than relying only on an AI-generated result.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= FAQ ========================= */}
      <section id="faq" className="relative z-10 mx-auto max-w-4xl scroll-mt-8 px-5 py-24 sm:px-8">
        <Heading center kicker="FAQ" sub="A few practical answers about the tools, AI-generated content and custom solutions available through KrishAIWorks.">
          Questions, <Hl>answered.</Hl>
        </Heading>
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-white/10 bg-[#111113] p-5 transition open:border-orange-500/40">
              <summary className="cursor-pointer list-none font-semibold text-white [&::-webkit-details-marker]:hidden">
                <div className="flex items-center justify-between gap-5">
                  <span>{faq.question}</span>
                  <span className="text-xl text-orange-500 transition group-open:rotate-45">+</span>
                </div>
              </summary>
              <p className="faq-a mt-4 text-sm leading-7 text-zinc-500">{faq.answer}</p>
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
                  <p className="text-[10px] text-zinc-600">AI Solutions That Work</p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-6 text-zinc-600">
                Premium websites, chatbots, integrations, practical AI tools and custom digital solutions.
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

/* hero */
.hero-bg{background:#0A0A0B url(/videos/poster.jpg) center/cover no-repeat}
.hero-video{animation:vidIn 1.6s ease 1s both}
@keyframes vidIn{from{opacity:0;transform:scale(1.12)}to{opacity:1;transform:scale(1)}}
.hw-in{transform:translateY(115%);animation:wordUp .9s cubic-bezier(.2,.8,.2,1) calc(var(--d,0s)) forwards}
@keyframes wordUp{to{transform:translateY(0)}}
.hero-fade{opacity:0;animation:fadeUp .9s ease var(--d,0s) forwards}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}

/* header */
#site-header{transition:transform .4s}
.hdr{padding-top:1rem;transition:padding .4s}
#site-header[data-compact="true"] .hdr{padding-top:.5rem}
.menu[open] summary{background:rgba(249,115,22,.2)}

/* ticker */
.marquee{animation:marq 32s linear infinite}
@keyframes marq{to{transform:translateX(-50%)}}

/* scroll reveal (sirf JS chalne par hide hota hai) */
.fx [data-reveal]{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--d,0s),transform .9s cubic-bezier(.2,.7,.2,1) var(--d,0s)}
.fx [data-reveal].in{opacity:1;transform:none}

/* image hover zoom */
.zoom{transition:transform .9s cubic-bezier(.2,.7,.2,1)}
.group:hover .zoom{transform:scale(1.06)}

/* faq */
.faq-a{animation:faqIn .45s ease}
@keyframes faqIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}

/* accessibility */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  .pre{display:none}
  .hw-in{transform:none}.hero-fade{opacity:1}
  .hero-video{display:none}
  .marquee{animation:none}
}
`;