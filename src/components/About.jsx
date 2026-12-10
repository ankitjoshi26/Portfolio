import { profile } from "../data/portfolio";
import { Reveal, Section } from "./ui";
export default function About() {
  return (
    <Section id="about" title="Hi, I'm Ankit." className="bg-white">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed opacity-80">{profile.about.map((p, i) => <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>)}</div>
        <div className="grid gap-4">{profile.facts.map(([k, v], i) => (
          <Reveal key={k} delay={i * 0.1}><div className="rounded-3xl bg-chalk p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cobalt/10">
            <p className="text-sm opacity-60">{k}</p><p className="font-display text-2xl font-bold">{v}</p></div></Reveal>))}</div>
      </div>
    </Section>
  );
}
