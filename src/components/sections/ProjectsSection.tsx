import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { projects, type Project } from "../../data/projects";
import { FadeIn } from "../ui/FadeIn";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-35, 35]);
  const dark = index % 2 === 0;

  return (
    <article ref={ref} className={`group relative overflow-hidden border-t ${dark ? "border-[#ebe7df]/20 bg-[#171713] text-[#ebe7df]" : "border-[#171713]/20 bg-[#ebe7df] text-[#171713]"}`}>
      <div className="mx-auto grid min-h-[75vh] max-w-[1400px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-16 md:px-12 md:py-24">
        <div className="flex flex-col justify-between">
          <FadeIn>
            <div>
              <div className={`mb-10 flex items-center justify-between border-b pb-4 text-[10px] uppercase tracking-[.2em] sm:text-xs ${dark ? "border-[#ebe7df]/20" : "border-[#171713]/20"}`}>
                <span>{project.number} — {project.category}</span>
                <span>Madrid</span>
              </div>
              <h3 className="display-serif text-[clamp(3.5rem,7vw,7rem)] font-medium leading-[.78] tracking-[-.055em]">{project.name}</h3>
              <p className={`mt-8 max-w-md text-sm font-light leading-[1.75] ${dark ? "text-[#ebe7df]/58" : "text-[#171713]/60"}`}>{project.description}</p>
              <div className="mt-8 grid gap-5 md:max-w-[34rem]">
                <div className={`grid gap-5 border-t pt-5 sm:grid-cols-2 ${dark ? "border-[#ebe7df]/16" : "border-[#171713]/14"}`}>
                  <div>
                    <p className={`text-[9px] uppercase tracking-[.22em] ${dark ? "text-[#ebe7df]/38" : "text-[#171713]/38"}`}>
                      Objetivo
                    </p>
                    <p className={`mt-3 text-sm font-light leading-[1.75] ${dark ? "text-[#ebe7df]/64" : "text-[#171713]/62"}`}>
                      {project.objective}
                    </p>
                  </div>
                  <div>
                    <p className={`text-[9px] uppercase tracking-[.22em] ${dark ? "text-[#ebe7df]/38" : "text-[#171713]/38"}`}>
                      Qué se resuelve
                    </p>
                    <p className={`mt-3 text-sm font-light leading-[1.75] ${dark ? "text-[#ebe7df]/64" : "text-[#171713]/62"}`}>
                      {project.resolution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.focus.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-2 text-[9px] uppercase tracking-[.2em] ${
                        dark
                          ? "border-[#ebe7df]/20 text-[#ebe7df]/54"
                          : "border-[#171713]/16 text-[#171713]/50"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
          <a href="#contact" className="project-link mt-10 inline-flex w-fit items-center gap-4 text-[10px] uppercase tracking-[.2em] sm:text-xs">
            Hablemos de un proyecto as&iacute;
            <span className={`grid size-10 place-items-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${dark ? "border-[#ebe7df]/35 group-hover:bg-[#ebe7df] group-hover:text-[#171713]" : "border-[#171713]/35 group-hover:bg-[#711f2b] group-hover:text-[#ebe7df]"}`}>
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </div>

        <div className="relative min-h-[430px] overflow-hidden md:min-h-[620px]">
          <motion.img style={{ y: imageY, scale: 1.12 }} src={project.images[2].src} alt={project.images[2].alt} className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-700 group-hover:saturate-[1.1]" loading="lazy" />
          <div className="absolute inset-0 border border-black/10" />
          <motion.figure whileHover={{ rotate: 0, scale: 1.03 }} className="absolute bottom-5 left-5 w-[34%] rotate-[-3deg] border-4 border-[#ebe7df] bg-[#ebe7df] shadow-2xl md:bottom-8 md:left-8">
            <img src={project.images[0].src} alt={project.images[0].alt} className="aspect-[4/5] w-full object-cover" loading="lazy" />
          </motion.figure>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#171713]">
      <div className="bg-[#ebe7df] px-5 pb-16 pt-24 text-[#171713] sm:px-8 md:px-12 md:pb-24 md:pt-32">
        <FadeIn>
          <div className="mx-auto flex max-w-[1400px] items-end justify-between">
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[.22em] text-[#711f2b] sm:text-xs">04 — Proyectos seleccionados</p>
              <h2 className="display-serif text-[clamp(3.8rem,8vw,8rem)] font-medium leading-[.78] tracking-[-.055em]">Espacios que conectan.</h2>
            </div>
          </div>
        </FadeIn>
      </div>
      {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
    </section>
  );
}
