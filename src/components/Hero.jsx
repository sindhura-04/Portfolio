import { useEffect, useState } from "react";
import { profile } from "../data.js";

const roles = ["Backend Developer", "Full-Stack Developer", "Python & Django Developer", "REST API Builder"];

export default function Hero() {
  // Typing effect: show one more letter every 70ms, then erase, then next role.
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[roleIndex];
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(full.slice(0, text.length + 1));
        if (text.length + 1 === full.length) setTimeout(() => setDeleting(true), 1200);
      } else {
        setText(full.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDeleting(false); setRoleIndex((roleIndex + 1) % roles.length); }
      }
    }, deleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <section id="about" className="hero">
      <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
      <div className="hero-text">
        <p className="hello">Hi there, I am <span className="wave">👋</span></p>
        <h1 className="gradient-text">{profile.name}</h1>
        <p className="role">{text}<span className="cursor">|</span></p>
        <p className="intro">{profile.intro}</p>
        <div className="buttons">
          {/* The resume file must be saved as public/resume.pdf */}
          <a className="btn primary" href={`${import.meta.env.BASE_URL}resume.pdf`} download>Download resume</a>
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <div className="photo-wrap">
        <img className="photo" src={`${import.meta.env.BASE_URL}photo.png`} alt="Portrait of Sindhura Lingampally" />
      </div>
    </section>
  );
}
