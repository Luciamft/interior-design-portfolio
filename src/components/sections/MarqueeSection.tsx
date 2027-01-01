import { motion } from "framer-motion";
import { galleryImages } from "../../data/gallery";
import { FadeIn } from "../ui/FadeIn";

const territories = [
  {
    number: "01",
    title: "Grandes superficies",
    text: "Recorridos claros, jerarquías visuales y puntos focales capaces de ordenar la escala sin perder calidez.",
    note: "Circulación · Jerarquía · Presencia",
    image: galleryImages[12],
  },
  {
    number: "02",
    title: "Retail y showroom",
    text: "Espacios que presentan el producto con intención y construyen una experiencia fluida, legible y cuidada.",
    note: "Marca · Producto · Experiencia",
    image: galleryImages[19],
  },
  {
    number: "03",
    title: "Escaparatismo",
    text: "Escenas que captan la mirada en segundos y condensan una idea con ritmo, narrativa y detalle.",
    note: "Atracción · Narrativa · Detalle",
    image: galleryImages[10],
  },
] as const;

export function MarqueeSection() {
  return (
    <section id="gallery" aria-label="Galería de proyectos y atmósferas" className="bg-[#d8d0c5] px-5 py-24 text-[#171713] sm:px-8 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <div className="grid gap-6 border-b border-[#171713]/25 pb-8 md:grid-cols-[.7fr_1.3fr] md:items-end">
            <p className="text-[10px] uppercase tracking-[.22em] text-[#711f2b] sm:text-xs">02 — De la escala al detalle</p>
            <p className="max-w-[390px] text-sm font-light leading-[1.8] text-[#171713]/60 md:justify-self-end">
              La misma manera de proyectar se adapta a grandes superficies, retail y escaparatismo sin perder claridad, atmósfera ni intención.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="pt-14 md:pt-20">
          <h2 className="display-serif text-[clamp(3.4rem,8.5vw,8.5rem)] font-medium leading-[.84] tracking-[-.055em]">
            De la escala
            <span className="block pl-[18vw] italic text-[#711f2b] sm:inline sm:pl-0 sm:ml-[.18em]">al detalle.</span>
          </h2>
        </FadeIn>

        <div className="grid gap-5 pt-12 md:grid-cols-3 md:pt-16">
            {territories.map((territory, index) => {
              return (
                <FadeIn key={territory.number} delay={index * 0.08}>
                  <motion.article
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group h-full overflow-hidden rounded-[1.75rem] border border-[#171713]/16 bg-[#f2ede4] shadow-[0_18px_45px_rgba(23,23,19,0.08)]"
                  >
                    <div className="relative h-[430px] overflow-hidden">
                      <img
                        src={territory.image.src}
                        alt={territory.image.alt}
                        className="gallery-image transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:saturate-100"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171713]/88 via-[#171713]/18 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                        <div className="mb-10 flex items-center justify-between gap-4 text-[9px] uppercase tracking-[.2em] text-white/75">
                          <span>{territory.number}</span>
                          <span>{territory.note}</span>
                        </div>
                        <h3 className="display-serif text-[2.4rem] font-medium leading-[.9] tracking-[-.03em]">
                          {territory.title}
                        </h3>
                        <p className="mt-4 max-w-[28ch] text-sm font-light leading-[1.75] text-white/82">
                          {territory.text}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </FadeIn>
              );
            })}
        </div>
      </div>
    </section>
  );
}
