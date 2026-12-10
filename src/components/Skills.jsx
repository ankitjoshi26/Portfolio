import { motion } from "framer-motion";
import { Layout, Server, Database, Coffee, Puzzle } from "lucide-react";
import { skills } from "../data/portfolio";
import { Reveal, Section } from "./ui";
const icons = { Layout, Server, Database, Coffee, Puzzle };
export default function Skills() {
  return (
    <Section id="skills" title="What I work with" intro="Tools I use to take a feature from database to screen.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => { const Icon = icons[s.icon]; return (
          <Reveal key={s.group} delay={i * 0.08}>
            <motion.div whileHover={{ y: -6 }} className="group h-full rounded-3xl border border-ink/5 bg-white p-7 shadow-sm transition hover:shadow-xl hover:shadow-cobalt/10">
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-cobalt/10 text-cobalt transition group-hover:bg-cobalt group-hover:text-white"><Icon size={22} /></span>
              <h3 className="font-display text-xl font-bold">{s.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">{s.items.map((t) => <span key={t} className="rounded-full bg-chalk px-3 py-1 text-sm font-medium">{t}</span>)}</div>
            </motion.div></Reveal>); })}
      </div>
    </Section>
  );
}
