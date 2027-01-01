import { motion } from "framer-motion";
import { FadeIn } from "../ui/FadeIn";

const pillars = [
  {
    number: "01",
    title: "Claridad",
    text: "Ordenar el espacio para que el recorrido resulte natural y cada elemento tenga una razón de estar.",
  },
  {
    number: "02",
    title: "Carácter",
    text: "Traducir una identidad en proporciones, materiales, luz y gestos que la hagan reconocible.",
  },
  {
    number: "03",
    title: "Emoción",
    text: "Crear una atmósfera que conecte con quien la habita o la recorre, sin artificios innecesarios.",
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#171713] px-5 py-24 text-[#ebe7df] sm:px-8 md:px-12 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ebe7df]/30 to-transparent" />
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <div className="grid gap-6 border-b border-[#ebe7df]/20 pb-8 md:grid-cols-[.7fr_1.3fr] md:items-end">
            <div className="text-[10px] uppercase tracking-[.22em] text-[#ebe7df]/55 sm:text-xs">
              <span>01 — Mi mirada</span>
            </div>
            <p className="max-w-xl text-sm font-light leading-[1.75] text-[#ebe7df]/60 md:justify-self-end">
              Mi trabajo une interiorismo, retail y escaparatismo. En todos los casos busco lo mismo: que el espacio tenga una idea clara y que cada decisión ayude a hacerla visible.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="pt-14 md:pt-20">
          <h2 className="display-serif max-w-[1200px] text-[clamp(3.4rem,8.5vw,8.5rem)] font-medium leading-[.84] tracking-[-.055em] text-[#ebe7df]">
            Diseñar un espacio es
            <span className="block text-right italic text-[#c9a17d]">dar forma a una experiencia.</span>
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <FadeIn delay={0.16}>
            <div className="lg:sticky lg:top-28">
              <p className="display-serif max-w-md text-[clamp(1.8rem,3vw,3rem)] font-medium leading-[1.08] tracking-[-.035em] text-[#ebe7df]/92">
                Me interesa lo que ocurre entre la primera impresión y el último detalle.
              </p>
              <p className="mt-6 max-w-sm text-sm font-light leading-[1.85] text-[#ebe7df]/58">
                Cómo entramos, hacia dónde miramos, qué nos orienta y qué permanece después de recorrer un espacio.
              </p>
              <div className="mt-10 border-l border-[#711f2b] pl-5">
                <p className="text-xs uppercase tracking-[.2em] text-[#ebe7df]/72">Lucía Martín de Fuentes</p>
                <p className="mt-2 text-[10px] uppercase tracking-[.2em] text-[#ebe7df]/38 sm:text-xs">
                  Interiorismo · Retail · Escaparatismo
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="border-b border-[#ebe7df]/18">
            {pillars.map((pillar, index) => (
              <FadeIn key={pillar.number} delay={0.2 + index * 0.08}>
                <motion.article
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-5 border-t border-[#ebe7df]/18 py-8 sm:grid-cols-[3rem_.65fr_1fr] sm:items-start md:py-10"
                >
                  <span className="text-[10px] uppercase tracking-[.22em] text-[#c9a17d] sm:text-xs">{pillar.number}</span>
                  <h3 className="display-serif text-[2.1rem] font-medium leading-none tracking-[-.035em] text-[#ebe7df] md:text-[2.65rem]">
                    {pillar.title}
                  </h3>
                  <p className="max-w-md text-sm font-light leading-[1.8] text-[#ebe7df]/58">
                    {pillar.text}
                  </p>
                </motion.article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
