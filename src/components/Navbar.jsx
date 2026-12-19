import { useEffect, useState } from "react";

const links = ["About", "Skills", "Projects", "Journey", "Certifications", "Contact"];

export default function Navbar({ theme, toggleTheme }) {
  const [progress, setProgress] = useState(0); // how far down the page we are (0-100)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="logo">Sindhura</a>
      <nav>
        {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
      </nav>
      <button className="theme-btn" onClick={toggleTheme} aria-label="Switch light or dark theme">
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
      <div className="progress" style={{ width: `${progress}%` }} />
    </header>
  );
}
