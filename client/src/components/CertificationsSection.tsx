/*
 * Certifications: a table, one row per issuer or field, inside the #skills band.
 * Keeps the #certifications anchor.
 */

const certGroups = [
  {
    id: "datacamp",
    title: "DataCamp",
    certs: ["Machine Learning Fundamentals", "Data Manipulation with Python", "Statistical Analysis & Modeling", "Data Science for Business"],
  },
  {
    id: "applied-ai",
    title: "Applied AI",
    certs: ["Fine-Tuning Language Models for Business Tasks", "Generative AI for Business"],
  },
  {
    id: "marketing",
    title: "Marketing",
    certs: ["Strategic Marketing Planning", "Digital Marketing", "Social Media Marketing", "Innovative Thinking"],
  },
  {
    id: "other",
    title: "Other",
    certs: ["NAUI Instructor"],
  },
];

export default function CertificationsSection() {
  return (
    <div id="certifications" className="certs">
      <div className="head">
        <h2>Courses & certifications</h2>
        <p className="lead">Continuous learning across AI, data science, and business strategy.</p>
      </div>
      <table className="certs__table">
        <tbody>
          {certGroups.map((group) => (
            <tr key={group.id}>
              <th scope="row">{group.title}</th>
              <td>
                <ul>
                  {group.certs.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
