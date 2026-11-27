"use client";

import { useEffect, useRef, useState } from "react";

const durationMs = 1800;

/** Animación suave: rápida al inicio y lenta al llegar a la cifra final. */
function easeOutCubic(progress: number) {
  return 1 - (1 - progress) ** 3;
}

/**
 * Cifra que cuenta desde 0 hasta su valor (por ejemplo "+100") cada vez que entra en pantalla.
 * Los lectores de pantalla leen siempre la cifra final.
 */
export default function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? Number(match[2]) : 0;
  const suffix = match?.[3] ?? "";

  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    const element = ref.current;
    if (!element || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const run = () => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const step = (now: number) => {
        // El primer cuadro puede llegar con una marca de tiempo anterior a `start`: se limita a 0..1.
        const progress = Math.min(Math.max((now - start) / durationMs, 0), 1);
        setCurrent(Math.round(easeOutCubic(progress) * target));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
        } else {
          // Al salir de pantalla vuelve a 0 para contar de nuevo la próxima vez.
          cancelAnimationFrame(frame);
          setCurrent(0);
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // `match` se recalcula en cada render; basta con depender del valor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  if (!match) return <>{value}</>;

  return (
    <span className="count-up" ref={ref}>
      <span className="count-up-sr">{value}</span>
      <span aria-hidden="true">
        {prefix}
        <span className="count-up-number" style={{ minWidth: `${String(target).length}ch` }}>
          {current}
        </span>
        {suffix}
      </span>
    </span>
  );
}
