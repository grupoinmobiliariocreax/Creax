import type { ReactNode } from "react";

/** Iconos de redes en línea blanca, con el mismo formato que WhatsApp y correo. */
export const socialIconPaths: Record<string, ReactNode> = {
  Facebook: (
    <path
      d="M14 8h2.5V4.5H14c-2.2 0-3.8 1.7-3.8 3.9V11H8v3.4h2.2V21h3.5v-6.6h2.5L16.6 11h-2.9V8.7c0-.4.3-.7.7-.7Z"
      fill="currentColor"
    />
  ),
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.7" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.9" cy="7.1" r="1.1" fill="currentColor" />
    </>
  ),
  TikTok: (
    <path
      d="M13.5 3.5h3c.2 1.9 1.4 3.3 3.5 3.6v3.1c-1.3 0-2.5-.4-3.5-1v5.9c0 3.1-2.4 5.4-5.4 5.4S5.7 18.2 5.7 15.2c0-3.2 2.8-5.6 6-5.1v3.2c-1.4-.4-2.9.6-2.9 2 0 1.2.9 2.1 2.2 2.1 1.4 0 2.5-1 2.5-2.6V3.5Z"
      fill="currentColor"
    />
  ),
  YouTube: (
    <>
      <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="m10.2 9.2 4.8 2.8-4.8 2.8V9.2Z" fill="currentColor" />
    </>
  ),
};
