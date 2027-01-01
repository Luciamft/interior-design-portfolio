import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { publicUrl } from "../../data/assets";

const conceptImages = [
  {
    src: publicUrl("images/lucia-concept-interior-v3-hospitality.webp"),
    type: "Hospitality",
    detail: "Bóvedas · encuentro · luz",
  },
  {
    src: publicUrl("images/lucia-concept-interior-v4-gallery.webp"),
    type: "Espacio cultural",
    detail: "Galería · retail · recorrido",
  },
  {
    src: publicUrl("images/lucia-concept-interior-v5-gran-superficie.webp"),
    type: "Gran superficie",
    detail: "Escala · departamentos · conexión",
  },
  {
    src: publicUrl("images/lucia-concept-interior-v6-atrium.webp"),
    type: "Grandes almacenes",
    detail: "Atrio · niveles · circulación",
  },
  {
    src: publicUrl("images/lucia-concept-interior-v7-ciudad-interior.webp"),
    type: "Ciudad interior",
    detail: "Hogar · alimentación · experiencia",
  },
];

function shuffleImages(images: typeof conceptImages) {
  const shuffled = [...images];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

export function ArchitecturalHeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [imageSequence] = useState(() => shuffleImages(conceptImages));
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reduceMotion) return undefined;

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      container.style.setProperty("--scene-x", `${x}`);
      container.style.setProperty("--scene-y", `${y}`);
    };

    const handlePointerLeave = () => {
      container.style.setProperty("--scene-x", "0");
      container.style.setProperty("--scene-y", "0");
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % imageSequence.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, [imageSequence.length, reduceMotion]);

  return (
    <div ref={containerRef} className="architectural-hero" aria-hidden="true">
      <motion.div
        className="architectural-hero__image-wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {imageSequence.map((image, index) => (
          <img
            key={image.src}
            className={`architectural-hero__image${activeImage === index ? " is-active" : ""}`}
            src={image.src}
            alt=""
            draggable={false}
            loading="eager"
          />
        ))}
      </motion.div>

      <div className="architectural-hero__wash" />
      <div className="architectural-hero__daylight" />

      <div className="architectural-hero__dust">
        {[
          [51, 20, -1.2], [53, 31, -.2], [55, 44, -2.8], [57, 56, -.8],
          [59, 68, -3.6], [61, 25, -1.7], [63, 37, -.4], [65, 50, -2.2],
          [67, 63, -3.1], [69, 18, -.9], [71, 30, -1.9], [73, 42, -.1],
          [75, 55, -2.6], [77, 69, -1.4], [79, 23, -.5], [81, 36, -3.4],
          [83, 48, -1], [85, 61, -2.4], [87, 27, -.6], [89, 41, -1.8],
          [91, 54, -3.2], [93, 67, -.3], [56, 73, -1.5], [62, 75, -2.9],
          [68, 72, -.7], [74, 76, -2], [80, 73, -3.5], [86, 75, -1.1],
          [58, 15, -2.3], [66, 13, -.5], [74, 16, -3], [82, 14, -1.6],
        ].map(([x, y, delay], index) => (
          <i
            key={index}
            style={{
              "--dust-x": `${x}%`,
              "--dust-y": `${y}%`,
              "--dust-delay": `${delay}s`,
              "--dust-size": `${index % 7 === 0 ? 3 : index % 3 === 0 ? 2 : 1}px`,
              "--dust-duration": `${8 + (index % 4) * 1.2}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>
      <div className="architectural-hero__motes">
        {[
          [53, 34, -.4, .8], [57, 47, -2.2, 1.2], [61, 25, -1.1, .9],
          [65, 39, -3.1, 1.45], [69, 55, -.7, 1.05], [73, 28, -2.7, .75],
          [77, 44, -1.6, 1.3], [81, 61, -3.5, .9], [85, 35, -.2, 1.15],
          [89, 51, -1.9, .8], [59, 66, -2.5, 1], [67, 70, -.6, 1.35],
          [75, 65, -3.3, .85], [83, 72, -1.3, 1.2], [91, 63, -2.1, .95],
          [63, 17, -3.7, 1.1], [72, 19, -.9, .8], [86, 21, -2.8, 1.25],
        ].map(([x, y, delay, scale], index) => (
          <i
            key={index}
            style={{
              "--mote-x": `${x}%`,
              "--mote-y": `${y}%`,
              "--mote-delay": `${delay}s`,
              "--mote-scale": `${scale}`,
            } as React.CSSProperties}
          />
        ))}
      </div>
      <div className="architectural-hero__near-particles">
        {[
          [52, 39, -.6, 7, 1.2], [57, 61, -2.4, 12, 2.2],
          [62, 23, -1.3, 6, .8], [67, 49, -3.2, 10, 1.8],
          [72, 33, -.2, 8, 1.3], [77, 66, -1.8, 14, 2.8],
          [82, 25, -2.7, 7, 1], [87, 48, -.8, 11, 2.1],
          [91, 62, -3.5, 9, 1.6], [69, 72, -1.1, 13, 2.5],
        ].map(([x, y, delay, size, blur], index) => (
          <i
            key={index}
            style={{
              "--near-x": `${x}%`,
              "--near-y": `${y}%`,
              "--near-delay": `${delay}s`,
              "--near-size": `${size}px`,
              "--near-blur": `${blur}px`,
              "--near-duration": `${10 + index * .8}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div key={imageSequence[activeImage].src} className="architectural-hero__meta">
        <span>{String(activeImage + 1).padStart(2, "0")} / {String(imageSequence.length).padStart(2, "0")}</span>
        <div>
          <strong>{imageSequence[activeImage].type}</strong>
          <p>{imageSequence[activeImage].detail}</p>
        </div>
      </div>

      <div className="architectural-hero__sequence">
        {imageSequence.map((image, index) => (
          <span
            key={image.src}
            className={activeImage === index ? "is-active" : ""}
          />
        ))}
      </div>
    </div>
  );
}
