import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "../data/portfolio";
import { Reveal, Section } from "./ui";
const Link = ({ href, icon: Icon, label }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"><Icon size={16} />{label}</a>
  : <span className="inline-flex items-center gap-1.5 text-sm opacity-40"><Icon size={16} />{label} soon</span>;
export default function Projects() {
  return (
    <Section id="projects" title="Selected projects" intro="Things I've built and am building. Swap in your own in data/portfolio.js." className="bg-white">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.1}>
            <motion.article whileHover="hover" className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-chalk transition hover:shadow-2xl hover:shadow-cobalt/15">
              <div className="relative h-44 overflow-hidden">
                <motion.div variants={{ hover: { scale: 1.08 } }} transition={{ duration: 0.5 }} className="grid h-full place-items-center" style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }}>
                  {p.image ? <img src={p.image} alt={p.title} className="h-full w-full object-cover" /> : <span className="font-display text-6xl font-extrabold text-white/90">{p.title[0]}</span>}
                </motion.div>
                <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${p.status === "In progress" ? "bg-mint text-ink" : "bg-white/90"}`}>{p.status}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 flex-1 opacity-70">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="rounded-full bg-white px-3 py-1 text-xs font-medium">{t}</span>)}</div>
                <div className="mt-5 flex gap-5"><Link href={p.github} icon={Github} label="GitHub" /><Link href={p.live} icon={ExternalLink} label="Live demo" /></div>
              </div>
            </motion.article>
          </Reveal>))}
      </div>
    </Section>
  );
}
