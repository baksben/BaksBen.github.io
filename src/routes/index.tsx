import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import portrait from "@/assets/benjamin-portrait.png";
import { Button } from "@/components/ui/button";


const AVATAR = portrait;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Benjamin Bakwenye — Data Scientist" },
      { name: "description", content: "Data scientist in Barcelona building AI and machine learning tools." },
      { property: "og:title", content: "Benjamin Bakwenye — Data Scientist" },
      { property: "og:description", content: "Data scientist in Barcelona building AI and machine learning tools." },
    ],
  }),
  component: Index,
});

const ROLES = ["Data Scientist", "Machine Learning Specialist", "Generative AI", "LLM Specialist", "Machine Learning Engineer"];
const LINKS = [
  { label: "GitHub", href: "https://github.com/baksben" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/benbaks/" },
];
const PROJECTS = [
  { name: "MultimodalMe", lang: "Python", href: "https://github.com/BaksBen/MultimodalMe", desc: "A local, privacy-first AI chat app for text, voice, images and PDFs, with live transcription, PDF Q&A, image analysis and memory." },
  { name: "ChurnSeg-Insight", lang: "Jupyter Notebook", href: "https://github.com/BaksBen/ChurnSeg-Insight", desc: "An end-to-end machine learning workflow for customer analytics: churn prediction and segmentation." },
  { name: "ECG_hunter", lang: "Python", href: "https://github.com/BaksBen/ECG_hunter", desc: "Signal processing and machine learning on electrocardiogram data." },
  { name: "Family_budget", lang: "Python", href: "https://github.com/BaksBen/Family_budget", desc: "A family budget builder with forecasting of future spending and an LLM powered Menu planner for the week with diet control." },
  { name: "Google-maps-data-scraper", lang: "Python", href: "https://github.com/BaksBen/Google-maps-data-scraper", desc: "A scraper that collects business listings from Google Maps into clean datasets." },
  { name: "beginner_master_rl", lang: "Python", href: "https://github.com/BaksBen/beginner_master_rl", desc: "Reinforcement learning from the basics to advanced methods." },
];
const SKILLS = ["Data Science & Machine Learning", "Generative AI & LLMs", "Neural Networks", "Customer Analytics", "Web Scraping & Data Pipelines", "Python & Jupyter", "Streamlit Apps", "Azure", "SQL", "Git & GitHub",];
const STEPS = [
  ["Understand the problem", "Start from the question that needs to be answered."],
  ["Collect & clean data", "Scraping, pipelines and tidy datasets."],
  ["Model & experiment", "Machine learning, deep learning and applying LLMs to task."],
  ["Ship it", "Apps and dashboards people can actually use."],
];

const EXPERIENCE = [
  {
    period: "2017 — 2022",
    role: "Mechanical Engineer Designer",
    org: "Helyx Technologies",
    desc: "Designed 3D models, manufacturing drawings and oil-separation tank prototypes. Raised productivity by 8% and added $150K in revenue in the first year through process and design optimisation.",
  },
  {
    period: "2023",
    role: "Data Scientist Consultant",
    org: "Oxera",
    desc: "Automated the scraping, labelling and analysis of EU merger documents with a fine-tuned LLM pipeline, cutting manual work by 25%. Created a knowledge based system for legal documents.",
  },
  {
    period: "2023 — 2024",
    role: "Research Data Scientist",
    org: "IESE Business School",
    desc: "Built a hybrid TabText + LSTM forecasting pipeline that improved accuracy by 10%. Created DeepQuery, a semantic retrieval tool for economists using LangChain, OpenAI embeddings and FAISS.",
  },
  {
    period: "Sep 2023 — Sep 2025",
    role: "Research Data Scientist",
    org: "UPF",
    desc: "Used NLP, topic modelling and causal inference to measure how TV programme language affects viewership. Built an LSTM gender-prediction library that is 94% accurate on Catalan names.",
  },
  {
    period: "Nov 2025 — Dec 2025",
    role: "Data Scientist",
    org: "MySmartheart",
    desc: "Built BI dashboards and automated ETL pipelines with Python, SQL and Azure. Analysed large-scale ECG and healthcare data and automated the Salesforce integration.",
  },
  {
    period: "Feb 2026 — May 2026",
    role: "Projects Officer - Data Scientist",
    org: "IMF",
    desc: "Built a 134-country panel from 1,302 IMF documents, matched to program reviews with a custom algorithm. Benchmarked four NLP topic classifiers; BERT scored best (Macro-F1 0.82).",
  },
  {
    period: "Jun 2026 — Nov 2026",
    role: "Research Data Scientist",
    org: "UB",
    desc: "Designed a composite index (mSVI) to measure secondary victimisation in multilingual social media discourse. Benchmarked five NLP/LLM methods, reaching macro F1 0.92 with LLM few-shot classification.",
  },
  {
    period: "Nov 2026 — Present",
    role: "PhD Student",
    org: "UPC",
    desc: "PhD in AI and IoT, focusing on low sensor calibration using Neural Network and Tabular Foundation models.",
  },
];

function useTyped() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = ROLES[i] ?? "";
    const t = setTimeout(() => {
      if (!del && n < word.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % ROLES.length); }
    }, !del && n === word.length ? 1600 : del ? 40 : 90);
    return () => clearTimeout(t);
  }, [i, n, del]);
  return (ROLES[i] ?? "").slice(0, n);
}

function Index() {
  const typed = useTyped();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-linear-to-b from-background/90 to-transparent px-6 py-5 md:px-10">
        <a href="#top" className="text-lg font-extrabold tracking-tight">Benjamin<span className="text-signal">.</span></a>
        <nav className="hidden gap-8 text-lg text-muted-foreground md:flex">
          {["About", "Experience", "Projects", "Skills", "Contact"].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} className="transition-colors hover:text-foreground">{s}</a>
          ))}
        </nav>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="flex flex-col gap-1.5 md:hidden">
          <span className="h-0.5 w-7 bg-foreground" /><span className="h-0.5 w-7 bg-foreground" /><span className="h-0.5 w-7 bg-foreground" />
        </button>
        {open && (
          <div className="absolute inset-x-0 top-full flex flex-col gap-4 bg-card px-6 py-6 md:hidden">
            {["About", "Experience", "Projects", "Skills", "Contact"].map((s) => (
              <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setOpen(false)}>{s}</a>
            ))}
          </div>
        )}
      </header>

      <section id="top" className="relative flex min-h-screen items-end overflow-hidden pb-24 md:items-center md:pb-0">
        <img
          src={AVATAR}
          alt="Benjamin Bakwenye"
          className="absolute inset-x-0 top-0 h-3/4 w-full object-cover object-top grayscale contrast-110 md:inset-0 md:left-auto md:h-full md:w-3/5"
          style={{
            opacity: 0.8,
            maskImage: "radial-gradient(ellipse 62% 70% at 50% 42%, #000 45%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 62% 70% at 50% 42%, #000 45%, transparent 80%)",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/55 to-transparent md:bg-linear-to-r md:from-background md:via-background/70 md:to-background/10" />
        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
          <h1 className="text-5xl font-extrabold tracking-tight md:text-8xl">Benjamin<br />Bakwenye</h1>
          <p className="mt-5 h-10 text-2xl font-medium md:text-4xl">{typed}<span className="caret">|</span></p>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium tracking-[0.2em] uppercase md:text-sm">
            {["Data Scientist", "PhD Student at UPC", "Barcelona", "40+ GitHub repos"].map((b) => (
              <li key={b} className="flex items-center gap-2"><span className="size-2 rounded-full bg-signal" />{b}</li>
            ))}
          </ul>
          <div className="mt-10 flex gap-3">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground">{l.label}</a>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-[3fr_2fr] md:px-10">
        <div>
          <h2 className="text-5xl font-bold md:text-6xl">About me</h2>
          <div className="mt-8 space-y-5 text-xl md:text-2xl leading-relaxed text-muted-foreground">
          <p>I am a <strong className="text-foreground">data scientist</strong> based in Barcelona. I work with raw structured and unstructured data, turning it into something useful. I previously worked on scraping and cleaning data, extracting insights from text, economic policies with NLP, forecasting time series with everything from classical statistical models to neural networks, and building automated dashboards backed by full ETL pipelines. My current PhD is focused on AI and IoT, working and calibrating low censor data using Neural Network, Tabular Foundation models. </p>
          <p>I like building things end to end, I am always learning, and looking for new problems to solve.</p>
          <Button asChild className="mt-4 h-auto px-6 py-3 text-lg">
            <a
              href="/Benjamin-Bakwenye-CV.pdf"
              download="Benjamin-Bakwenye-CV.pdf"
            >
              Download my CV
            </a>
          </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8">
          <h3 className="text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase">Focus</h3>
          <ol className="mt-6 space-y-6">
            {STEPS.map(([t, d], k) => (
              <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="flex size-8 items-center justify-center rounded-full bg-signal text-sm font-bold text-primary-foreground">{k + 1}</span>
                <div><p className="font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="experience" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-10">
          <h2 className="text-5xl font-bold md:text-6xl">Experience</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">Where I have worked and what I was responsible for.</p>
          <ol className="mt-14">
            {EXPERIENCE.map((e, k) => {
              const last = k === EXPERIENCE.length - 1;
              return (
                <li key={`${e.org}-${e.period}`} className="flex gap-5 md:gap-10">
                  <div className="w-24 shrink-0 pt-0.5 text-right text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase md:w-44 md:text-xs">
                    {e.period}
                  </div>
                  <div className={`relative w-px shrink-0 ${last ? "" : "bg-border"}`}>
                    <span className="absolute top-1 -left-[5px] size-[11px] rounded-full bg-signal ring-4 ring-background" />
                  </div>
                  <div className={`min-w-0 ${last ? "pb-1" : "pb-14"}`}>
                    <h3 className="text-xl font-bold md:text-2xl">{e.role}</h3>
                    <p className="mt-1 text-sm font-medium tracking-[0.12em] text-signal uppercase">{e.org}</p>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{e.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="projects" className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-10">
          <h2 className="text-5xl font-bold md:text-6xl">Projects</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">A selection from my GitHub.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-signal">
                <span className="text-xs tracking-widest text-signal uppercase">{p.lang}</span>
                <h3 className="mt-3 text-xl font-bold break-words">{p.name}</h3>
                <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <span className="mt-6 text-sm font-medium">View on GitHub →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-6 py-28 md:px-10">
        <h2 className="text-5xl font-bold md:text-6xl">Skills</h2>
        <ul className="mt-10 flex flex-wrap gap-3">
          {SKILLS.map((s) => (
            <li key={s} className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5"><span className="size-1.5 rounded-full bg-signal" />{s}</li>
          ))}
        </ul>
      </section>

      <section id="contact" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-28 text-center md:px-10">
          <h2 className="text-5xl font-extrabold md:text-7xl">Let's work together</h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">Have a data or AI project in mind? Reach out on LinkedIn or see my work on GitHub.</p>
          <div className="mt-10 flex justify-center gap-3">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85">{l.label}</a>
            ))}
          </div>
        </div>
      </section>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Benjamin Bakwenye</footer>
    </div>
  );
}
