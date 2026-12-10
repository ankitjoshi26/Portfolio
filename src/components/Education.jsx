import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolio";
import { Reveal, Section } from "./ui";
export default function Education() {
  return (
    <Section id="education" title="Education" className="bg-white">
      <ol className="relative ml-4 border-l-2 border-cobalt/20">
        {education.map((e, i) => (
          <li key={e.degree} className="mb-10 ml-8 last:mb-0">
            <span className="absolute -left-[17px] grid h-8 w-8 place-items-center rounded-full bg-cobalt text-white"><GraduationCap size={16} /></span>
            <Reveal delay={i * 0.1}><div className="rounded-3xl bg-chalk p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cobalt/10">
              <p className="text-sm font-semibold text-cobalt">{e.period}</p>
              <h3 className="font-display text-xl font-bold">{e.degree}</h3>
              <p className="opacity-80">{e.school}</p><p className="mt-2 text-sm opacity-60">{e.note}</p></div></Reveal>
          </li>))}
      </ol>
    </Section>
  );
}
