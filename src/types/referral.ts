/** Llaves exactas que espera el Google Apps Script de "Refiere y Gana". */
export interface ReferralPayload {
  nombre_refiere: string;
  apellido_refiere: string;
  correo_refiere: string;
  celular_refiere: string;
  dni_refiere: string;
  nombre_referido: string;
  apellido_referido: string;
  correo_referido: string;
  celular_referido: string;
  dni_referido: string;
  distrito: string;
  proyecto: string;
  acepto_terminos: "Sí";
}

export type ReferralFormValues = Omit<ReferralPayload, "acepto_terminos">;

export type ReferralStepIcon = "user-plus" | "phone" | "gift";

export interface ReferralStep {
  number: number;
  title: string;
  description: string;
  icon: ReferralStepIcon;
}

export type ReferralBenefitIcon = "money" | "people" | "shield";

export interface ReferralBenefit {
  title: string;
  description: string;
  icon: ReferralBenefitIcon;
}
