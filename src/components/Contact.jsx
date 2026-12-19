import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data.js";

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <div className="contact-card">
          <h3>Let's work together</h3>
          <p>I am looking for backend and full-stack roles. Email is the quickest way to reach me.</p>
          <a className="btn primary pulse" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </Reveal>
      <footer className="footer">&copy; {new Date().getFullYear()} {profile.name}</footer>
    </Section>
  );
}
