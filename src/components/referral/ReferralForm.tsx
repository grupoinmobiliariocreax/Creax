"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { featuredProjects } from "@/data/projects";
import { referralDistricts, referralEndpoint } from "@/data/referral";
import { useT } from "@/i18n/LanguageProvider";
import type { ReferralFormValues, ReferralPayload } from "@/types/referral";

const emptyValues: ReferralFormValues = {
  nombre_refiere: "",
  apellido_refiere: "",
  correo_refiere: "",
  celular_refiere: "",
  dni_refiere: "",
  nombre_referido: "",
  apellido_referido: "",
  correo_referido: "",
  celular_referido: "",
  dni_referido: "",
  distrito: "",
  proyecto: "",
};

type Status = "idle" | "sending" | "success" | "error";

interface FieldConfig {
  name: keyof ReferralFormValues;
  label: string;
  labelEn: string;
  type: "text" | "email" | "tel";
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "email";
  pattern?: string;
  maxLength?: number;
  title?: string;
  titleEn?: string;
}

function personFields(suffix: "refiere" | "referido", own: boolean): FieldConfig[] {
  return [
    {
      name: `nombre_${suffix}`,
      label: "Nombre",
      labelEn: "First name",
      type: "text",
      autoComplete: own ? "given-name" : "off",
    },
    {
      name: `apellido_${suffix}`,
      label: "Apellido",
      labelEn: "Last name",
      type: "text",
      autoComplete: own ? "family-name" : "off",
    },
    {
      name: `correo_${suffix}`,
      label: "Correo electrónico",
      labelEn: "Email",
      type: "email",
      autoComplete: own ? "email" : "off",
      inputMode: "email",
    },
    {
      name: `celular_${suffix}`,
      label: "Celular",
      labelEn: "Mobile phone",
      type: "tel",
      autoComplete: own ? "tel-national" : "off",
      inputMode: "tel",
      pattern: "9[0-9]{8}",
      maxLength: 9,
      title: "Ingresa un celular de 9 dígitos que empiece con 9.",
      titleEn: "Enter a 9-digit mobile number starting with 9.",
    },
    {
      name: `dni_${suffix}`,
      label: "DNI",
      labelEn: "ID number (DNI)",
      type: "text",
      autoComplete: "off",
      inputMode: "numeric",
      pattern: "[0-9]{8}",
      maxLength: 8,
      title: "Ingresa un DNI de 8 dígitos.",
      titleEn: "Enter an 8-digit ID number.",
    },
  ] as FieldConfig[];
}

const ownFields = personFields("refiere", true);
const referredFields = personFields("referido", false);

export default function ReferralForm() {
  const [values, setValues] = useState<ReferralFormValues>(emptyValues);
  const [accepted, setAccepted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  // Cambiar la key remonta el formulario y borra el estado "tocado" (:user-invalid) de los campos.
  const [formKey, setFormKey] = useState(0);
  const t = useT();

  const sending = status === "sending";

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    const isNumeric = name.startsWith("dni_") || name.startsWith("celular_");
    setValues((current) => ({
      ...current,
      [name]: isNumeric ? value.replace(/\D/g, "") : value,
    }));
    if (status === "success" || status === "error") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !accepted) return;

    const payload: ReferralPayload = {
      ...(Object.fromEntries(
        Object.entries(values).map(([key, value]) => [key, value.trim()]),
      ) as ReferralFormValues),
      acepto_terminos: "Sí",
    };

    setStatus("sending");

    try {
      // text/plain evita el preflight OPTIONS que Google Apps Script no responde.
      const response = await fetch(referralEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      // Si el script responde JSON con { result: "error" } se informa; otra respuesta 200 es éxito.
      let outcome = "";
      try {
        const result = JSON.parse(await response.text()) as { result?: unknown; status?: unknown };
        outcome = String(result.result ?? result.status ?? "").toLowerCase();
      } catch {
        outcome = "";
      }
      if (outcome === "error") throw new Error("El script devolvió un error");

      setValues(emptyValues);
      setAccepted(false);
      setFormKey((key) => key + 1);
      setStatus("success");
    } catch (error) {
      console.error("Refiere y Gana: no se pudo enviar el registro", error);
      setStatus("error");
    }
  }

  function renderField(field: FieldConfig, idPrefix: string) {
    const id = `${idPrefix}-${field.name}`;
    return (
      <div className="referral-field" key={field.name}>
        <label className="referral-sr-only" htmlFor={id}>
          {t(field.label, field.labelEn)}
        </label>
        <input
          id={id}
          name={field.name}
          type={field.type}
          placeholder={t(field.label, field.labelEn)}
          value={values[field.name]}
          onChange={handleChange}
          autoComplete={field.autoComplete}
          inputMode={field.inputMode}
          pattern={field.pattern}
          maxLength={field.maxLength}
          title={field.title && t(field.title, field.titleEn ?? field.title)}
          disabled={sending}
          required
        />
      </div>
    );
  }

  return (
    <form className="referral-form" key={formKey} onSubmit={handleSubmit} aria-busy={sending}>
      <fieldset className="referral-fieldset" disabled={sending}>
        <legend>{t("Datos personales", "Your details")}</legend>
        <div className="referral-grid">{ownFields.map((field) => renderField(field, "refiere"))}</div>
      </fieldset>

      <fieldset className="referral-fieldset referral-fieldset--referred" disabled={sending}>
        <legend>{t("¿A quién deseas referir?", "Who would you like to refer?")}</legend>
        <div className="referral-grid">
          {referredFields.map((field) => renderField(field, "referido"))}

          <div className="referral-field">
            <label className="referral-sr-only" htmlFor="referido-distrito">
              {t("Distrito", "District")}
            </label>
            <select
              id="referido-distrito"
              className="referral-select"
              name="distrito"
              value={values.distrito}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                {t("Seleccione el distrito", "Select a district")}
              </option>
              {referralDistricts.map((district) => (
                <option key={district} value={district}>
                  {district === "Otro" ? t("Otro", "Other") : district}
                </option>
              ))}
            </select>
          </div>

          <div className="referral-field referral-field--full">
            <label className="referral-sr-only" htmlFor="referido-proyecto">
              {t("Proyecto", "Project")}
            </label>
            <select
              id="referido-proyecto"
              className="referral-select"
              name="proyecto"
              value={values.proyecto}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                {t("Selecciona tu proyecto", "Select a project")}
              </option>
              {featuredProjects.map((project) => (
                <option key={project.slug} value={project.name}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <label className="referral-terms">
        <input
          type="checkbox"
          name="acepto_terminos"
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
          disabled={sending}
          required
        />
        <span>
          {t("He leído y acepto los", "I have read and accept the")}{" "}
          <a href="#terminos-y-condiciones">
            <strong>{t("Términos y condiciones", "Terms and conditions")}</strong>
          </a>{" "}
          {t(
            "y la Política de privacidad de CREAX Grupo Inmobiliario.",
            "and the Privacy Policy of CREAX Real Estate Group.",
          )}
        </span>
      </label>

      <button className="referral-submit" type="submit" disabled={sending}>
        {sending ? t("Enviando...", "Sending...") : t("Enviar", "Send")}
      </button>

      <p
        className={`referral-message${status === "error" ? " referral-message--error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status === "success" &&
          t(
            "¡Gracias! Registramos a tu referido. Nuestro equipo se pondrá en contacto pronto.",
            "Thank you! We have registered your referral. Our team will be in touch soon.",
          )}
        {status === "error" &&
          t(
            "No pudimos enviar tu registro en este momento. Inténtalo nuevamente en unos minutos.",
            "We could not send your registration right now. Please try again in a few minutes.",
          )}
      </p>
    </form>
  );
}
