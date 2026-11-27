"use client";

import Image from "next/image";
import { customerServiceEmail } from "@/data/customerService";
import Link from "next/link";
import { socialLinks } from "@/data/social";
import { useT } from "@/i18n/LanguageProvider";
import "./Footer.module.css";

const menuLinks = [
  ["Home", "Home", "/#home"],
  ["Nosotros", "About Us", "/nosotros"],
  ["Proyectos", "Projects", "/#proyectos"],
  ["Servicios", "Services", "/nosotros#servicios"],
  ["Refiere y Gana", "Refer & Earn", "/refiere-y-gana"],
];

const footerProjects = [
  ["Yurimaguas River", "/#proyectos"],
  ["Prime Tower", "/#proyectos"],
  ["Aura Signature",   "/#proyectos"],
  ["Eterna Primavera", "/#proyectos"],
];

function LocationIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M16 8.3c0 4.1-6 9-6 9s-6-4.9-6-9a6 6 0 1 1 12 0Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="m6 3 2.2-.5 1.4 3.4-1.5 1.3a12 12 0 0 0 4.7 4.7l1.3-1.5 3.4 1.4L17 14c.1 1.3-1 2.5-2.4 2.5C8.5 16.5 3.5 11.5 3.5 5.4 3.5 4 4.7 2.9 6 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m4 6 6 4.5L16 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 6v4l2.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4.1A8 8 0 1 1 20 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 8.5c.2-.4.4-.5.7-.5h.4c.2 0 .3.1.4.3l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.2.3-.1.4.2.5.7 1 1.3 1.5.7.5 1.2.8 1.6.9.2.1.3 0 .5-.1l.6-.8c.2-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .3-.1.9-.6 1.3-.5.4-1.1.6-1.8.5-.7-.1-1.6-.5-2.8-1.3-1.4-1-2.3-2.3-2.6-3.1-.3-.8-.3-1.5-.2-1.9.2-.4.4-.7.6-.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface FooterProps {
  /** Botón flotante de WhatsApp. En el Home se oculta porque el video ya tiene el botón "Informes". */
  floatingContact?: boolean;
}

/** Iconos de redes en línea blanca, con el mismo formato que WhatsApp y correo. */
const socialIconPaths: Record<string, React.ReactNode> = {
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

export default function Footer({ floatingContact = true }: FooterProps) {
  const t = useT();

  return (
    <footer className="site-footer" id="contacto">
      <div className="footer-main">
        <div className="footer-company">
          <Link className="footer-logo" href="/#home" aria-label={t("CREAX, volver al inicio", "CREAX, back to home")}>
            <Image
              src="/images/logo_creax_tranparente.png"
              alt={t("CREAX Grupo Inmobiliario", "CREAX Real Estate Group")}
              width={2146}
              height={733}
              sizes="140px"
            />
          </Link>
          <p>
            {t(
              "Empresa líder en el desarrollo y comercialización de inmuebles residenciales de alta calidad y valorización en el Perú.",
              "A leading company in the development and sale of high-quality, high-appreciation residential real estate in Peru.",
            )}
          </p>
          <div className="footer-address">
            <LocationIcon />
            <span>Jr. Antonio Astopilco 251, La Torrecitas - Cajamarca</span>
          </div>
        </div>

        <nav className="footer-column" aria-label={t("Menú del pie de página", "Footer menu")}>
          <h2>{t("Menú", "Menu")}</h2>
          {menuLinks.map(([label, labelEn, href]) => (
            <Link href={href} key={label}>
              {t(label, labelEn)}
            </Link>
          ))}
        </nav>

        <nav className="footer-column" aria-label={t("Proyectos", "Projects")}>
          <h2>{t("Proyectos", "Projects")}</h2>
          {footerProjects.map(([label, href]) => (
            <Link href={href} key={label}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="footer-column footer-contact">
          <h2>{t("Contactos", "Contact")}</h2>
          <a href="tel:+5117104400">
            <PhoneIcon />
            +51 (01) 710-4400
          </a>
          <a href={`mailto:${customerServiceEmail}`}>
            <MailIcon />
            {customerServiceEmail}
          </a>
          <div className="footer-socials" aria-label={t("Contacto rápido", "Quick contact")}>
            <a
              href="https://wa.me/?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20CREAX"
              target="_blank"
              rel="noreferrer"
              aria-label={t("Abrir WhatsApp", "Open WhatsApp")}
            >
              <WhatsAppIcon />
            </a>
            <a href={`mailto:${customerServiceEmail}`} aria-label={t("Enviar correo a CREAX", "Email CREAX")}>
              <MailIcon />
            </a>
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(`CREAX en ${social.name}`, `CREAX on ${social.name}`)}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {socialIconPaths[social.name]}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-hours">
        <div className="footer-hour">
          <ClockIcon />
          <p>
            <strong>{t("Horario de Atención Call Center:", "Call Center Hours:")}</strong>
            <span>{t("De lunes a domingo de 8:30 am a 7:30 pm", "Monday to Sunday, 8:30 am to 7:30 pm")}</span>
          </p>
        </div>
        <div className="footer-hour">
          <ClockIcon />
          <p>
            <strong>{t("Horario de Atención Post Venta:", "After-Sales Hours:")}</strong>
            <span>{t("De lunes a viernes de 8:30 am a 5:30 pm", "Monday to Friday, 8:30 am to 5:30 pm")}</span>
          </p>
        </div>
      </div>

      <div className="footer-legal">
        <p>
          {t(
            "Las imágenes y características presentadas son referenciales. El proyecto, sus acabados y especificaciones podrían estar sujetos a modificaciones.",
            "Images and features shown are for reference only. The project, its finishes and specifications may be subject to change.",
          )}
        </p>
        <nav aria-label={t("Información legal", "Legal information")}>
          <a href="#politicas-de-privacidad">{t("Políticas de Privacidad", "Privacy Policy")}</a>
          <span aria-hidden="true">•</span>
          <a href="#terminos-y-condiciones">{t("Términos y Condiciones", "Terms and Conditions")}</a>
          <span aria-hidden="true">•</span>
          <a href="#libro-de-reclamaciones">{t("Libro de Reclamaciones", "Complaints Book")}</a>
        </nav>
        <small>
          {t(
            "© 2025 CREAX Grupo Inmobiliario. Todos los derechos reservados.",
            "© 2025 CREAX Real Estate Group. All rights reserved.",
          )}
        </small>
      </div>

      {floatingContact && (
        <a
          className="footer-floating-contact"
          href="#contacto"
          aria-label={t("Ir a los datos de contacto de CREAX", "Go to CREAX contact details")}
        >
          <Image src="/images/WhatsApp_icon.png" alt="" width={28} height={28} />
        </a>
      )}
    </footer>
  );
}
