import type { ReactNode } from "react";
import "./AboutBackdrop.module.css";

/**
 * Fondo de Nosotros desde debajo de la foto del equipo hasta el footer: la fachada (fachada_1.jpeg)
 * queda fija en pantalla mientras se recorren las secciones, con un velo claro para leer los textos.
 */
export default function AboutBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="about-backdrop">
      <div className="about-backdrop-media" aria-hidden="true">
        <div className="about-backdrop-image" />
      </div>
      {children}
    </div>
  );
}
