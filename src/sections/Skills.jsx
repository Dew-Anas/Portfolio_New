
import { motion } from "motion/react";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section label */}
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted sm:text-xs sm:tracking-widest">
          <span className="text-lime">02</span> — Skills
        </p>

        {/* Heading */}
        <h2 className="mt-5 max-w-3xl break-words font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[1.05] tracking-tight sm:mt-6">
          Tools I{" "}
          <span className="font-serif font-normal italic text-violet">
            use to
          </span>{" "}
          build things.
        </h2>

        {/* Skill groups */}
        <ul className="mt-10 border-t border-border sm:mt-12 md:mt-16">
          {skillGroups.map((group, i) => (
            <motion.li
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group grid min-w-0 gap-3 border-b border-border py-5 transition-colors duration-300 sm:gap-4 sm:py-7 md:grid-cols-12 md:py-8 md:hover:pl-4"
            >
              {/* Category */}
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted transition-colors group-hover:text-violet sm:text-xs sm:tracking-widest md:col-span-3">
                {String(i + 1).padStart(2, "0")} / {group.label}
              </span>

              {/* Technologies */}
              <p className="min-w-0 break-words font-display text-xl font-medium leading-relaxed sm:text-2xl sm:leading-snug md:col-span-9 md:text-3xl">
                {group.items.map((item, j) => (
                  <span key={item} className="inline">
                    {item}
                    {j < group.items.length - 1 && (
                      <span className="mx-1.5 text-border sm:mx-3">
                        /
                      </span>
                    )}{" "}
                  </span>
                ))}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
