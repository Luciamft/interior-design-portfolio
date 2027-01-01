import { Download, FileText } from "lucide-react";
import { publicUrl } from "../../data/assets";
import { FadeIn } from "../ui/FadeIn";

const catalogHighlights = [
  {
    label: "Selección de proyectos",
    text: "Proyectos de interiorismo, decoración y concepto con inteligencia artificial.",
  },
  {
    label: "Perfil y competencias",
    text: "Mi trayectoria, mis competencias técnicas y las herramientas digitales con las que trabajo.",
  },
  {
    label: "Versión descargable",
    text: "Un PDF listo para compartir, revisar offline o enviar como presentación de trabajo.",
  },
] as const;

export function PortfolioDownloadSection() {
  return (
    <section id="portfolio" className="bg-[#ebe7df] px-5 py-24 text-[#171713] sm:px-8 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <div className="grid gap-8 border-b border-[#171713]/20 pb-10 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,.8fr)] xl:items-end">
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[.22em] text-[#711f2b] sm:text-xs">05 — Portfolio completo</p>
              <h2 className="display-serif max-w-5xl text-[clamp(3.2rem,7vw,6.6rem)] font-medium leading-[.9] tracking-[-.045em]">
                Portfolio completo en PDF.
              </h2>
            </div>
            <p className="max-w-md text-sm font-light leading-[1.8] text-[#171713]/62 xl:justify-self-end">
              Si prefieres verlo en un solo documento, aquí puedes descargar una versión en PDF con una selección de proyectos, mi trayectoria y mis competencias.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6 pt-10 md:grid-cols-[1.15fr_.85fr] md:gap-10 md:pt-14">
          <FadeIn delay={0.08}>
            <div className="flex h-full flex-col justify-between border border-[#171713]/14 bg-[#f5f1e9] p-7 md:min-h-[360px] md:p-10">
              <div>
                <div className="mb-10 flex items-center justify-between border-b border-[#171713]/10 pb-4 text-[10px] uppercase tracking-[.2em] text-[#171713]/42 sm:text-xs">
                  <span>PDF descargable</span>
                  <FileText className="size-4 text-[#711f2b]" />
                </div>
                <p className="max-w-2xl text-base font-light leading-[1.9] text-[#171713]/68">
                  He reunido aquí una versión más compacta del portfolio, pensada para consultarla con calma o compartirla fácilmente.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={publicUrl("lucia-martin-de-fuentes-portfolio.pdf")}
                  download
                  className="group inline-flex min-w-[290px] items-center justify-between gap-6 rounded-full bg-[#171713] px-7 py-4 text-[#ebe7df] transition-colors duration-300 hover:bg-[#711f2b]"
                >
                  <span className="text-[10px] font-medium uppercase tracking-[.22em] text-[#ebe7df] sm:text-xs">
                    Descargar PDF
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#ebe7df]/25 text-[#ebe7df] transition-transform duration-300 group-hover:translate-y-[1px]">
                    <Download className="size-4" />
                  </span>
                </a>
                <p className="text-[10px] uppercase tracking-[.22em] text-[#171713]/42 sm:text-xs">
                  PDF · 4 p&aacute;ginas
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="grid gap-4">
            {catalogHighlights.map((item, index) => (
              <FadeIn key={item.label} delay={0.14 + index * 0.08}>
                <article className="border-t border-[#171713]/18 pt-4">
                  <p className="text-[10px] uppercase tracking-[.22em] text-[#711f2b] sm:text-xs">{item.label}</p>
                  <p className="mt-3 max-w-[36ch] text-sm font-light leading-[1.8] text-[#171713]/60">{item.text}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
