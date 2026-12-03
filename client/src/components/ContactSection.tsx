/*
 * Contact: the close, on the ink band. The plain ways to reach Abdullah on the left,
 * the "ask my agent" command line on a printed sheet on the right, then the mast footer.
 * #testimonials now marks the LinkedIn recommendations line, where real references live.
 */

import { useRef, useState, useEffect } from "react";
import { Linkedin, Github } from "lucide-react";

const agentResponses: Record<string, string> = {
  "What is your core expertise?":
    "Abdullah bridges the gap between Marketing Strategy and Data Science. His core expertise lies in Bayesian Marketing Mix Modeling (MMM), causal inference, and building agentic systems using LLMs and MCP to measure and optimize $30M+ media portfolios.",
  "What tools do you use?":
    "His primary stack includes Python, PyMC for probabilistic programming, SQL, Next.js for agentic frontends, and the Model Context Protocol (MCP) for LLM integrations.",
  "Are you open to work?":
    "Yes. Abdullah is currently completing his MSBA at UC San Diego (STEM-designated) and is actively targeting Marketing Science, Measurement, and Applied AI roles across the US and MENA regions.",
};

const welcome = (
  <span>
    $ init profile --agent
    <br />
    <span className="agent__ok">Loading candidate data… [OK]</span>
    <br />
    Type <span className="agent__key">/help</span> to see available commands, or pick a question below.
  </span>
);

function AgentTerminal() {
  const [history, setHistory] = useState<{ type: "cmd" | "resp" | "sys"; text: React.ReactNode }[]>([
    { type: "sys", text: welcome },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [history, isTyping]);

  const handleCommand = (cmd: string) => {
    if (!cmd.trim()) return;

    setHistory((prev) => [...prev, { type: "cmd", text: cmd }]);
    setInput("");
    setIsTyping(true);

    const command = cmd.toLowerCase().trim();
    let responseText: React.ReactNode = "";

    setTimeout(() => {
      if (command === "/help") {
        responseText = (
          <div>
            Available commands:
            <br />
            <span className="agent__key">/resume</span>: download the PDF resume
            <br />
            <span className="agent__key">/email</span>: send an email
            <br />
            <span className="agent__key">/skills</span>: list core expertise
            <br />
            <span className="agent__key">/clear</span>: clear the terminal
          </div>
        );
      } else if (command === "/resume") {
        responseText = <span className="agent__ok">Downloading Abdullah_Aljarallah_Resume.pdf…</span>;
        window.open("/Abdullah_Aljarallah_Resume.pdf", "_blank");
      } else if (command === "/email") {
        responseText = <span className="agent__ok">Opening mail client…</span>;
        window.location.href = "mailto:mr.a.aljarallah@gmail.com";
      } else if (command === "/skills") {
        responseText = "Bayesian MMM, Causal Inference, Python, PyMC, Streamlit, Claude/MCP Agent Design.";
      } else if (command === "/clear") {
        setHistory([{ type: "sys", text: welcome }]);
        setIsTyping(false);
        return;
      } else if (agentResponses[cmd]) {
        responseText = agentResponses[cmd];
      } else {
        responseText = <span className="agent__err">Command not found: {cmd}. Type /help for options.</span>;
      }

      setHistory((prev) => [...prev, { type: "resp", text: responseText }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="agent crop crop--sheet">
      <div className="agent__head">
        <h3 className="agent__title">Ask my agent</h3>
        <span className="label">agent@ajq8</span>
      </div>

      <div className="agent__body" ref={bodyRef} aria-live="polite">
        {history.map((entry, idx) => (
          <div key={idx}>
            {entry.type === "cmd" ? (
              <div>
                <span className="agent__prompt">guest@ajq8:~$</span> <span className="agent__cmd">{entry.text}</span>
              </div>
            ) : (
              <div>{entry.text}</div>
            )}
          </div>
        ))}

        {isTyping && (
          <div>
            <span className="agent__caret keep-motion" aria-label="The agent is answering" />
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
          }}
          className="agent__form"
        >
          <label htmlFor="term-input" className="agent__prompt">
            guest@ajq8:~$
          </label>
          <input
            id="term-input"
            autoComplete="off"
            type="text"
            value={input}
            disabled={isTyping}
            onChange={(e) => setInput(e.target.value)}
            className="agent__input"
          />
        </form>
      </div>

      <div className="agent__chips">
        {Object.keys(agentResponses).map((q) => (
          <button key={q} type="button" className="chip" disabled={isTyping} onClick={() => handleCommand(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const toTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section id="contact" className="section band" aria-labelledby="contact-title">
        <div className="container contact">
          <div>
            <h2 id="contact-title">Let’s build something data-driven</h2>
            <p className="contact__lead">
              Whether you’re looking for a business analytics expert, a marketing strategist, or someone who can
              bridge the gap between data and decisions, I’d love to connect.
            </p>

            <ul className="contact__list">
              <li>
                <a href="mailto:mr.a.aljarallah@gmail.com" className="contact__item">
                  <span>Email</span>
                  <span>mr.a.aljarallah@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="contact__item">
                  <span>Based in</span>
                  <span>San Diego, CA</span>
                </div>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/abdullah-aljarallah-a72512b7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__item"
                >
                  <span>LinkedIn</span>
                  <span>abdullah-aljarallah</span>
                </a>
              </li>
              <li>
                <a href="https://github.com/rsm-aaljarallah" target="_blank" rel="noopener noreferrer" className="contact__item">
                  <span>GitHub</span>
                  <span>rsm-aaljarallah</span>
                </a>
              </li>
              <li id="testimonials">
                <a
                  href="https://www.linkedin.com/in/abdullah-aljarallah-a72512b7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__item"
                >
                  <span>References</span>
                  <span>View LinkedIn recommendations</span>
                </a>
              </li>
            </ul>

            <div className="actions contact__actions">
              <a href="mailto:mr.a.aljarallah@gmail.com" className="btn btn--primary crop">
                Email me
              </a>
              <a href="/Abdullah_Aljarallah_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn crop">
                Resume
              </a>
            </div>
          </div>

          <AgentTerminal />
        </div>
      </section>

      <footer className="mast" aria-label="Footer">
        <div className="container">
          <p className="mast__mark">ajq8</p>
          <div className="mast__row">
            <ul className="mast__links">
              <li>
                <a href="#hero" onClick={toTop}>
                  Back to the top
                </a>
              </li>
              <li>
                <a href="/projects">All projects</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/abdullah-aljarallah-a72512b7/" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/rsm-aaljarallah" target="_blank" rel="noopener noreferrer">
                  <Github size={16} aria-hidden="true" />
                  GitHub
                </a>
              </li>
            </ul>
            <p className="label num">Abdullah Aljarallah © {new Date().getFullYear()}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
