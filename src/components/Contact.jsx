import { useState } from "react";
import { Github, Linkedin, Mail, Send, Instagram } from "lucide-react";
import { profile } from "../data/portfolio";
import { Btn, Reveal, Section } from "./ui";
const field = "w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 outline-none transition focus:border-cobalt focus:ring-4 focus:ring-cobalt/10";
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    if (!profile.formEndpoint) { // no backend configured: open the visitor's email app
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from " + f.name)}&body=${encodeURIComponent(f.message + "\n\n" + f.name + " (" + f.email + ")")}`;
      return;
    }
    setState("sending");
    try {
      const r = await fetch(profile.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(f) });
      if (!r.ok) throw new Error();
      setState("sent"); setF({ name: "", email: "", message: "" });
    } catch { setState("error"); }
  }
  return (
    <Section id="contact" title="Let's work together" intro="I'm open to full-time roles. Send a message and I'll reply soon.">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-4">
          <Btn href={`mailto:${profile.email}`} className="w-full"><Mail size={18} /> {profile.email}</Btn>
          <Btn href={profile.linkedin} target="_blank" rel="noreferrer" variant="ghost" className="w-full"><Linkedin size={18} /> LinkedIn</Btn>
          <Btn href={profile.github} target="_blank" rel="noreferrer" variant="ghost" className="w-full"><Github size={18} /> GitHub</Btn>
          <Btn href={profile.instagram} target="_blank" rel="noreferrer" variant="ghost" className="w-full"><Instagram size={18} /> Instagram</Btn>
        </Reveal>
        <Reveal delay={0.1}><form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <input required className={field} placeholder="Your name" value={f.name} onChange={set("name")} name="name" aria-label="Name" />
          <input required type="email" className={field} placeholder="Your email" value={f.email} onChange={set("email")} name="email" aria-label="Email" />
          <textarea required rows={5} className={field} placeholder="Your message" value={f.message} onChange={set("message")} name="message" aria-label="Message" />
          <button disabled={state === "sending"} className="inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3 font-semibold text-white shadow-lg shadow-cobalt/30 transition hover:-translate-y-0.5 disabled:opacity-60"><Send size={18} />{state === "sending" ? "Sending…" : "Send message"}</button>
          {state === "sent" && <p role="status" className="font-medium text-emerald-600">Message sent. Thanks, I'll be in touch.</p>}
          {state === "error" && <p role="alert" className="font-medium text-red-600">The message didn't send. Email me directly at {profile.email}.</p>}
        </form></Reveal>
      </div>
    </Section>
  );
}
