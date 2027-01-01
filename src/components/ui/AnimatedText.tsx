import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function Character({ char, index, total, progress }: { char: string; index: number; total: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const start = index / total;
  const opacity = useTransform(progress, [start, Math.min(start + 0.12, 1)], [0.2, 1]);
  return <motion.span aria-hidden="true" style={{ opacity }}>{char}</motion.span>;
}

export function AnimatedText({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const chars = Array.from(children);

  return (
    <p ref={ref} className={className} aria-label={children}>
      {chars.map((char, index) => <Character key={`${char}-${index}`} char={char} index={index} total={chars.length} progress={scrollYProgress} />)}
    </p>
  );
}
