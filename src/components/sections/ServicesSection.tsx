import { motion } from "framer-motion";
import { FadeIn } from "../ui/FadeIn";

const phases = [
  {
    number: "01",
    title: "Lectura y enfoque",
    text: "Analizo la escala, el recorrido, el uso y el contexto para detectar qué necesita comunicar el espacio y dónde debe ponerse el acento.",
    note: "Contexto · Recorrido · Prioridades",
  },
  {
    number: "02",
    title: "Concepto y desarrollo",
    text: "La idea se traduce en distribución, atmósfera, materiales, color e iluminación para construir una dirección sólida y coherente.",
    note: "Concepto · Materialidad · Dirección",
  },
  {
    number: "03",
    title: "Ajuste y detalle",
    text: "Refino cada decisión para que el conjunto funcione con claridad, tenga presencia y deje una sensación consistente al recorrerlo.",
    note: "Detalle · Presencia · Experiencia",
  },
] as const;

export function ServicesSection() {
  return (
    <section className="bg-[#f3eee6] px-5 py-24 text-[#171713] sm:px-8 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <div className="grid gap-6 border-b border-[#171713]/25 pb-8 md:grid-cols-[.7fr_1.3fr] md:items-end">
            <p className="text-[10px] uppercase tracking-[.22em] text-[#711f2b] sm:text-xs">03 — Servicios</p>
            <p className="max-w-md text-sm font-light leading-[1.75] text-[#171713]/60 md:justify-self-end">
              Acompa&ntilde;o proyectos de interiorismo, retail y escaparatismo desde la idea inicial hasta su definici&oacute;n espacial, material y visual.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="pt-14 md:pt-20">
          <h2 className="display-serif text-[3.1rem] font-medium leading-[.84] tracking-[-.055em] sm:text-[clamp(3.4rem,8.5vw,8.5rem)]">
            Estrategia, espacio
            <span className="block pl-[18vw] italic text-[#711f2b] sm:inline sm:pl-0 sm:ml-[.18em]">y detalle.</span>
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-10 border-b border-[#171713]/25 pb-10 md:mt-16 md:grid-cols-[.34fr_.66fr] md:gap-14 md:pb-14">
          <FadeIn>
            <div className="md:sticky md:top-24">
              <p className="text-[10px] uppercase tracking-[.22em] text-[#171713]/45 sm:text-xs">Cómo trabajo</p>
              <p className="mt-6 max-w-sm text-base font-light leading-[1.9] text-[#171713]/68">
                Cada proyecto parte de una lectura precisa y avanza hacia una propuesta espacial clara, cuidada y bien resuelta.
              </p>
              <p className="mt-8 max-w-xs border-l border-[#711f2b] pl-5 text-sm font-light leading-[1.8] text-[#171713]/52">
                No se trata solo de dise&ntilde;ar un espacio atractivo, sino de darle una l&oacute;gica, una atm&oacute;sfera y una presencia que se sostengan en el tiempo.
              </p>
            </div>
          </FadeIn>

          <div>
            {phases.map((phase, index) => (
              <FadeIn key={phase.number} delay={index * 0.1}>
                <motion.article
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-4 border-t border-[#171713]/16 py-6 first:border-t-0 first:pt-0 md:grid-cols-[88px_minmax(0,1fr)_220px] md:gap-8 md:py-7"
                >
                  <span className="display-serif text-[2.7rem] leading-[.9] tracking-[-.05em] text-[#711f2b] md:text-[3.1rem]">
                    {phase.number}
                  </span>
                  <div>
                    <h3 className="display-serif text-[2.2rem] font-medium leading-[.92] tracking-[-.035em] md:text-[2.8rem]">
                      {phase.title}
                    </h3>
                    <p className="mt-4 max-w-[42ch] text-sm font-light leading-[1.85] text-[#171713]/62">
                      {phase.text}
                    </p>
                  </div>
                  <p className="self-start pt-2 text-[9px] uppercase tracking-[.22em] text-[#171713]/42 sm:text-[10px] md:text-right">
                    {phase.note}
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
