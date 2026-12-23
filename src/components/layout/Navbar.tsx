"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useT } from "@/i18n/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import "./Navbar.module.css";

const navigationLinks = [
  { id: "Home", label: "Home", labelEn: "Home", href: "/#home" },
  { id: "Nosotros", label: "Nosotros", labelEn: "About Us", href: "/nosotros" },
  { id: "Proyectos", label: "Proyectos", labelEn: "Projects", href: "/#proyectos", hasMenu: true },
  {
    id: "Servicio al Cliente",
    label: "Servicio al Cliente",
    labelEn: "Customer Service",
    href: "/servicio-al-cliente",
  },
  { id: "Refiere y Gana", label: "Refiere y Gana", labelEn: "Refer & Earn", href: "/refiere-y-gana" },
];

interface NavbarProps {
  activeItem?: "Home" | "Nosotros" | "Servicio al Cliente" | "Refiere y Gana";
  /** Barra transparente sobre el Hero mientras la página no se ha desplazado. */
  overlay?: boolean;
}

export default function Navbar({ activeItem = "Home", overlay = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useT();

  useEffect(() => {
    if (!overlay) return;

    const updateScrolled = () => setScrolled(window.scrollY > 10);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, [overlay]);

  const navbarClassName = overlay
    ? `navbar navbar--overlay${scrolled || menuOpen ? " navbar--solid" : ""}`
    : "navbar";

  return (
    <header className={navbarClassName}>
      <Link className="navbar-brand" href="/#home" aria-label={t("CREAX Grupo Inmobiliario, inicio", "CREAX Real Estate Group, home")}>
        <Image
          src="/images/logo_creax_tranparente.png"
          alt="CREAX Grupo Inmobiliario"
          width={2146}
          height={733}
          sizes="120px"
          priority
        />
      </Link>

      <button
        className="navbar-toggle"
        type="button"
        aria-label={menuOpen ? t("Cerrar menú", "Close menu") : t("Abrir menú", "Open menu")}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        className={`navbar-links${menuOpen ? " navbar-links--open" : ""}`}
        id="primary-navigation"
        aria-label={t("Navegación principal", "Main navigation")}
      >
        {navigationLinks.map((link) => (
          <Link
            className={link.id === activeItem ? "navbar-link navbar-link--active" : "navbar-link"}
            href={link.href}
            key={link.id}
            onClick={() => setMenuOpen(false)}
          >
            {t(link.label, link.labelEn)}
            {link.hasMenu && <span className="navbar-chevron" aria-hidden="true" />}
          </Link>
        ))}
      </nav>

      <div className="navbar-actions">
        <LanguageSwitcher />
        <a
          className="navbar-contact"
          href="tel:+51998459593"
          aria-label={t("Llamar a CREAX al 975 020 601", "Call CREAX at 975 020 601")}
        >
          <svg className="navbar-contact-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"
            />
          </svg>
          <span className="navbar-contact-text">
            <strong>998 459 593</strong>
            <small>{t("Lun a Vie: 9:00 a 18:00", "Mon to Fri: 9:00 to 18:00")}</small>
          </span>
        </a>
      </div>
    </header>
  );
}
