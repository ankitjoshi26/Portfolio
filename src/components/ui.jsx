import { motion } from "framer-motion";
export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
);
export const Section = ({ id, title, intro, children, className = "" }) => (
  <section id={id} className={`relative py-24 md:py-32 ${className}`}>
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal><h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
        {intro && <p className="mt-4 max-w-xl text-lg opacity-70">{intro}</p>}</Reveal>
      <div className="mt-12">{children}</div>
    </div>
  </section>
);
export const Btn = ({ variant = "solid", className = "", children, ...p }) => {
  const styles = { solid: "bg-cobalt text-white shadow-lg shadow-cobalt/30", ghost: "border border-ink/15 bg-white/60 backdrop-blur", light: "bg-white text-ink" }[variant];
  return (<motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
    className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold ${styles} ${className}`} {...p}>{children}</motion.a>);
};
