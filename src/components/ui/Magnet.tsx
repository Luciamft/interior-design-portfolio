import { useEffect, useRef, type PropsWithChildren } from "react";

export function Magnet({ children, className = "", strength = 16 }: PropsWithChildren<{ className?: string; strength?: number }>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const padding = 80;
      const nearby =
        event.clientX > rect.left - padding &&
        event.clientX < rect.right + padding &&
        event.clientY > rect.top - padding &&
        event.clientY < rect.bottom + padding;

      if (!nearby) {
        element.style.transform = "translate3d(0, 0, 0)";
        element.style.transition = "transform .6s ease-in-out";
        return;
      }

      element.style.transition = "transform .3s ease-out";
      element.style.transform = `translate3d(${(event.clientX - (rect.left + rect.width / 2)) / strength}px, ${(event.clientY - (rect.top + rect.height / 2)) / strength}px, 0)`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [strength]);

  return <div ref={ref} className={className} style={{ willChange: "transform" }}>{children}</div>;
}
