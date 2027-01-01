import { ArrowUpRight } from "lucide-react";

export function ViewProjectButton({ name }: { name: string }) {
  return (
    <a href="#contact" aria-label={`Consultar sobre ${name}`} className="ghost-button group">
      <span>Ver proyecto</span>
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </a>
  );
}
