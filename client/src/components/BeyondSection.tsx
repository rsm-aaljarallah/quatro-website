/*
 * Beyond the data: rows under an ink rule, after the ventures. Keeps the #beyond anchor.
 */

const items = [
  {
    title: "Scuba Diving",
    subtitle: "PADI Certified, Kuwait & Red Sea",
    description:
      "Certified diver and co-founder of a dive tourism venture in Kuwait. The ocean is where I disconnect, and where I learned that patience and precision matter as much underwater as they do in analytics.",
  },
  {
    title: "Travel & Culture",
    subtitle: "GCC, Europe, Southeast Asia",
    description:
      "Living and working across Kuwait, Saudi Arabia, and the US has shaped how I think about markets, consumer behavior, and what “local” really means for global brands.",
  },
  {
    title: "Growth Consulting",
    subtitle: "Founder, Independent",
    description:
      "Running a side consulting practice for SMEs in the Gulf, mostly helping founders who are great at their craft but drowning in spreadsheets and gut-feel decisions.",
  },
  {
    title: "Building in Public",
    subtitle: "AI Tools, Knowledge Systems",
    description:
      "Outside class hours I’m building Neural Vault, a personal AI knowledge system using Claude and Obsidian. I treat my own workflow as a product to be measured and improved.",
  },
];

export default function BeyondSection() {
  return (
    <div id="beyond" className="beyond">
      <div className="head">
        <h2>What I do when I’m not modeling</h2>
        <p className="lead">The projects and pursuits that don’t fit on a resume but shape how I think.</p>
      </div>
      <ul className="beyond__list set">
        {items.map((item) => (
          <li key={item.title} className="beyond__row">
            <div>
              <h3>{item.title}</h3>
              <p className="label">{item.subtitle}</p>
            </div>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
