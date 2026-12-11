
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import {
  LuArrowUpRight,
  LuExternalLink,
  LuGithub,
  LuLayers3,
  LuSparkles,
} from "react-icons/lu";

import { projects } from "../data/project";

function ProjectLinks({ project }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-bold text-[#08111D] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-lime/20"
        >
          View Live Project
          <LuExternalLink
            size={16}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      )}

      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet/50 hover:bg-violet/10"
        >
          <LuGithub size={17} />
          Source Code
          <LuArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      )}

      {!project.live && !project.repo && (
        <span className="text-sm text-muted">
          Project links coming soon
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, index, total, reducedMotion }) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#101B2A]/90 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6 lg:p-8">
        {/* Background glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-violet/[0.08] blur-[100px] transition-all duration-700 group-hover:bg-violet/[0.16]" />

        <div
          className={`relative grid min-w-0 items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
            isEven ? "" : "lg:[&>*:first-child]:order-2"
          }`}
        >
          {/* Project preview */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080F1A] p-2 sm:p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0D1928] sm:aspect-[16/10]">
                <img
                  src={project.image}
                  alt={`${project.name} project preview`}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111D]/50 via-transparent to-white/[0.03]" />

                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#08111D]/80 px-3 py-2 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  <span className="text-[10px] font-medium uppercase tracking-widest text-white">
                    Project Preview
                  </span>
                </div>

                <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#08111D]/80 px-3 py-2 font-mono text-xs text-lime backdrop-blur-md">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center justify-between px-2 pb-1 pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:text-[10px]">
                  {project.year}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:text-[10px]">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          {/* Project details */}
          <div className="flex min-w-0 flex-col lg:col-span-5">
            <div className="flex items-center gap-2">
              <LuSparkles size={15} className="text-lime" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                Selected Work
              </span>
            </div>

            <h3 className="mt-5 break-words font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {project.name.replace(project.accent || "", "")}
              {project.accent && (
                <span className="font-serif font-normal italic text-violet">
                  {" "}{project.accent}
                </span>
              )}
            </h3>

            {project.tagline && (
              <p className="mt-4 font-serif text-lg italic text-lime/90 sm:text-xl">
                {project.tagline}
              </p>
            )}

            <p className="mt-5 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {project.description}
            </p>

            {/* Technology stack */}
            <div className="mt-7">
              <div className="mb-3 flex items-center gap-2">
                <LuLayers3 size={15} className="text-lime" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Technologies Used
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-muted transition-all duration-300 hover:border-lime/40 hover:bg-lime/[0.06] hover:text-lime"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#0B1420] px-4 py-24 sm:px-6 sm:py-28 lg:px-10 lg:py-36"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-40 h-80 w-80 rounded-full bg-violet/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-lime/[0.07] blur-[120px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-lime" />
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-xs">
              My Portfolio / 01
            </p>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="font-display text-[clamp(3.5rem,9vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.07em] text-white">
                My
                <span className="font-serif font-normal italic text-violet">
                  {" "}Work.
                </span>
              </h2>
            </div>

            <div className="md:col-span-4 md:pb-2">
              <p className="max-w-sm text-sm leading-7 text-muted sm:text-base">
                A selection of projects that showcase my approach to
                building modern, responsive and functional web experiences.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Scroll progress */}
        <div className="mt-10 h-[2px] overflow-hidden bg-white/[0.07] sm:mt-14">
          <motion.div
            style={{
              scaleX: progress,
              transformOrigin: "left",
            }}
            className="h-full bg-lime"
          />
        </div>

        {/* Project count */}
        <div className="mb-8 mt-3 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
            Explore my projects
          </span>

          <span className="font-mono text-[10px] text-lime">
            {String(projects.length).padStart(2, "0")} Projects
          </span>
        </div>

        {/* Project collection */}
        {projects.length > 0 ? (
          <div className="space-y-7 sm:space-y-10">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={index}
                total={projects.length}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/10 p-8 text-sm text-muted">
            Projects will be added here soon.
          </p>
        )}

        {/* Bottom section */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Every project represents an opportunity to learn, build and improve.
          </p>

          <span className="font-mono text-[10px] uppercase tracking-widest text-lime">
            Built with passion & purpose
          </span>
        </div>
      </div>
    </section>
  );
}
