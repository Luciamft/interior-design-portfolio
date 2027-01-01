import { ArrowUpRight, AtSign, Mail } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";

export function ContactSection() {
  return (
    <footer id="contact" className="bg-[#711f2b] px-5 pb-7 pt-24 text-[#ebe7df] sm:px-8 md:px-12 md:pt-32">
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <p className="mb-8 text-[10px] uppercase tracking-[.22em] text-[#ebe7df]/60 sm:text-xs">06 — El próximo proyecto</p>
          <a href="mailto:luciamartinfuentes@hotmail.com" className="contact-hero group block border-y border-[#ebe7df]/25 py-10 md:py-16">
            <span className="flex items-center justify-between gap-5">
              <span className="display-serif text-[clamp(3.4rem,8.5vw,8.5rem)] font-medium leading-[.8] tracking-[-.055em]">Hablemos de tu próximo espacio.</span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-[#ebe7df]/50 transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#ebe7df] group-hover:text-[#711f2b] sm:size-20">
                <ArrowUpRight className="size-5 sm:size-7" />
              </span>
            </span>
          </a>
        </FadeIn>

        <div className="grid gap-10 py-12 md:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[.22em] text-[#ebe7df]/46 sm:text-xs">
              Disponible para proyectos en Madrid y colaboraciones remotas.
            </p>
            <p className="max-w-lg text-base font-light leading-relaxed text-[#ebe7df]/76">
              Si est&aacute;s pensando en una tienda, un escaparate o un espacio que necesita una nueva lectura, cu&eacute;ntame el punto de partida y vemos c&oacute;mo darle forma.
            </p>
            <p className="max-w-md border-l border-[#ebe7df]/28 pl-5 text-sm font-light leading-[1.8] text-[#ebe7df]/58">
              Puedes escribirme con el tipo de proyecto, el momento en el que est&aacute;s y qu&eacute; necesitas resolver: concepto, recorrido, implantaci&oacute;n o direcci&oacute;n creativa.
            </p>
          </div>
          <div className="flex gap-6 md:justify-self-end">
            <a href="mailto:luciamartinfuentes@hotmail.com" className="footer-link"><Mail className="size-4" /> Correo</a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="footer-link"><AtSign className="size-4" /> Instagram</a>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#ebe7df]/20 pt-6 text-[9px] uppercase tracking-[.18em] text-[#ebe7df]/50 sm:text-[10px]">
          <span>© {new Date().getFullYear()} Lucía Martín de Fuentes</span><span>Madrid · España</span>
        </div>
      </div>
    </footer>
  );
}
