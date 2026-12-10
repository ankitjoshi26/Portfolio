import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data/portfolio";
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-chalk/85 py-3 shadow-sm backdrop-blur-lg" : "py-5"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-xl font-extrabold">{profile.name.split(" ")[0]}<span className="text-cobalt">.</span></a>
        <nav className="hidden gap-8 md:flex">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="font-medium opacity-70 transition hover:text-cobalt hover:opacity-100">{n}</a>)}</nav>
        <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>{open && (
        <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden md:hidden">
          <div className="flex flex-col gap-4 px-5 py-5">{nav.map((n) => <a key={n} onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className="text-lg font-medium">{n}</a>)}</div>
        </motion.nav>)}</AnimatePresence>
    </motion.header>
  );
}
