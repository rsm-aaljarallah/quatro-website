/*
 * Experience: the record as rows under an ink rule.
 * The dates on the left, the role, the institution and what was done on the right.
 */

const experiences = [
  {
    id: 1,
    role: "Public Relations Specialist",
    company: "Public Institution for Social Security (PIFSS)",
    period: "December 2020 to Present",
    type: "Current",
    description:
      "Designed and led digital transformation and strategic communications for Kuwait's social security institution.",
    achievements: [
      "Designed and led the digital transformation strategy that drove email adoption from 0% to 100% across 3,000+ employees in three months, tracked across 20+ departments",
      "Built the institution's first comprehensive marketing calendar, content guidelines, and measurement framework for internal and external communications",
      "Created and launched an internal high-performance recognition program with HR, increasing measurable employee engagement",
    ],
    tags: ["Power BI", "Tableau", "Change Management", "Content Operations"],
  },
  {
    id: 2,
    role: "Marketing Analyst",
    company: "Kuwait Finance House (KFH)",
    period: "September 2017 to December 2020",
    type: "3 Years",
    description:
      "Managed a $30M+ annual marketing portfolio across Group Retail Banking, Group Corporate Banking, and Private Banking divisions.",
    achievements: [
      "Pioneered KFH's first-ever European marketing campaign: delivered measurable ROI lift and earned an early promotion",
      "Allocated budgets across digital, OOH, print, sponsorships, and events using campaign performance data and post-buy analysis, the operational foundation for the later move into Marketing Mix Modeling",
      "Developed segmentation-driven strategies that increased product adoption and customer engagement across multiple banking products",
    ],
    tags: ["Excel", "Agency Reporting", "Campaign Analytics", "Adobe Analytics"],
  },
  {
    id: 3,
    role: "Account Manager",
    company: "Xerox, Alghanim Industries",
    period: "June 2016 to September 2017",
    type: "1.5 Years",
    description:
      "Generated KD 3M (~$10M USD) in revenue through tender management, smart workflow solutions, and B2B account expansion.",
    achievements: [
      "Consistently exceeded sales targets by identifying customer needs and delivering tailored proposals",
      "Built C-suite relationships across Kuwaiti corporates, ministries, and family offices",
    ],
    tags: ["B2B Sales", "Tender Management", "Account Management", "Smart Workflows"],
  },
  {
    id: 4,
    role: "Volunteer Guide",
    company: "Kuwait Scientific Center",
    period: "June 2007",
    type: "Volunteer",
    description: "Provided educational guidance to visitors through the aquarium's three distinct environmental zones.",
    achievements: [
      "Guided visitors through three distinct aquarium environmental zones",
      "Delivered engaging educational descriptions of marine and wildlife",
    ],
    tags: ["Education", "Public Engagement", "Marine Life"],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <div className="head">
          <h2 id="experience-title">Professional journey</h2>
          <p className="lead">
            Over a decade of experience across public relations, banking, enterprise technology, and entrepreneurship.
          </p>
        </div>

        <ol className="roles set" reversed>
          {experiences.map((exp) => (
            <li key={exp.id} className="role">
              <div className="role__when label">
                <time className="num">{exp.period}</time>
                <span>{exp.type}</span>
              </div>
              <article>
                <h3>{exp.role}</h3>
                <p className="role__company">{exp.company}</p>
                <p className="role__desc">{exp.description}</p>
                <ul className="role__list">
                  {exp.achievements.map((ach) => (
                    <li key={ach}>{ach}</li>
                  ))}
                </ul>
                <p className="role__tags label">{exp.tags.join(", ")}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
