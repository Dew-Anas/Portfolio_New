import { motion } from "motion/react";
import { aboutParagraphs, aboutFacts } from "../data/about";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

export default function About() {
  return (
    <section id="about" className="px-6 py-32">
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            <span className="text-lime">03</span> — About
          </p>

          <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-none tracking-tight">
            A little about{" "}
            <span className="font-serif font-normal italic text-violet">
              me
            </span>
          </h2>

          <dl className="mt-12 border-t border-border">
            {aboutFacts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-3 gap-4 border-b border-border py-4"
              >
                <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                  {fact.label}
                </dt>
                <dd className="col-span-2 text-sm text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-7 md:pt-24">
          {aboutParagraphs.map((text, i) => (
            <motion.p
              key={i}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.1 }}
              className={
                i === 0
                  ? "font-serif text-3xl italic leading-snug text-ink md:text-4xl"
                  : "mt-8 max-w-xl text-lg text-muted"
              }
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
