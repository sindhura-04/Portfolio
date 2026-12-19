import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { featured, otherProjects } from "../data.js";

// One component used for every project card.
// Featured projects have "about" and "features"; small projects just have "text".
function Project({ p, big }) {
  return (
    <article className={big ? "card project big" : "card project"}>
      <h3>{p.title}</h3>
      {p.subtitle && <p className="sub">{p.subtitle}</p>}
      {p.badge && <p className="badge">{p.badge}</p>}

      {p.text && <p>{p.text}</p>}
      {p.about && p.about.map((para) => <p key={para}>{para}</p>)}

      {p.features && (
        <>
          <h4 className="feat-title">Key features and contributions</h4>
          <ul className="features">
            {p.features.map(([label, desc]) => (
              <li key={label}><strong>{label}:</strong> {desc}</li>
            ))}
          </ul>
        </>
      )}

      <ul className="chips small">
        {p.tech.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {p.link && <a className="link" href={p.link} target="_blank" rel="noreferrer">{p.linkText} ↗</a>}
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      {featured.map((p, i) => (
        <Reveal key={p.title} delay={i * 80}><Project p={p} big /></Reveal>
      ))}
      <h3 className="minor">More projects</h3>
      <div className="grid">
        {otherProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}><Project p={p} /></Reveal>
        ))}
      </div>
    </Section>
  );
}