export interface SocialLink {
  name: string;
  /** Enlace al perfil de CREAX. Reemplazar por la URL real del perfil. */
  href: string;
  icon: string;
  /** Zoom del icono dentro del círculo: compensa el margen que trae cada imagen. */
  scale: number;
}

export const socialLinks: SocialLink[] = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61596930357837", icon: "/images/facebook.webp", scale: 1 },
  { name: "Instagram", href: "https://www.instagram.com/grupoinmobiliariocreax/", icon: "/images/instagran.webp", scale: 1.68 },
  { name: "TikTok", href: "https://www.tiktok.com/@creax_grupoin_mobiliario", icon: "/images/tiktok.jpg", scale: 1.18 },
  { name: "YouTube", href: "https://www.youtube.com/@creaxgrupoinmobiliario", icon: "/images/youtube.png", scale: 1.08 },
];
