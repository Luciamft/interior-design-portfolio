import { publicUrl } from "./assets";

export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  objective: string;
  resolution: string;
  focus: string[];
  images: { src: string; alt: string }[];
};

const image = (path: string, alt: string) => ({
  src: publicUrl(path),
  alt,
});

export const projects: Project[] = [
  {
    number: "01",
    name: "El Corte Inglés",
    category: "Gran superficie · Retail",
    description:
      "Un concepto para El Corte Inglés que ordena el recorrido, da protagonismo al producto y convierte la escala en una experiencia clara, cálida y reconocible.",
    objective:
      "Ordenar un recorrido comercial amplio y dar protagonismo al producto sin que la escala pierda cercanía.",
    resolution:
      "Una implantación serena, bien jerarquizada y fácil de leer, capaz de hacer la experiencia más clara y más cálida.",
    focus: ["Concepto espacial", "Recorrido", "Experiencia de compra"],
    images: [
      image("images/lucia-concept-interior-v5-gran-superficie.webp", "Propuesta principal para El Corte Inglés"),
      image("images/lucia-concept-interior-v6-atrium.webp", "Recorrido de gran escala para El Corte Inglés"),
      image("images/lucia-concept-interior-v4-gallery.webp", "Detalle de atmósfera para El Corte Inglés"),
    ],
  },
  {
    number: "02",
    name: "Hipercor",
    category: "Gran superficie · Alimentación",
    description:
      "Un planteamiento para Hipercor que busca legibilidad, frescura y una experiencia de compra más ágil, cercana y bien jerarquizada.",
    objective:
      "Hacer más legible el espacio comercial y mejorar la orientación para que la compra resulte más ágil y natural.",
    resolution:
      "Una lectura visual fresca, ordenada y cercana, con recorridos más claros y una jerarquía capaz de acompañar la decisión de compra.",
    focus: ["Jerarquía visual", "Orientación", "Atmósfera comercial"],
    images: [
      image("images/lucia-concept-interior-v7-ciudad-interior.webp", "Propuesta principal para Hipercor"),
      image("images/lucia-concept-interior-v5-gran-superficie.webp", "Lectura de gran formato para Hipercor"),
      image("images/lucia-concept-interior-v3-hospitality.webp", "Detalle de atmósfera para Hipercor"),
    ],
  },
  {
    number: "03",
    name: "Escuela de Arte",
    category: "Interiorismo cultural",
    description:
      "Un proyecto para una Escuela de Arte donde la arquitectura acompaña el aprendizaje, ordena el recorrido y refuerza una atmósfera de creación y sensibilidad material.",
    objective:
      "Construir un entorno de aprendizaje donde la circulación, la luz y la materia acompañen la experiencia creativa.",
    resolution:
      "Una propuesta espacial que guía sin imponerse y crea una atmósfera de trabajo, concentración y sensibilidad material.",
    focus: ["Arquitectura interior", "Recorrido", "Atmósfera cultural"],
    images: [
      image("images/lucia-concept-interior-v4-gallery.webp", "Paso arquitectónico de Escuela de Arte"),
      image("images/lucia-concept-interior-v3-hospitality.webp", "Detalle de materia de Escuela de Arte"),
      image("images/lucia-concept-interior-v7-ciudad-interior.webp", "Interior de Escuela de Arte"),
    ],
  },
];
