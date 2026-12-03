/*
 * Skills: the measurement statement, four columns of skills, the stack as one line.
 * Rendered inside the #skills band in Home.tsx, followed by the certifications table.
 * The old "live posterior" bar chart is gone: its ROI figures were invented for the mock.
 */

const skillCategories = [
  {
    id: "marketing-science",
    title: "Marketing Science",
    skills: ["Bayesian MMM", "Incrementality Testing", "A/B Testing", "Multi-touch Attribution", "Geo-experiments", "Brand & Lift"],
  },
  {
    id: "programming",
    title: "Programming",
    skills: ["Python (pandas, PyMC)", "R & SQL", "Tableau / Power BI", "Streamlit", "Quarto / git"],
  },
  {
    id: "applied-ai",
    title: "Applied AI",
    skills: ["Claude & MCP", "Agent Design", "Prompt Engineering", "RAG Systems"],
  },
  {
    id: "marketing-ops",
    title: "Marketing Ops",
    skills: ["Campaigns ($30M+)", "Digital Analytics", "Performance Marketing", "Agency Management"],
  },
];

const techStack = [
  "Python", "PyMC", "R", "SQL", "Tableau", "Power BI",
  "Streamlit", "Claude", "MCP", "Quarto", "Bayesian MMM", "Arabic",
];

export default function SkillsSection() {
  return (
    <>
      <div className="head">
        <h2 id="skills-title">Skills & expertise</h2>
        <p className="lead">
          A versatile toolkit spanning marketing science, data engineering, applied AI, and strategic leadership.
        </p>
      </div>

      <div className="measure">
        <h3>Measurement & attribution</h3>
        <p>
          Going beyond last-click. Using Marketing Mix Modeling (MMM) and causal inference to uncover the true
          incremental value of media spend across offline and digital channels.
        </p>
      </div>

      <div className="skills">
        {skillCategories.map((cat) => (
          <div key={cat.id} className="skills__col">
            <h3>{cat.title}</h3>
            <ul>
              {cat.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="stack">
        <h3>Tech stack & tools</h3>
        <p className="stack__list">{techStack.join(", ")}</p>
      </div>
    </>
  );
}
