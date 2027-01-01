import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";
import { ArchitecturalHeroScene } from "../ui/ArchitecturalHeroScene";
import { ContactButton } from "../ui/ContactButton";
import { FadeIn } from "../ui/FadeIn";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 55]);

  return (
    <section ref={sectionRef} className="relative min-h-[100svh] overflow-hidden bg-[#ebe7df] px-5 pb-6 pt-5 text-[#171713] sm:px-8 md:px-12 md:pb-9">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: glowY }}
          className="absolute right-[-16%] top-[12%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,_rgba(188,149,116,0.18)_0%,_rgba(188,149,116,0.06)_38%,_rgba(235,231,223,0)_72%)] blur-3xl md:right-[0%] md:top-[10%] md:h-[40rem] md:w-[40rem]"
        />
      </div>

      <FadeIn y={-12}>
        <nav className="relative z-30 flex items-center justify-between border-b border-[#171713]/25 pb-4 text-[10px] font-medium uppercase tracking-[0.2em] sm:text-xs" aria-label="Navegación principal">
          <a href="#" className="nav-brand display-serif text-lg normal-case tracking-[-.03em] sm:text-xl md:text-2xl">
            Lucía <span className="hidden sm:inline">Martín de Fuentes</span>
          </a>
          <div className="flex gap-6 sm:gap-10">
            <a className="nav-link" href="#about">Estudio</a>
            <a className="nav-link" href="#projects">Proyectos</a>
            <a className="nav-link" href="#contact">Contacto</a>
          </div>
          <span className="hidden text-[#171713]/50 md:block">Madrid · {new Date().getFullYear()}</span>
        </nav>
      </FadeIn>

      <div className="relative mx-auto grid min-h-[calc(100svh-75px)] max-w-[1500px] grid-cols-12 items-start gap-x-4 gap-y-8 pt-8 sm:pt-10">
        <motion.div style={{ y: titleY }} className="relative z-20 col-span-12 self-start pt-4 md:col-span-7 md:pt-8">
          <FadeIn delay={0.12} y={28}>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.23em] text-[#711f2b] sm:text-xs">
              <span className="h-px w-8 bg-current" /> Interiorismo · Retail · Escaparatismo
            </p>
            <h1 className="display-serif text-[clamp(3.4rem,16vw,5rem)] font-medium leading-[.76] tracking-[-.06em] md:text-[clamp(5rem,10.5vw,10rem)] md:leading-[.72]">
              Espacios que
              <span className="block pl-[9vw] italic text-[#711f2b]">dejan huella.</span>
            </h1>
          </FadeIn>
        </motion.div>

        <motion.div
          style={{ y: sceneY }}
          className="relative z-10 col-span-12 -mx-5 w-[calc(100%+2.5rem)] sm:-mx-8 sm:w-[calc(100%+4rem)] md:absolute md:inset-x-[-10vw] md:bottom-[-4%] md:top-[-2%] md:mx-0 md:w-auto"
        >
          <FadeIn delay={0.26} y={40} className="relative h-full">
            <ArchitecturalHeroScene />
            <div className="pointer-events-none absolute bottom-[8%] right-[12%] hidden gap-5 text-[9px] uppercase tracking-[0.22em] text-[#171713]/38 md:flex">
              <span>Plano</span>
              <span>Estructura</span>
              <span>Materia</span>
            </div>
          </FadeIn>
        </motion.div>

        <div className="relative z-20 col-span-12 mt-auto grid items-end gap-6 self-end pb-2 pt-1 sm:grid-cols-2 md:absolute md:bottom-[5%] md:left-0 md:w-[46%] md:pb-0">
          <FadeIn delay={0.25}>
            <p className="max-w-[420px] text-sm font-light leading-[1.65] text-[#171713]/78 sm:text-base md:rounded-[1.25rem] md:bg-[#ebe7df]/64 md:px-4 md:py-3">
              Interiorismo para grandes superficies, espacios comerciales, escaparates y proyectos residenciales con una misma intención: crear experiencias memorables.
            </p>
          </FadeIn>
          <FadeIn delay={0.4} className="sm:justify-self-end">
            <ContactButton label="Cuéntame tu proyecto" />
          </FadeIn>
        </div>
      </div>

      <motion.a
        href="#gallery"
        className="absolute bottom-8 right-5 z-20 hidden items-center gap-2 text-[10px] uppercase tracking-[.2em] md:flex"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        Descubrir <ArrowDownRight className="size-4" />
      </motion.a>
    </section>
  );
}
