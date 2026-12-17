/*
 * DESIGN: Projects Page — Deep Navy & Crisp White
 * Clean editorial layout inspired by minimal portfolio sites
 * Featured project (Macy's) spans full width at top with cover image
 * Remaining projects in a clean grid with cover images and hover animations
 * Fonts: Playfair Display (headings) + Lato (body) + JetBrains Mono (labels)
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowLeft,
  ExternalLink,
  BookOpen,
  ArrowUpRight,
  Users,
  Zap,
  Github,
  Search,
  X,
  Filter,
} from "lucide-react";

export const featuredProject = {
  id: "macys-ai-coworker",
  slug: "macys-ai-coworker",
  title: "Macy's AI Marketing Coworker",
  subtitle: "Full-stack AI system for enterprise marketing operations",
  date: "Jan 2026 – May 2026",
  course: "MGTA 452 / 453 / 454 · UCSD Rady",
  type: "Featured Project",
  url: "/macys/",
  githubUrl: "https://github.com/rsm-aaljarallah/macys-marketing-gui",
  coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_macys_dark-YCoRpRaiXXvckqiTxdGxXu.webp",
  description:
    "A production-deployed AI coworker for Macy's marketing team, built with Next.js (Vercel) and FastAPI (Render). The system combines 6 deterministic automations and 3 LLM-powered skills to handle the full campaign lifecycle — from audience segmentation and asset discovery to compliance checking, approval briefs, and activation scheduling.",
  stats: [
    { label: "Tests Passing", value: "236" },
    { label: "Automations", value: "6" },
    { label: "LLM Skills", value: "3" },
    { label: "MCP Tools", value: "3" },
  ],
  highlights: [
    "RFM clustering on 50,000+ customers for audience segmentation",
    "RAG knowledge base (12 docs, FAISS index) for brand compliance",
    "LLM-powered approval brief generator and revision router",
    "Timezone-aware activation scheduler with regional pricing overlays",
    "Localization engine generating 40 regional campaign variants",
  ],
  tags: ["Next.js", "FastAPI", "Python", "LLM", "RAG", "FAISS", "Claude", "MCP", "Vercel", "Render"],
};

export const projects = [
  {
    id: "equiledger",
    slug: "equiledger",
    title: "EquiLedger",
    subtitle: "A frictionless, account-free Splitwise alternative",
    date: "2026",
    course: "Independent · Self-initiated",
    tags: ["React", "TypeScript", "Express", "libSQL / Turso", "PWA", "Vercel"],
    description:
      "A modern expense-splitting app built after Splitwise locked its free tier behind daily caps and ads. Create a group, share a link, and split unlimited bills — no sign-up required. Supports equal, percentage, exact, and share-based splits with money stored as integer cents (no rounding errors), real-time balances, and a greedy debt-simplification engine that settles any group in at most n-1 payments. Ships as an installable PWA deployed on Vercel + Turso (serverless SQLite).",
    url: "https://equiledger.ajq8.com",
    githubUrl: null,
    type: "Personal",
    number: "00",
    coverImage: "/project_equiledger.png",
  },
  {
    id: "bayesian-mmm-capstone",
    slug: "bayesian-mmm-capstone",
    title: "Bayesian MMM Capstone",
    subtitle: "Marketing Mix Modeling for Direct Avenue",
    date: "Mar – Jun 2026",
    course: "MSBA Capstone · UCSD Rady",
    tags: ["Bayesian MMM", "PyMC", "Streamlit", "scikit-learn", "Claude"],
    description:
      "Owning the advertiser learning agenda — industry research, prompt and reasoning design, and the agent/AI research repository — for a US performance media agency. Shipping a Bayesian MMM decision-support dashboard in Streamlit and Python, a privacy-first reproducible MMM pipeline, model evaluation harness, and prompt-design protocols that now feed live client decisions on media allocation.",
    url: null,
    type: "Capstone",
    number: "01",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_bayesian_mmm_dark-8h6Z9jLEykDH87WB3DNfaJ.webp",
  },
  {
    id: "olist-delivery-promise",
    slug: "olist-delivery-promise",
    title: "Olist Delivery Promise",
    subtitle: "A Databricks lakehouse that finds where a marketplace breaks its delivery promise",
    date: "Nov – Dec 2026",
    course: "MGTA 457 Business Intelligence Systems · UCSD Rady",
    type: "BI & Lakehouse",
    url: "/olist-story/index.html",
    urlLabel: "Project story",
    githubUrl: "https://github.com/rsm-aaljarallah/mgta457-olist",
    number: "02",
    coverImage: "/project_olist.png",
    description:
      "A medallion lakehouse in Databricks over 99,441 Brazilian marketplace orders, joined to the seller funnel and census population. I built the pipeline from 13 raw files to three AI/BI dashboards: 31 cleaning rules with a quarantine table, a star schema kept current with MERGE, a governed metric view, and a weekly job that refreshes the dashboards only when every data quality check passes. The answer: the 8.6% of orders that miss their promised date draw 36.7% of the 1 and 2 star reviews, one route (São Paulo to Rio) carries more excess late orders than the next nine combined, and promising three days later would fix less than a quarter of it.",
    stats: [
      { label: "Orders", value: "99,441" },
      { label: "Cleaning Rules", value: "31" },
      { label: "Quality Checks", value: "26" },
      { label: "Genie Benchmarks", value: "11/11" },
    ],
    highlights: [
      "Bronze, Silver, Gold in Unity Catalog with 9 primary and 15 foreign keys declared and tested on every build",
      "MERGE upserts proven by replaying a later extract: a second run changes 0 rows",
      "Weekly job with a gate: a failed check stops the dashboard refresh and emails the owner",
      "Genie space for plain-English questions, 11 of 11 benchmark answers correct",
      "ai_classify labelled 10,035 negative reviews, checked against 130 read by hand",
      "Built with Claude agents, then audited against an independent pandas rebuild of every order",
    ],
    tags: ["Databricks", "SQL", "Unity Catalog", "Delta Lake", "AI/BI Dashboards", "Genie", "Python", "Claude"],
  },
  {
    id: "neural-vault",
    slug: "neural-vault",
    title: "Neural Vault",
    subtitle: "AI Knowledge System with Semantic Search",
    date: "2024 – Present",
    course: "Independent · Presented at UCSD MGTA 454",
    tags: ["Claude", "MCP", "Obsidian", "Python", "Agent Design"],
    description:
      "A two-layer memory architecture combining Claude's native memory with a structured Obsidian wiki. Includes a Context Injection Protocol, COMMIT flag, auto-save git daemon, and MCP integrations for Obsidian, Notion, Gmail, and Google Calendar.",
    url: null,
    githubUrl: "https://github.com/rsm-aaljarallah/neural-vault",
    type: "Personal",
    number: "03",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_neural_vault_dark-2mhf8LzFiG7ZVxkooSr2up.webp",
  },
  {
    id: "ab-testing",
    slug: "ab-testing",
    title: "A/B Testing a Call to Action",
    subtitle: "Simulating Classical Frequentist Statistics",
    date: "April 2026",
    course: "Business Analytics · UCSD Rady",
    tags: ["A/B Testing", "Statistics", "Python", "Hypothesis Testing", "OLS"],
    description:
      "End-to-end statistical analysis of a newsletter sign-up A/B test. Covers the Law of Large Numbers, bootstrap standard errors, the CLT, hypothesis testing, and the equivalence of the t-test and OLS regression — with simulation-based visualizations throughout.",
    url: "/projects/ab-testing.html",
    githubUrl: "https://github.com/rsm-aaljarallah/quarto_site/tree/main/projects/ab_testing_cta",
    type: "Academic",
    number: "04",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_ab_testing_dark-aVeFLTSn9xgTBaEjfKywrK.webp",
  },
  {
    id: "card-krueger",
    slug: "card-krueger",
    title: "Card & Krueger (1994) Replication",
    subtitle: "Minimum Wages & Employment — NJ & PA Fast-Food",
    date: "April 2026",
    course: "Causal Inference · UCSD Rady",
    tags: ["Causal Inference", "DiD", "Python", "Labor Economics", "Placebo Testing"],
    description:
      "Full replication of Card and Krueger's landmark 1994 paper using the original dataset of ~410 fast-food restaurants. Reconstructs all key tables, adds simulation-based DiD intuition, a pre/post employment visualization, and a placebo test.",
    url: "/projects/hw2.html",
    githubUrl: "https://github.com/rsm-aaljarallah/quarto_site/tree/main/projects/HW2",
    type: "Academic",
    number: "05",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_card_krueger_dark-EasqFTyftE8hLKBDYy6gKm.webp",
  },
  {
    id: "poisson-mle",
    slug: "poisson-mle",
    title: "Poisson Regression & Maximum Likelihood",
    subtitle: "A Case Study of Blueprinty's Software and Patent Awards",
    date: "May 2026",
    course: "Business Analytics · UCSD Rady",
    tags: ["MLE", "Poisson Regression", "Python", "Plotly", "Counterfactual Analysis"],
    description:
      "Full MLE pipeline from scratch: hand-coded log-likelihood, BFGS optimization, Hessian-based standard errors, and animated counterfactual analysis. Interactive Plotly charts with a Poisson Explorer widget. Verified against statsmodels GLM to machine precision.",
    url: "/projects/hw3-mle.html",
    type: "Academic",
    number: "06",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_poisson_mle_themed-TXwTh4uFv8vjdn64XEY6sb.webp",
  },
  {
    id: "maxdiff",
    slug: "maxdiff",
    title: "MaxDiff Analysis of MSBA Class Preferences",
    subtitle: "Counts, MLE & Bayesian Estimation of the Multinomial Logit Model",
    date: "May 2026",
    course: "Marketing Analytics · UCSD Rady",
    tags: ["MaxDiff", "Bayesian", "MNL", "Python", "Discrete Choice"],
    description:
      "Estimated student preferences for MSBA core courses three ways: descriptive counts, multinomial logit via maximum likelihood, and a Bayesian MNL fit with a random-walk Metropolis-Hastings sampler. Compares classical standard errors against full posterior uncertainty quantification.",
    url: "/projects/hw4-maxdiff.html",
    githubUrl: null,
    type: "Academic",
    number: "07",
    coverImage: "/maxdiff_cover.png",
  },
  {
    id: "key-drivers",
    slug: "key-drivers",
    title: "Key Drivers Analysis",
    subtitle: "Identifying high-impact variables driving customer satisfaction",
    date: "May 2026",
    course: "Marketing Analytics · UCSD Rady",
    tags: ["Key Drivers", "Random Forest", "Python", "Feature Importance"],
    description:
      "Analyzed survey data to identify key perception drivers of customer satisfaction using Random Forest feature importance and linear regression coefficients. Computed impact metrics to allocate importance across highly correlated brand perception variables.",
    url: "/projects/hw5-key-drivers.html",
    githubUrl: null,
    type: "Academic",
    number: "08",
    coverImage: "/key_drivers_abstract.png",
  },
  {
    id: "roi-dashboard-churn",
    slug: "roi-dashboard-churn",
    title: "Marketing Campaign ROI Dashboard + Churn Model",
    subtitle: "Multi-channel Performance & Customer Retention",
    date: "2025",
    course: "UCSD Rady",
    tags: ["Power BI", "SQL", "Python", "scikit-learn", "Tableau"],
    description:
      "Power BI dashboard with ~23% modeled ROI lift across multi-channel performance; churn prediction model with 87% accuracy and ~15% projected churn reduction across financial services case data.",
    url: null,
    type: "Academic",
    number: "09",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_roi_dashboard_dark-GTepwQzYoptmvXE7Cd63Jc.webp",
  },
];

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "AI Systems", "Causal Inference", "Marketing Analytics", "Academic"];

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        activeCategory === "All" ||
        (activeCategory === "AI Systems" && (p.tags.includes("LLM") || p.tags.includes("Claude") || p.id === "neural-vault")) ||
        (activeCategory === "Causal Inference" && (p.tags.includes("Causal Inference") || p.tags.includes("DiD"))) ||
        (activeCategory === "Marketing Analytics" && (p.tags.includes("Bayesian MMM") || p.tags.includes("MaxDiff") || p.tags.includes("Key Drivers") || p.tags.includes("Power BI") || p.tags.includes("Databricks"))) ||
        (activeCategory === "Academic" && p.type === "Academic");

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        p.title.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div
      className="min-h-screen"
      style={{ background: "#080C18", fontFamily: "'Lato', sans-serif" }}
    >
      {/* Top nav */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 border-b"
        style={{
          background: "rgba(10, 14, 26, 0.6)",
          borderColor: "rgba(232, 237, 245, 0.08)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)"
        }}
      >
        <Link href="/">
          <motion.button
            whileHover={{ x: -4 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="flex items-center gap-2 text-sm"
            style={{ color: "#5A7A9A" }}
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </motion.button>
        </Link>
        <div
          className="text-xs tracking-widest uppercase"
          style={{ color: "#3A4A5A", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.2em" }}
        >
          Projects
        </div>
        <Link href="/">
          <div
            className="text-sm font-bold"
            style={{ color: "#B8C8DC", fontFamily: "'Playfair Display', serif" }}
          >
            AJ
          </div>
        </Link>
      </nav>

      <div className="max-w-5xl mx-auto px-6 md:px-10">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-20 pb-14"
        >
          <p
            className="text-xs tracking-widest uppercase mb-5"
            style={{ color: "#3A4A5A", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.2em" }}
          >
            Selected Work
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold mb-6"
            style={{ color: "#F0F4F8", fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
          >
            Projects
          </h1>
          <p
            className="text-base max-w-xl leading-relaxed"
            style={{ color: "#5A7A9A" }}
          >
            Applied analytics, AI systems, and causal inference — from production deployments to academic research.
          </p>
        </motion.div>

        {/* Thin rule */}
        <div style={{ height: "1px", background: "rgba(232,237,245,0.06)", marginBottom: "4rem" }} />

        {/* ── FEATURED PROJECT ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          <p
            className="text-xs tracking-widest uppercase mb-8"
            style={{ color: "#3A4A5A", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.2em" }}
          >
            Featured
          </p>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(30,45,70,0.5) 0%, rgba(15,22,40,0.9) 100%)",
              border: "1px solid rgba(184,200,220,0.10)",
            }}
          >
            {/* Top accent line */}
            <div style={{ height: "2px", background: "linear-gradient(90deg, #4A6A8A, #B8C8DC, transparent)" }} />

            <div className="flex flex-col md:flex-row">
              {/* Cover image */}
              <div
                className="md:w-72 flex-shrink-0 overflow-hidden"
                style={{ minHeight: "240px" }}
              >
                <img
                  src={featuredProject.coverImage}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover"
                  style={{ minHeight: "240px" }}
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span
                    className="text-xs tracking-widest uppercase px-2.5 py-1"
                    style={{
                      color: "#B8C8DC",
                      background: "rgba(184,200,220,0.08)",
                      border: "1px solid rgba(184,200,220,0.15)",
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: "0.15em",
                    }}
                  >
                    {featuredProject.type}
                  </span>
                  <span className="text-xs" style={{ color: "#3A4A5A" }}>{featuredProject.date}</span>
                  <span className="text-xs" style={{ color: "#3A4A5A" }}>{featuredProject.course}</span>
                </div>

                <h2
                  className="text-2xl md:text-3xl font-bold mb-2"
                  style={{ color: "#F0F4F8", fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}
                >
                  {featuredProject.title}
                </h2>
                <p
                  className="text-sm italic mb-5"
                  style={{ color: "#7A8FA8", fontFamily: "'Playfair Display', serif" }}
                >
                  {featuredProject.subtitle}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-3 mb-5">
                  {featuredProject.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-3"
                      style={{ background: "rgba(232,237,245,0.04)", border: "1px solid rgba(232,237,245,0.07)" }}
                    >
                      <div className="text-xl font-bold mb-0.5" style={{ color: "#B8C8DC", fontFamily: "'Playfair Display', serif" }}>
                        {stat.value}
                      </div>
                      <div className="text-xs" style={{ color: "#4A5A6A", fontFamily: "'JetBrains Mono', monospace" }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed mb-5" style={{ color: "#7A8FA8" }}>
                  {featuredProject.description}
                </p>

                {/* Highlights */}
                <div className="space-y-1.5 mb-6">
                  {featuredProject.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2.5 text-xs" style={{ color: "#5A7A9A" }}>
                      <Zap size={11} className="mt-0.5 flex-shrink-0" style={{ color: "#B8C8DC" }} />
                      {h}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5"
                      style={{ color: "#4A5A6A", background: "rgba(232,237,245,0.03)", border: "1px solid rgba(232,237,245,0.06)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3">
                  <Link href={`/projects/${featuredProject.slug}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold"
                      style={{ background: "linear-gradient(135deg, #4A6A8A, #B8C8DC)", color: "#080C18" }}
                    >
                      <BookOpen size={13} />
                      View Project
                    </motion.button>
                  </Link>
                  <a href={featuredProject.githubUrl} target="_blank" rel="noopener noreferrer">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-2 px-5 py-2.5 text-sm"
                      style={{ border: "1px solid rgba(232,237,245,0.12)", color: "#7A8FA8" }}
                    >
                      <Github size={13} />
                      GitHub Repo
                    </motion.button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── PROJECT GRID & FILTER CONTROLS ── */}
        <div className="mb-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p
              className="text-xs tracking-widest uppercase"
              style={{ color: "#3A4A5A", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.2em" }}
            >
              All Projects ({filteredProjects.length})
            </p>

            {/* JetBrains Mono Search Input */}
            <div className="relative w-full md:w-72">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A7A9A]" />
              <input
                type="text"
                placeholder="Search title, tag, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[rgba(10,14,26,0.6)] border border-[rgba(232,237,245,0.1)] rounded-lg pl-9 pr-8 py-2 text-xs text-[#B8C8DC] placeholder-[#3A4A5A] font-['JetBrains_Mono'] focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A7A9A] hover:text-white"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] border transition-all ${
                  activeCategory === cat
                    ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"
                    : "bg-[rgba(10,14,26,0.4)] text-[#5A7A9A] border-[rgba(232,237,245,0.06)] hover:text-[#B8C8DC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-[rgba(10,14,26,0.4)] border border-[rgba(232,237,245,0.06)] rounded-xl mb-28">
            <p className="text-[#5A7A9A] text-sm font-['JetBrains_Mono'] mb-4">No projects found matching your search criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="px-4 py-2 text-xs font-['JetBrains_Mono'] bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-lg hover:bg-cyan-500/30 transition-colors"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 mb-28">
            {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -8, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}
              className="group h-full flex flex-col overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(19,29,46,0.7) 0%, rgba(13,21,37,0.9) 100%)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(184,200,220,0.08)",
                borderRadius: "12px",
                transition: "box-shadow 0.3s ease, transform 0.3s ease",
              }}
            >
                {/* Cover image */}
                <div className="overflow-hidden" style={{ height: "200px", borderRadius: "12px 12px 0 0" }}>
                  <motion.img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-xs tracking-wider uppercase"
                      style={{ color: "#3A4A5A", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em" }}
                    >
                      {project.type}
                    </span>
                    <span className="text-xs" style={{ color: "#2A3A4A" }}>·</span>
                    <span className="text-xs" style={{ color: "#2A3A4A" }}>{project.date}</span>
                  </div>

                  <h3
                    className="text-lg font-bold mb-1"
                    style={{ color: "#E8EDF5", fontFamily: "'Playfair Display', serif", lineHeight: 1.25 }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm italic mb-3"
                    style={{ color: "#5A7A9A", fontFamily: "'Playfair Display', serif" }}
                  >
                    {project.subtitle}
                  </p>

                  <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: "#4A6A8A" }}>
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5"
                        style={{ color: "#3A4A5A", background: "rgba(232,237,245,0.03)", border: "1px solid rgba(232,237,245,0.06)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <Link href={`/projects/${project.slug}`}>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold"
                        style={{ background: "linear-gradient(135deg, #4A6A8A, #B8C8DC)", color: "#080C18" }}
                      >
                        <BookOpen size={11} />
                        View Project
                      </motion.button>
                    </Link>
                    {"urlLabel" in project && project.urlLabel && project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center gap-1.5 px-4 py-2 text-xs"
                          style={{ border: "1px solid rgba(232,237,245,0.1)", color: "#B8C8DC" }}
                        >
                          <ExternalLink size={11} />
                          {project.urlLabel}
                        </motion.button>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center gap-1.5 px-4 py-2 text-xs"
                          style={{ border: "1px solid rgba(232,237,245,0.1)", color: "#5A7A9A" }}
                        >
                          <Github size={11} />
                          GitHub
                        </motion.button>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
          ))}
        </div>
        )}

        {/* Footer note */}
        <div className="pb-16 text-center">
          <p className="text-xs" style={{ color: "#2A3A4A" }}>
            Selected work from UC San Diego Rady and independent projects
          </p>
        </div>
      </div>
    </div>
  );
}
