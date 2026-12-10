import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import { nav, profile } from "../data/portfolio";
export default function Footer() {
  return (
    <footer className="bg-dusk py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
        <p className="text-sm opacity-70">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <nav className="flex flex-wrap justify-center gap-5 text-sm">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="opacity-70 hover:text-mint hover:opacity-100">{n}</a>)}</nav>
        <div className="flex gap-4">{[[Github, profile.github, "GitHub"], [Linkedin, profile.linkedin, "LinkedIn"], [Instagram, profile.instagram, "Instagram"], [Mail, `mailto:${profile.email}`, "Email"]].map(([I, h, l]) => <a key={l} href={h} aria-label={l} target="_blank" rel="noreferrer" className="hover:text-mint"><I size={20} /></a>)}</div>
      </div>
    </footer>
  );
}
