import { FileText, FileDown } from "lucide-react";
import { profile } from "../data/portfolio";
import { Btn, Reveal, Section } from "./ui";
export default function Resume() {
  return (
    <Section id="resume" title="Resume" className="overflow-hidden bg-dusk text-white">
      <div className="pointer-events-none absolute -right-18 top-8 h-60 w-60 rounded-full bg-cobalt/40 blur-3xl" />
      <Reveal><div className="relative flex flex-col items-start gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur md:flex-row md:items-center md:justify-between md:p-12">
        <div className="flex items-center gap-5"><span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-mint text-ink"><FileText size={30} /></span>
          <div><h3 className="font-display text-2xl font-bold">{profile.name} — Resume</h3></div></div>
        <Btn href={profile.resumePath} download variant="light"><FileDown size={18} /> Download resume</Btn>
      </div></Reveal>
    </Section>
  );
}
