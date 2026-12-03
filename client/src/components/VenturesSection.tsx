/*
 * Ventures: three printed sheets, one per business, inside the #ventures section in Home.tsx.
 */

const ventures = [
  {
    id: "growthiq",
    name: "GrowthIQ",
    tagline: "Growth & Martech Consultancy",
    location: "Kuwait / GCC",
    period: "2024 to Present",
    role: "Founder",
    description:
      "Growth and martech consultancy advising GCC clients on marketing measurement, attribution, and AI integration.",
    highlights: [
      "Marketing measurement and attribution strategy for GCC brands",
      "AI integration and LLM-augmented workflow design",
    ],
    tags: ["Marketing Science", "AI Integration", "Attribution", "GCC"],
  },
  {
    id: "dive36",
    name: "Dive36 Diving Center",
    tagline: "NAUI-Certified Diving Center",
    location: "Kuwait",
    period: "2013 to Present",
    role: "Co-Founder & NAUI Instructor",
    description: "NAUI-certified diving center. 10+ years of instruction, business operations, and marketing.",
    highlights: ["10+ years of NAUI instruction and business operations", "Full marketing and brand management"],
    tags: ["NAUI", "Diving Instruction", "Business Operations", "Marketing"],
  },
  {
    id: "casa-masira",
    name: "Casa Masira",
    tagline: "Boat Charter & Adventure Tourism",
    location: "Masirah Island, Oman",
    period: "2022 to Present",
    role: "Co-Founder",
    description:
      "Boat charter and adventure tourism business. Run operations, marketing, partnerships, and bookings end-to-end.",
    highlights: [
      "End-to-end operations, marketing, and bookings management",
      "Partnership development in Oman's adventure tourism sector",
    ],
    tags: ["Tourism", "Operations", "Marketing", "Oman"],
  },
];

export default function VenturesSection() {
  return (
    <>
      <div className="head">
        <h2 id="ventures-title">Side ventures</h2>
        <p className="lead">Three independent businesses built and operated alongside a full-time career.</p>
      </div>

      <div className="sheets">
        {ventures.map((v) => (
          <article key={v.id} className="sheet crop" aria-labelledby={`venture-${v.id}`}>
            <h3 id={`venture-${v.id}`} className="sheet__name">
              {v.name}
            </h3>
            <p className="sheet__tagline">{v.tagline}</p>
            <div className="sheet__meta label">
              <span>{v.role}</span>
              <span>{v.location}</span>
              <span className="num">{v.period}</span>
            </div>
            <p className="sheet__desc">{v.description}</p>
            <ul>
              {v.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="sheet__tags label">{v.tags.join(", ")}</p>
          </article>
        ))}
      </div>
    </>
  );
}
