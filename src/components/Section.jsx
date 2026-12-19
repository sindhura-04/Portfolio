import Reveal from "./Reveal.jsx";

// Every section: an id (for nav links), an animated heading, and its content.
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <Reveal><h2 className="section-title">{title}</h2></Reveal>
      {children}
    </section>
  );
}
