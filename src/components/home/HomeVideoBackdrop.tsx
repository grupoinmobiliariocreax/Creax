import type { ReactNode } from "react";
import "./HomeVideoBackdrop.module.css";

/**
 * Fondo de video del Home desde la franja dorada ("Tu futuro comienza aquí") hasta el footer.
 * El video queda fijo en pantalla mientras se recorren las secciones, con un velo oscuro para leer el texto.
 */
export default function HomeVideoBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="home-video-zone">
      <div className="home-video-zone-media" aria-hidden="true">
        <video
          className="home-video-zone-video"
          src="/videos/video_principal.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
      {children}
    </div>
  );
}
