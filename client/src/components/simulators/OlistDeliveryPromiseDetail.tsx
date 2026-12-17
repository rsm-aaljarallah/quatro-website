import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Zap,
  X,
  ZoomIn,
  Database,
  Layers,
  BarChart3,
  Bot,
  UserCheck,
  AlertCircle,
  Wrench,
  BookOpen,
  Maximize2,
  Minimize2,
  LayoutDashboard,
} from "lucide-react";

const stats = [
  { label: "Orders", value: "99,441" },
  { label: "Cleaning Rules", value: "31" },
  { label: "Quality Checks", value: "26" },
  { label: "Genie Benchmarks", value: "11/11" },
];

const highlights = [
  "Bronze, Silver, Gold in Unity Catalog with 9 primary and 15 foreign keys declared and tested on every build",
  "MERGE upserts proven by replaying a later extract: a second run changes 0 rows",
  "Weekly job with a gate: a failed check stops the dashboard refresh and emails the owner",
  "Genie space for plain-English questions, 11 of 11 benchmark answers correct",
  "ai_classify labelled 10,035 negative reviews, checked against 130 read by hand",
  "Built with Claude agents, then audited against an independent pandas rebuild of every order",
];

const findings = [
  "8.6% of the 95,901 orders we could judge broke their promise, but they make up 36.7% of the orders with a 1 or 2 star review. A kept promise averages 4.29 stars and a broken one 2.18.",
  "70.1% of late parcels that got a review were reviewed before they arrived, at 1.65 stars against 3.72 after arrival. That points at a cheap test: tell the customer about the delay before the review survey goes out.",
  "One route, São Paulo to Rio de Janeiro, breaks 17.1% of its promises: 678 more than the national rate predicts, which is more than the next nine routes together (637).",
  "Three busy months (November 2017, February and March 2018) hold 22.1% of orders but 42.9% of broken promises. The Northeast breaks promises in ordinary months too, so some routes need a busy-season plan and some need a lasting fix.",
  "Promising three days later only moves the rate from 8.6% to 6.6%. 72.2% of late parcels reached the carrier on time, so most of the delay happens after the seller hands over.",
  "It is not the product. Each of the 15 largest categories breaks between 7.3% and 10.3% of its promises.",
  "Rio buys 56.4 orders per 100,000 residents against 71.7 in São Paulo, with a quarter of the sellers per resident. Local Rio sellers broke 7.7% of promises against 17.1% for São Paulo sellers, which supports a measured recruiting pilot.",
];

const buildBullets = [
  "Bronze: 13 files from three datasets (Olist marketplace and Olist marketing funnel from Kaggle, 2018 state population from IBGE, Brazil's statistics office), loaded unchanged with every column as text. Every file's SHA-256 hash is recorded and rechecked.",
  "Silver: 31 cleaning rules, each with a written reason. Rows that cannot be trusted go to a quarantine table with the reason. Only 3 of 415,201 order, item, payment and review rows were set aside.",
  "Gold: a Kimball star schema. Two fact tables (one row per order, one row per item line) and four dimensions (date, state, seller, product), with 9 primary and 15 foreign keys declared in Unity Catalog.",
  "MERGE instead of rebuild: the four Silver order tables and both fact tables update in place. Replaying an August 1, 2018 extract inserted 6,532 orders and 9,000 reviews, updated 2,023 orders, matched a full rebuild row for row, and a second run changed 0 rows.",
  "A metric view holds every rate a dashboard filter has to recalculate, so the dashboards do no arithmetic.",
  "26 automated checks run on every build. The last statement fails the run if any check fails, so the weekly job stops before the dashboards refresh and emails the owner.",
  "A weekly Databricks job (Mondays, 6:00) rebuilds Silver through the dashboard views. A SQL alert fires when São Paulo to Rio breaks promises at twice the national rate.",
];

const architectureImages = [
  {
    src: "/olist/lineage.png",
    title: "Pipeline lineage",
    caption: "End-to-end flow from 13 Bronze files through Silver, Gold, the metric view, checks, and dashboard views.",
  },
  {
    src: "/olist/star_schema.png",
    title: "Gold star schema",
    caption: "Two fact tables and four dimensions with 9 primary and 15 foreign keys declared in Unity Catalog.",
  },
  {
    src: "/olist/job_run.png",
    title: "Weekly Databricks job run",
    caption: "Scheduled Monday 6:00 rebuild gated by automated quality checks before dashboards refresh.",
  },
];

const dashboardGroups = [
  {
    number: "1",
    title: "What broken promises cost",
    reader: "For the Head of Customer Experience.",
    tabId: "dash1" as const,
    images: [
      {
        src: "/olist/dash_1_cost.png",
        title: "Dashboard 1: Cost of broken promises",
        caption: "Star ratings, review share, and before-arrival vs after-arrival review split.",
      },
      {
        src: "/olist/dash_1_ai.png",
        title: "Dashboard 1: AI review topics",
        caption: "Review complaints classified by ai_classify across 10,035 one and two star reviews.",
      },
    ],
  },
  {
    number: "2",
    title: "Where promises break",
    reader:
      "For the Head of Logistics. Its second page ranks product categories and its third page, \"Can we trust it\", shows every check, every cleaning rule and the rows set aside.",
    tabId: "dash2" as const,
    images: [
      {
        src: "/olist/dash_2_charts.png",
        title: "Dashboard 2: Routes and busy months",
        caption: "Monthly trend, regional split, and São Paulo to Rio excess broken promises.",
      },
      {
        src: "/olist/dash_2_items.png",
        title: "Dashboard 2: Item performance",
        caption: "Broken-promise rates across the 15 largest product categories (7.3% to 10.3%).",
      },
      {
        src: "/olist/dash_2_trust_checks.png",
        title: "Dashboard 2: Can we trust it",
        caption: "Automated data quality checks, Silver cleaning rule counts, and quarantined rows.",
      },
    ],
  },
  {
    number: "3",
    title: "Where local sellers would help",
    reader: "For the Head of Seller Acquisition.",
    tabId: "dash3" as const,
    images: [
      {
        src: "/olist/dash_3_local_rio.png",
        title: "Dashboard 3: Local sellers in Rio",
        caption: "Orders per 100,000 residents, seller density, and local Rio vs São Paulo performance.",
      },
    ],
  },
];

const aiBullets = [
  "Ask Olist, a Genie space, answers plain-English questions from the same metric view as the dashboards and shows the SQL it ran. Tested with benchmark questions whose answers we know: 9 of 10 on the first run, 11 of 11 after one fix to its instructions.",
  "ai_classify read 10,035 one and two star reviews. On broken promises 86% are about a late or missing parcel. On kept promises 58% are about a damaged, defective or wrong product. On 130 reviews we read by hand, the model found 94 and 16 delivery complaints where we found 95 and 18.",
  "I built the pipeline by directing Claude agents through the Databricks CLI, then audited it: every one of the 99,441 orders was rebuilt from the raw files with pandas, without the SQL, and matched on all 18 fields compared. Every AI-assisted change is logged in the repo.",
];

const stackItems = [
  "Databricks SQL",
  "Unity Catalog",
  "Delta Lake",
  "AI/BI Dashboards",
  "Genie",
  "AI Functions (ai_classify)",
  "Python",
  "Databricks CLI",
  "Claude",
];

type TabId = "overview" | "story" | "dash1" | "dash2" | "dash3";

const interactiveTabs: { id: TabId; label: string; shortLabel: string; src?: string; description?: string }[] = [
  { id: "overview", label: "Overview & Proof", shortLabel: "Overview" },
  {
    id: "story",
    label: "Interactive Story",
    shortLabel: "Story",
    src: "/olist-story/index.html",
    description: "Arrives Friday: illustrated storyboard, slide deck, and interactive walkthrough hosted on ajq8.com.",
  },
  {
    id: "dash1",
    label: "Dashboard 1: Cost",
    shortLabel: "Dash 1",
    src: "/olist-story/dashboards/dashboard-1.html",
    description: "Interactive rebuild of Dashboard 1: What broken promises cost (for the Head of Customer Experience).",
  },
  {
    id: "dash2",
    label: "Dashboard 2: Routes",
    shortLabel: "Dash 2",
    src: "/olist-story/dashboards/dashboard-2.html",
    description: "Interactive rebuild of Dashboard 2: Where promises break, item performance, and data quality checks.",
  },
  {
    id: "dash3",
    label: "Dashboard 3: Rio",
    shortLabel: "Dash 3",
    src: "/olist-story/dashboards/dashboard-3.html",
    description: "Interactive rebuild of Dashboard 3: Where local sellers would help (for the Head of Seller Acquisition).",
  },
];

type LightboxImage = {
  src: string;
  title: string;
  caption: string;
};

export default function OlistDeliveryPromiseDetail() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const [embedFullscreen, setEmbedFullscreen] = useState(false);

  const currentEmbedTab = interactiveTabs.find((t) => t.id === activeTab && t.src);

  return (
    <div className="w-full space-y-8 font-['Lato'] text-[#B8C8DC]">
      {/* Stats, Links & View Switcher */}
      <div className="bg-[rgba(10,14,26,0.65)] border border-[rgba(232,237,245,0.1)] rounded-2xl p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(232,237,245,0.08)] pb-5">
          <div>
            <span className="text-xs font-['JetBrains_Mono'] uppercase tracking-widest text-cyan-400 block mb-1">
              MGTA 457 Business Intelligence Systems · UCSD Rady · Nov – Dec 2026
            </span>
            <p className="text-sm text-[#7A8FA8]">
              A Databricks lakehouse that finds where a marketplace breaks its delivery promise
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="/olist-story/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#0A0E1A] font-bold text-xs hover:scale-105 transition-transform"
            >
              <ExternalLink size={13} />
              Project story
            </a>
            <a
              href="https://github.com/rsm-aaljarallah/mgta457-olist"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(232,237,245,0.2)] text-[#B8C8DC] font-bold text-xs hover:bg-[rgba(232,237,245,0.06)] transition-colors"
            >
              <Github size={13} />
              GitHub Repo
            </a>
          </div>
        </div>

        {/* Interactive Mode Tabs */}
        <div className="flex flex-wrap gap-2">
          {interactiveTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-['JetBrains_Mono'] border transition-all ${
                  isActive
                    ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"
                    : "bg-[rgba(5,8,16,0.6)] text-[#7A8FA8] border-[rgba(232,237,245,0.08)] hover:text-white hover:border-[rgba(232,237,245,0.2)]"
                }`}
              >
                {tab.id === "overview" ? (
                  <Database size={13} />
                ) : tab.id === "story" ? (
                  <BookOpen size={13} />
                ) : (
                  <LayoutDashboard size={13} />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 4 Key Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-[rgba(232,237,245,0.04)] border border-[rgba(232,237,245,0.08)]"
            >
              <div
                className="text-2xl font-bold text-white mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-['JetBrains_Mono'] text-[#7A8FA8]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Highlights (always visible on Overview) */}
        {activeTab === "overview" && (
          <div className="space-y-2 pt-1">
            <div className="text-xs font-['JetBrains_Mono'] uppercase tracking-widest text-[#5A7A9A] mb-3">
              Highlights
            </div>
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-[#B8C8DC]">
                <Zap size={13} className="mt-1 flex-shrink-0 text-cyan-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Embedded Interactive Story / Dashboard Viewport */}
      {currentEmbedTab && currentEmbedTab.src && (
        <section className="bg-[rgba(10,14,26,0.65)] border border-[rgba(232,237,245,0.12)] rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[rgba(232,237,245,0.08)] bg-[rgba(5,8,16,0.8)]">
            <div className="text-xs text-[#94A8C0]">
              <span className="font-['JetBrains_Mono'] text-cyan-400 font-bold mr-2">
                SELF-HOSTED
              </span>
              {currentEmbedTab.description}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setEmbedFullscreen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] bg-[rgba(232,237,245,0.06)] border border-[rgba(232,237,245,0.12)] text-[#B8C8DC] hover:text-white transition-colors"
              >
                <Maximize2 size={12} />
                Fullscreen
              </button>
              <a
                href={currentEmbedTab.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/25 transition-colors"
              >
                <ExternalLink size={12} />
                New Tab
              </a>
            </div>
          </div>

          <div className="w-full h-[760px] bg-[#faf6ef]">
            <iframe
              key={currentEmbedTab.src}
              src={currentEmbedTab.src}
              title={currentEmbedTab.label}
              className="w-full h-full border-0"
            />
          </div>
        </section>
      )}

      {/* Long-form Overview & Databricks Proof */}
      {activeTab === "overview" && (
        <>
          {/* The question */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <Database size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                The question
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-[#94A8C0]">
              Olist lets small Brazilian shops sell on the big marketplaces, and its carriers deliver
              the orders. Every customer sees a promised delivery date at checkout. We asked three
              things: where does Olist break that promise, what does a broken promise cost, and what
              should it fix first.
            </p>
          </section>

          {/* What we found */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <BarChart3 size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                What we found
              </h2>
            </div>
            <ul className="space-y-3 text-sm md:text-base leading-relaxed text-[#94A8C0]">
              {findings.map((finding) => (
                <li key={finding} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How it is built */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <Layers size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                How it is built
              </h2>
            </div>
            <ul className="space-y-3 text-sm md:text-base leading-relaxed text-[#94A8C0]">
              {buildBullets.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {architectureImages.map((img) => (
                <figure
                  key={img.src}
                  onClick={() => setLightbox(img)}
                  className="group cursor-pointer rounded-xl overflow-hidden bg-[#050810] border border-[rgba(232,237,245,0.1)] hover:border-cyan-400/40 transition-colors flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0E1A]">
                    <img
                      src={img.src}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2 p-1.5 rounded-md bg-black/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn size={14} />
                    </div>
                  </div>
                  <figcaption className="p-3 space-y-1">
                    <div className="text-xs font-['JetBrains_Mono'] text-white font-semibold">
                      {img.title}
                    </div>
                    <p className="text-xs text-[#7A8FA8] leading-snug">{img.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* The dashboards */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <BarChart3 size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                The dashboards
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-[#94A8C0]">
              Three Databricks AI/BI dashboards, five pages, 30 visuals, one reader each. Interactive
              rebuilds of all three dashboards are hosted directly on this page (switch tabs above) and
              on the{" "}
              <a
                href="/olist-story/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
              >
                Project story
              </a>{" "}
              page; screenshots from the Databricks workspace are below.
            </p>

            <div className="space-y-8">
              {dashboardGroups.map((dash) => (
                <div key={dash.number} className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="px-2.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-['JetBrains_Mono'] text-xs font-bold mt-0.5">
                        0{dash.number}
                      </span>
                      <div>
                        <h3 className="font-['Playfair_Display'] font-bold text-lg text-white">
                          {dash.title}
                        </h3>
                        <p className="text-sm text-[#7A8FA8]">{dash.reader}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab(dash.tabId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                    >
                      <LayoutDashboard size={12} />
                      Open interactive rebuild
                    </button>
                  </div>

                  <div
                    className={`grid grid-cols-1 ${
                      dash.images.length === 1
                        ? "md:grid-cols-1"
                        : dash.images.length === 2
                        ? "md:grid-cols-2"
                        : "md:grid-cols-3"
                    } gap-4`}
                  >
                    {dash.images.map((img) => (
                      <figure
                        key={img.src}
                        onClick={() => setLightbox(img)}
                        className="group cursor-pointer rounded-xl overflow-hidden bg-[#050810] border border-[rgba(232,237,245,0.1)] hover:border-cyan-400/40 transition-colors flex flex-col"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0E1A]">
                          <img
                            src={img.src}
                            alt={img.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2 right-2 p-1.5 rounded-md bg-black/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <ZoomIn size={14} />
                          </div>
                        </div>
                        <figcaption className="p-3 space-y-1">
                          <div className="text-xs font-['JetBrains_Mono'] text-white font-semibold">
                            {img.title}
                          </div>
                          <p className="text-xs text-[#7A8FA8] leading-snug">{img.caption}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* The AI parts */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <Bot size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                The AI parts
              </h2>
            </div>
            <ul className="space-y-3 text-sm md:text-base leading-relaxed text-[#94A8C0]">
              {aiBullets.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <figure
              onClick={() =>
                setLightbox({
                  src: "/olist/genie_answer.png",
                  title: "Ask Olist Genie space",
                  caption:
                    "Plain-English question answered from the governed metric view with generated SQL shown alongside the result.",
                })
              }
              className="group cursor-pointer rounded-xl overflow-hidden bg-[#050810] border border-[rgba(232,237,245,0.1)] hover:border-cyan-400/40 transition-colors"
            >
              <div className="relative overflow-hidden bg-[#0A0E1A]">
                <img
                  src="/olist/genie_answer.png"
                  alt="Ask Olist Genie space"
                  loading="lazy"
                  className="w-full h-auto object-contain max-h-[420px] mx-auto group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 p-1.5 rounded-md bg-black/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={14} />
                </div>
              </div>
              <figcaption className="p-3.5 border-t border-[rgba(232,237,245,0.06)]">
                <div className="text-xs font-['JetBrains_Mono'] text-white font-semibold">
                  Ask Olist Genie space
                </div>
                <p className="text-xs text-[#7A8FA8] mt-0.5">
                  Plain-English question answered from the governed metric view with the generated SQL shown.
                </p>
              </figcaption>
            </figure>
          </section>

          {/* My role */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <UserCheck size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                My role
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-[#94A8C0]">
              I built the pipeline and the dashboards for MGTA 457 at UC San Diego
              Rady. The work covers the full path from raw files to decisions: the lakehouse (Bronze
              through the metric view), the data quality checks, the three dashboards, the Genie space,
              the review classification, the weekly job and alert, the documentation, and a project
              story page with interactive versions of the dashboards.
            </p>
          </section>

          {/* What the data cannot say */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <AlertCircle size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                What the data cannot say
              </h2>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-[#94A8C0]">
              Every link between promises and reviews is a correlation. The data has no carrier name or
              tracking events, so why São Paulo to Rio breaks is still a question for Olist. Deliveries
              stop being recorded after August 2018, so this is a pipeline that reruns on new data, not
              a to-do list for today.
            </p>
          </section>

          {/* Stack */}
          <section className="bg-[rgba(10,14,26,0.55)] border border-[rgba(232,237,245,0.08)] rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <Wrench size={18} className="text-cyan-400" />
              <h2 className="font-['Playfair_Display'] font-bold text-2xl text-white">
                Stack
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {stackItems.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-['JetBrains_Mono'] text-cyan-300 bg-[rgba(34,211,238,0.08)] border border-cyan-400/20 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Fullscreen Modal for Self-Hosted Story / Dashboards */}
      <AnimatePresence>
        {embedFullscreen && currentEmbedTab && currentEmbedTab.src && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] bg-[#050810] flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[rgba(232,237,245,0.12)] bg-[#0A0E1A]">
              <div className="flex items-center gap-2">
                {interactiveTabs
                  .filter((t) => t.src)
                  .map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-['JetBrains_Mono'] transition-colors ${
                        activeTab === tab.id
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                          : "text-[#7A8FA8] hover:text-white"
                      }`}
                    >
                      {tab.shortLabel}
                    </button>
                  ))}
              </div>
              <button
                onClick={() => setEmbedFullscreen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#0A0E1A] font-bold text-xs hover:scale-105 transition-transform"
              >
                <Minimize2 size={13} />
                Exit Fullscreen
              </button>
            </div>
            <div className="flex-1 w-full bg-[#faf6ef]">
              <iframe
                key={currentEmbedTab.src + "-fs"}
                src={currentEmbedTab.src}
                title={currentEmbedTab.label}
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Screenshots */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full bg-[#0A0E1A] border border-[rgba(232,237,245,0.15)] rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[rgba(232,237,245,0.08)]">
                <div>
                  <div className="text-sm font-['JetBrains_Mono'] text-white font-semibold">
                    {lightbox.title}
                  </div>
                  <div className="text-xs text-[#7A8FA8]">{lightbox.caption}</div>
                </div>
                <button
                  onClick={() => setLightbox(null)}
                  className="p-2 rounded-lg text-[#7A8FA8] hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close image preview"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-4 bg-[#050810] max-h-[80vh] overflow-auto flex items-center justify-center">
                <img
                  src={lightbox.src}
                  alt={lightbox.title}
                  className="max-w-full max-h-[75vh] object-contain rounded"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
