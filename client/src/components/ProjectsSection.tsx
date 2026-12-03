/*
 * Work: the lead project opened as a case, then the rest as an index.
 * The `projects` array is also read by ProjectViewer.tsx; keep its shape.
 * Rows link to /projects/:id and hand their thumbnail to the view transition.
 */

import { useLocation } from "wouter";
import { flushSync } from "react-dom";

export const projects = [
  {
    id: "equiledger",
    title: "EquiLedger",
    type: "Personal · Live App",
    coverImage: "/project_equiledger.png",
    tags: ["React", "TypeScript", "Turso", "PWA"],
    url: "https://equiledger.ajq8.com",
    summary: {
      problem:
        "Splitwise capped its free tier (3 to 5 expenses a day, ads, paywalled essentials), making it unusable for casual group trips and dinners.",
      approach:
        "Built a frictionless, account-free expense splitter: share a link, log unlimited bills with four split types, and auto-settle with a greedy debt-simplification algorithm. Money is stored as integer cents to avoid rounding errors.",
      stack: ["React", "TypeScript", "Express", "libSQL / Turso", "Vite PWA", "Vercel"],
      result:
        "An installable PWA on Vercel + Turso (no sign-up, no caps, no ads) that settles any group in at most n-1 payments.",
    },
  },
  {
    id: "macys-ai-coworker",
    title: "Macy's AI Marketing Coworker",
    type: "Team Project",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_macys_dark-YCoRpRaiXXvckqiTxdGxXu.webp",
    tags: ["Next.js", "Python", "LLMs", "RAG"],
    summary: {
      problem: "Macy's media buyers spent 6+ hours weekly parsing scattered excel sheets to optimize $30M campaigns.",
      approach: "Built a RAG-powered LLM agent (Next.js + Python + Claude) that ingests live Campaign Manager 360 data.",
      stack: ["Next.js", "React", "Python", "FastAPI", "Anthropic API", "Vector DB"],
      result: "Reduced reporting time by 85%, enabling real-time conversational queries on campaign performance."
    }
  },
  {
    id: "bayesian-mmm-capstone",
    title: "Bayesian MMM Capstone",
    type: "Capstone",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_bayesian_mmm_dark-8h6Z9jLEykDH87WB3DNfaJ.webp",
    tags: ["Bayesian MMM", "PyMC", "Streamlit"],
    summary: {
      problem: "Traditional MMM fails to account for prior business knowledge and outputs point estimates with no uncertainty bounds.",
      approach: "Developed a Bayesian hierarchical model using PyMC to incorporate adstock and diminishing returns.",
      stack: ["Python", "PyMC", "ArviZ", "Streamlit", "Pandas"],
      result: "Achieved 15% better out-of-sample prediction and provided actionable ROAS distributions for executives."
    }
  },
  {
    id: "neural-vault",
    title: "Neural Vault",
    type: "Personal",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_neural_vault_dark-2mhf8LzFiG7ZVxkooSr2up.webp",
    tags: ["Claude MCP", "Obsidian", "Agent Design"],
    summary: {
      problem: "Personal knowledge graphs in Obsidian were static and required manual querying.",
      approach: "Implemented the Model Context Protocol (MCP) to allow Claude Desktop to natively read and write to the Obsidian vault.",
      stack: ["TypeScript", "Node.js", "MCP", "Obsidian", "Claude API"],
      result: "Created a 'second brain' that autonomously summarizes notes and connects disparate ideas."
    }
  },
  {
    id: "ab-testing",
    title: "A/B Testing a CTA",
    type: "Academic",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_ab_testing_dark-aVeFLTSn9xgTBaEjfKywrK.webp",
    tags: ["A/B Testing", "Statistics", "Python"],
    url: "/projects/ab-testing.html",
    summary: {
      problem: "Understanding statistical significance in the context of e-commerce conversion rates.",
      approach: "Simulated and analyzed frequentist A/B testing frameworks focusing on Type I and Type II errors.",
      stack: ["Python", "SciPy", "Statsmodels", "Matplotlib"],
      result: "Generated a reproducible QMD report demonstrating power analysis and minimum detectable effects."
    }
  },
  {
    id: "card-krueger",
    title: "Card & Krueger Replication",
    type: "Academic",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_card_krueger_dark-EasqFTyftE8hLKBDYy6gKm.webp",
    tags: ["Causal Inference", "DiD", "Economics"],
    url: "/projects/hw2.html",
    summary: {
      problem: "Replicating the seminal 1994 economics paper on minimum wage effects using modern data tools.",
      approach: "Applied Difference-in-Differences (DiD) methodology to analyze fast-food employment data in NJ and PA.",
      stack: ["R", "Tidyverse", "Fixest", "ggplot2"],
      result: "Successfully replicated the original findings showing no employment drop following a minimum wage hike."
    }
  },
  {
    id: "poisson-mle",
    title: "Poisson MLE",
    type: "Academic",
    coverImage: "https://d2xsxph8kpxj0f.cloudfront.net/114078457/ULQx4AJViqVMVWnbawSWeU/project_poisson_mle_themed-TXwTh4uFv8vjdn64XEY6sb.webp",
    tags: ["MLE", "Optimization", "Plotly"],
    url: "/projects/hw3-mle.html",
    summary: {
      problem: "Modeling count data (software/patent awards) which violates standard OLS assumptions.",
      approach: "Derived and implemented a Maximum Likelihood Estimator for a Poisson regression model from scratch.",
      stack: ["Python", "NumPy", "SciPy Optimize", "Plotly"],
      result: "Built an interactive visualization of the log-likelihood surface to demonstrate convergence."
    }
  },
  {
    id: "key-drivers",
    title: "Key Drivers Analysis",
    type: "Academic",
    coverImage: "/key_drivers_abstract.png",
    tags: ["Random Forest", "Python", "Feature Importance"],
    summary: {
      problem: "Identifying which brand perception variables most strongly influence overall customer satisfaction in survey data.",
      approach: "Used Random Forest feature importance and linear regression coefficients to allocate impact across highly correlated variables.",
      stack: ["Python", "scikit-learn", "Pandas", "Shapley Values"],
      result: "Isolated the top 3 high-leverage drivers, providing clear strategic recommendations for marketing interventions."
    }
  },
];

// A cover that fails to load leaves its frame as plain paper instead of a broken-image icon.
const markBroken = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.dataset.broken = "true";
};

export default function ProjectsSection() {
  const [, setLocation] = useLocation();

  const handleNavigate = (e: React.MouseEvent<HTMLElement>, projectId: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const img = e.currentTarget.querySelector("img");

    // Clear previous view transition names
    document.querySelectorAll(".project-thumbnail").forEach((el) => {
      (el as HTMLElement).style.viewTransitionName = "";
    });

    if (img) {
      img.style.viewTransitionName = "project-hero";
    }

    if (!(document as any).startViewTransition) {
      setLocation(`/projects/${projectId}`);
      return;
    }

    (document as any).startViewTransition(() => {
      flushSync(() => {
        setLocation(`/projects/${projectId}`);
      });
    });
  };

  const [lead, ...rest] = projects;

  return (
    <section id="projects" className="section" aria-labelledby="work-title">
      <div className="container">
        <div className="head">
          <h2 id="work-title">Selected work</h2>
        </div>

        <article className="case" aria-labelledby={`case-${lead.id}`}>
          <div>
            <h3 id={`case-${lead.id}`} className="case__title">
              {lead.title}
            </h3>
            <p className="case__type label">{lead.type}</p>
            <dl className="case__facts set">
              <div className="case__fact">
                <dt>Problem</dt>
                <dd>{lead.summary.problem}</dd>
              </div>
              <div className="case__fact">
                <dt>Approach</dt>
                <dd>{lead.summary.approach}</dd>
              </div>
              <div className="case__fact">
                <dt>Result</dt>
                <dd>{lead.summary.result}</dd>
              </div>
              <div className="case__fact">
                <dt>Stack</dt>
                <dd>{lead.summary.stack.join(", ")}</dd>
              </div>
            </dl>
            <div className="actions">
              {lead.url && (
                <a href={lead.url} target="_blank" rel="noopener noreferrer" className="btn btn--primary crop">
                  Open the live app
                </a>
              )}
              <a href={`/projects/${lead.id}`} onClick={(e) => handleNavigate(e, lead.id)} className="btn crop">
                Read the case
              </a>
            </div>
          </div>
          <figure className="case__figure">
            <div className="case__frame crop crop--sheet">
              <img src={lead.coverImage} alt={`${lead.title}, cover`} className="project-thumbnail" onError={markBroken} />
            </div>
            <figcaption className="case__caption label">
              <span>{lead.tags.join(", ")}</span>
              <span className="ratio num">4:3</span>
            </figcaption>
          </figure>
        </article>

        <ul className="index set" aria-label="More projects">
          {rest.map((project) => (
            <li key={project.id}>
              <a
                href={`/projects/${project.id}`}
                onClick={(e) => handleNavigate(e, project.id)}
                className="index__row"
              >
                <h3 className="index__title">{project.title}</h3>
                <span className="index__meta">{project.type}</span>
                <span className="index__meta">{project.tags.join(", ")}</span>
                <span className="index__thumb">
                  <img src={project.coverImage} alt="" loading="lazy" className="project-thumbnail" onError={markBroken} />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="index__more">
          <a href="/projects" className="text-link">
            View the full portfolio
          </a>
        </p>
      </div>
    </section>
  );
}
