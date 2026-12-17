import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  BarChart3,
  Database,
  Cpu,
  Mail,
  Linkedin,
  Copy,
  Check,
} from "lucide-react";

interface AdvisoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const tracks = [
  {
    id: "mmm",
    title: "Marketing Science & Bayesian MMM",
    subtitle: "Attribution · Incrementality · Budget Allocation",
    description:
      "Measure true channel ROI with PyMC Bayesian Mix Modeling, causal inference, and executive decision dashboards built for $1M–$30M+ media portfolios.",
    icon: BarChart3,
    subject: "Advisory Inquiry: Marketing Measurement & Bayesian MMM",
  },
  {
    id: "lakehouse",
    title: "Databricks Lakehouse & BI Systems",
    subtitle: "Unity Catalog · Delta Lake · AI/BI · Genie",
    description:
      "Design governed medallion pipelines with automated quality checks, Kimball star schemas, executive AI/BI dashboards, and natural-language Genie workspaces.",
    icon: Database,
    subject: "Advisory Inquiry: Databricks Lakehouse & BI Systems",
  },
  {
    id: "ai",
    title: "Applied AI & Agentic Workflows",
    subtitle: "RAG · FastMCP · LLM Evaluation · Automation",
    description:
      "Build reliable AI coworkers combining deterministic automation, domain RAG retrieval, and human-in-the-loop governance for marketing and operations teams.",
    icon: Cpu,
    subject: "Advisory Inquiry: Applied AI & Agentic Workflows",
  },
];

export default function AdvisoryModal({ isOpen, onClose }: AdvisoryModalProps) {
  const [selectedId, setSelectedId] = useState<string>("mmm");
  const [copied, setCopied] = useState<boolean>(false);

  if (typeof document === "undefined") return null;

  const activeTrack = tracks.find((t) => t.id === selectedId) ?? tracks[0];
  const mailtoHref = `mailto:mr.a.aljarallah@gmail.com?subject=${encodeURIComponent(
    activeTrack.subject
  )}&body=${encodeURIComponent(
    `Hi Abdullah,\n\nI'd like to discuss an advisory engagement around ${activeTrack.title}.\n\nContext / timeline:\n`
  )}`;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("mr.a.aljarallah@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050810]/80 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0A0E1A] border border-[rgba(232,237,245,0.12)] rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.85)] z-10"
          >
            {/* Subtle top cyan hairline */}
            <div
              className="h-0.5 w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(56,189,248,0.8), transparent)",
              }}
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 md:px-8 pt-6 pb-5 border-b border-[rgba(232,237,245,0.08)]">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-cyan-400">
                    GrowthIQ · Independent Advisory
                  </span>
                </div>
                <h2 className="font-['Playfair_Display'] font-bold text-2xl md:text-3xl text-white">
                  Advisory &amp; Consulting
                </h2>
                <p className="font-['Lato'] text-sm text-[#7A8FA8] mt-1">
                  Select a focus area to start a direct conversation — available for US &amp; GCC engagements.
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close advisory modal"
                className="p-2 rounded-full text-[#7A8FA8] hover:text-white hover:bg-[rgba(232,237,245,0.08)] transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Engagement Tracks */}
            <div className="p-6 md:p-8 space-y-3">
              {tracks.map((track) => {
                const Icon = track.icon;
                const isSelected = track.id === selectedId;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedId(track.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-200 flex items-start gap-4 ${
                      isSelected
                        ? "bg-cyan-500/10 border-cyan-400/50 shadow-[0_0_25px_rgba(56,189,248,0.08)]"
                        : "bg-[rgba(15,22,40,0.5)] border-[rgba(232,237,245,0.07)] hover:border-[rgba(232,237,245,0.18)]"
                    }`}
                  >
                    <div
                      className={`p-2.5 rounded-lg flex-shrink-0 mt-0.5 ${
                        isSelected
                          ? "bg-cyan-400/15 text-cyan-300 border border-cyan-400/30"
                          : "bg-[rgba(232,237,245,0.05)] text-[#7A8FA8]"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-['Playfair_Display'] font-bold text-base md:text-lg text-white">
                          {track.title}
                        </h3>
                        <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-cyan-400/80">
                          {track.subtitle}
                        </span>
                      </div>
                      <p className="font-['Lato'] text-xs md:text-sm text-[#8A9AB8] leading-relaxed mt-1.5">
                        {track.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 md:px-8 py-5 border-t border-[rgba(232,237,245,0.08)] bg-[rgba(5,8,16,0.5)]">
              <div className="flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#7A8FA8]">
                <Mail size={13} className="text-cyan-400" />
                <span>mr.a.aljarallah@gmail.com</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[rgba(232,237,245,0.06)] hover:bg-[rgba(232,237,245,0.12)] text-[#B8C8DC] transition-colors"
                >
                  {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.linkedin.com/in/abdullah-aljarallah-a72512b7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[rgba(232,237,245,0.14)] text-[#B8C8DC] text-xs font-['Lato'] font-semibold hover:text-white hover:border-[rgba(232,237,245,0.3)] transition-colors"
                >
                  <Linkedin size={13} />
                  LinkedIn
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cyan-400 text-[#050810] text-xs font-['Lato'] font-bold hover:bg-cyan-300 transition-colors shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                >
                  Start Inquiry
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
