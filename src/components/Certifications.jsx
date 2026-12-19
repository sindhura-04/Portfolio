import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { keyCerts, contest, otherCerts } from "../data.js";

const base = import.meta.env.BASE_URL; // "/Portfolio/" when published

// One certificate card: picture on top, details below. Clicking opens the full file.
function Cert({ c, tag, color }) {
  return (
    <a className="card cert" href={base + c.file} target="_blank" rel="noreferrer" style={{ "--c": color }}>
      <div className="cert-img">
        <img src={base + c.thumb} alt={`${c.title} certificate`} loading="lazy" />
        {tag && <span className="tag">{tag}</span>}
      </div>
      <div className="cert-info">
        <h3>{c.title}</h3>
        <p>{c.by}</p>
        <p className="badge">{c.when} · View certificate ↗</p>
      </div>
    </a>
  );
}

export default function Certifications() {
  const colors = ["#7c3aed", "#ec4899", "#f59e0b", "#06b6d4", "#10b981"];
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid wide">
        {keyCerts.map((c, i) => <Reveal key={c.title} delay={i * 100}><Cert c={c} tag="Key course" color={colors[i]} /></Reveal>)}
        {contest.map((c) => <Reveal key={c.title} delay={200}><Cert c={c} tag="Contest" color={colors[2]} /></Reveal>)}
      </div>
      <h3 className="minor">Internships and short programs</h3>
      <div className="grid wide">
        {otherCerts.map((c, i) => <Reveal key={c.title} delay={i * 100}><Cert c={c} color={colors[(i + 3) % 5]} /></Reveal>)}
      </div>
    </Section>
  );
}
