import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projects } from "../data/project";

function ProjectPage({ project, index, total, progress }) {
  const isLast = index === total - 1;
  const steps = Math.max(total - 1, 1);
  const start = index / steps;
  const end = (index + 1) / steps;

  const rotate = useTransform(
    progress,
    isLast ? [0, 1] : [start, end],
    isLast ? [0, 0] : [0, -100],
  );

  return (
    <motion.article
      style={{
        rotateY: rotate,
        transformOrigin: "left center",
        backfaceVisibility: "hidden",
        zIndex: total - index,
      }}
      className="absolute inset-0 overflow-y-auto border-r border-border bg-surface px-4 pb-8 pt-24 sm:px-6 sm:pb-10 sm:pt-28 md:overflow-hidden md:px-8 md:pt-24 lg:px-10"
    >
      <div className="mx-auto grid min-h-full w-full max-w-6xl grid-cols-1 items-start gap-8 sm:gap-10 md:h-full md:min-h-0 md:grid-cols-12 md:items-stretch md:gap-8 lg:gap-12">
        {/* Project information */}
        <div className="flex min-w-0 flex-col justify-between gap-8 md:col-span-6 md:gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted sm:text-xs sm:tracking-widest">
              <span className="text-lime">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>{" "}
              — {project.year}
            </p>

            <h2 className="mt-5 break-words font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-tight sm:mt-6">
              {project.name.replace(project.accent, "")}
              <span className="font-serif font-normal italic text-violet">
                <br />
                {project.accent}
              </span>
            </h2>

            <p className="mt-4 break-words font-serif text-xl italic leading-snug text-muted sm:mt-5 sm:text-2xl">
              {project.tagline}
            </p>

            <p className="mt-4 max-w-xl break-words text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-7">
              {project.description}
            </p>
          </div>

          <div className="mt-2">
            {/* Technology stack */}
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="max-w-full break-words border border-border px-2.5 py-1.5 font-mono text-[10px] text-muted sm:px-3 sm:text-xs"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* Project links */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 font-mono text-[10px] uppercase tracking-wider sm:mt-6 sm:gap-x-6 sm:text-xs sm:tracking-widest">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lime transition-opacity hover:opacity-70"
                >
                  Live site ↗
                </a>
              )}

              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-opacity hover:opacity-70"
                >
                  Source code ↗
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Responsive project image */}
        <div className="flex min-w-0 items-center md:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden border border-border bg-bg sm:aspect-[16/10] md:aspect-auto md:h-[min(65vh,500px)]">
            <img
              src={project.image}
              alt={`${project.name} screenshot`}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-full w-full object-contain object-center"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="work"
      ref={ref}
      style={{
        height: `${Math.max(projects.length, 1) * 100}vh`,
      }}
      className="relative"
    >
      <div
        className="sticky top-0 h-[100svh] overflow-hidden bg-bg"
        style={{ perspective: "2000px" }}
      >
        {projects.map((project, i) => (
          <ProjectPage
            key={project.name}
            project={project}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
