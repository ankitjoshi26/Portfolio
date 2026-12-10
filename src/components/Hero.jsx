import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown, Instagram } from "lucide-react";
import { profile } from "../data/portfolio";
import { Btn } from "./ui";
const socials = [[Github, profile.github, "GitHub"], [Linkedin, profile.linkedin, "LinkedIn"], [Instagram, profile.instagram, "Instagram"], [Mail, `mailto:${profile.email}`, "Email"]];export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
      <div className="grid-bg absolute inset-0" />
      <motion.div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-cobalt/25 blur-3xl" animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 14, repeat: Infinity }} />
      <motion.div className="absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-mint/25 blur-3xl" animate={{ x: [0, -40, 0], y: [0, -30, 0] }} transition={{ duration: 16, repeat: Infinity }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-mint" /> Open to full-time roles
          </motion.p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl" aria-label={profile.name}>
            {profile.name.split(" ").map((w, wi) => (
              <span key={wi} className="mr-4 inline-block whitespace-nowrap">
                {w.split("").map((c, i) => (
                  <motion.span key={i} className="inline-block" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + (wi * 6 + i) * 0.04, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>{c}</motion.span>))}
              </span>))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-5 font-display text-xl font-bold text-cobalt sm:text-2xl">{profile.title}</motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-5 max-w-lg text-lg opacity-75">{profile.summary}</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-8 flex flex-wrap gap-3">
            <Btn href={profile.resumePath} download><FileDown size={18} /> Download resume</Btn>
            <Btn href="#contact" variant="ghost">Contact me</Btn>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-8 flex gap-3">
            {socials.map(([Icon, href, label]) => (
              <motion.a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} whileHover={{ y: -4, scale: 1.08 }} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-sm transition hover:text-cobalt"><Icon size={20} /></motion.a>))}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} className="hidden lg:block">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="rounded-3xl bg-dusk p-6 font-mono text-sm leading-7 text-white/90 shadow-2xl shadow-cobalt/30">
            <div className="mb-4 flex gap-2"><i className="h-3 w-3 rounded-full bg-red-400" /><i className="h-3 w-3 rounded-full bg-yellow-300" /><i className="h-3 w-3 rounded-full bg-mint" /></div>
            <p><span className="text-cobalt/90" style={{ color: "#8E9BFF" }}>const</span> ankit = {"{"}</p>
            <p className="pl-5">role: <span className="text-mint">"Full Stack Developer"</span>,</p>
            <p className="pl-5">stack: <span className="text-mint">["React", "Node", "MongoDB"]</span>,</p>
            <p className="pl-5">solves: <span className="text-mint">"problems, daily"</span>,</p>
            <p className="pl-5">openToWork: <span style={{ color: "#8E9BFF" }}>true</span>,</p>
            <p>{"}"};</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
