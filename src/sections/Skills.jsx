
import { motion } from "motion/react";
import {
  LuCode,
  LuDatabase,
  LuWrench,
  LuLayers3,
  LuArrowUpRight,
} from "react-icons/lu";
import { skillGroups } from "../data/skills";

const categoryIcons = [
  LuCode,
  LuDatabase,
  LuLayers3,
  LuWrench,
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden px-4 py-20 sm:px-6 sm:py-24 md:px-8 lg:px-10 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-lime/10 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl">

        {/* Section heading */}
        <motion.div {...reveal}>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-xs">
            <span className="text-lime">02</span> — Technical expertise
          </p>

          <div className="mt-7 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="font-display text-[clamp(2.8rem,7vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.055em]">
                My tech
                <span className="font-serif font-normal italic text-violet">
                  {" "}stack.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-muted sm:text-base md:col-span-4 md:pb-2">
              The technologies and tools I use to design, develop, and
              build modern web applications.
            </p>
          </div>
        </motion.div>

        {/* Skills overview */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 md:grid-cols-4">
          {[
            { value: skillGroups.length, label: "Skill categories" },
            {
              value: skillGroups.reduce(
                (total, group) => total + group.items.length,
                0
              ),
              label: "Technologies",
            },
            { value: "MERN", label: "Development stack" },
            { value: "01", label: "Learning mindset" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 sm:p-5"
            >
              <p className="font-display text-2xl font-bold text-lime sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted sm:text-[10px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Skill cards */}
        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = categoryIcons[i % categoryIcons.length];

            return (
              <motion.article
                key={group.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101B2A]/75 p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-lime/30 hover:shadow-[0_15px_50px_rgba(0,0,0,0.2)] sm:p-7"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet/0 blur-[70px] transition-colors duration-500 group-hover:bg-violet/15" />

                <div className="relative">
                  {/* Card top */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-lime/15 bg-lime/[0.07] text-lime transition-all duration-300 group-hover:border-lime/30 group-hover:bg-lime/10">
                        <Icon size={20} strokeWidth={1.7} />
                      </div>

                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                          Category {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl">
                          {group.label}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-muted">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-6 h-px bg-white/[0.07]" />

                  {/* Technology tags */}
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item, j) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.35,
                          delay: i * 0.08 + j * 0.04,
                        }}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs font-medium text-muted transition-all duration-300 hover:border-lime/40 hover:bg-lime/[0.07] hover:text-lime sm:text-sm"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>

                  {/* Bottom detail */}
                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
                      Technologies & tools
                    </span>

                    <LuArrowUpRight
                      size={16}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.div
          {...reveal}
          className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-muted">
            Always exploring. Always improving.
          </p>

          <span className="font-mono text-[10px] uppercase tracking-widest text-lime">
            Built with curiosity & consistency
          </span>
        </motion.div>
      </div>
    </section>
  );
}
