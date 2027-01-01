import { ArrowUpRight } from "lucide-react";

type ContactButtonProps = {
  label?: string;
  className?: string;
};

export function ContactButton({ label = "Contactar", className = "" }: ContactButtonProps) {
  return (
    <a
      href="mailto:luciamartinfuentes@hotmail.com"
      aria-label="Contactar con Lucía para hablar de un proyecto de interiorismo"
      className={`contact-button group inline-flex items-center gap-4 ${className}`}
    >
      <span>{label}</span>
      <span className="grid size-7 place-items-center rounded-full bg-current">
        <ArrowUpRight className="size-3.5 text-[#ebe7df] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </a>
  );
}
