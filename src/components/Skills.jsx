import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { skills } from "../data.js";

// Each skill group gets its own colour from this list (see .skill-row in the CSS).
const colors = ["#7c3aed", "#ec4899", "#f59e0b", "#06b6d4", "#10b981"];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 100}>
            <div className="skill-card" style={{ "--c": colors[i % colors.length] }}>
              <h3>{s.group}</h3>
              <ul className="chips">
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
