import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { timeline } from "../data.js";

// Work and education shown as one timeline (newest first).
export default function Journey() {
  return (
    <Section id="journey" title="Experience and education">
      <ol className="timeline">
        {timeline.map((t, i) => (
          <li key={t.title}>
            <Reveal delay={i * 120}>
              <div className="card">
                <p className="kind">{t.kind}{t.when ? `, ${t.when}` : ""}</p>
                <h3>{t.title}</h3>
                <p className="place">{t.place}</p>
                <p>{t.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
