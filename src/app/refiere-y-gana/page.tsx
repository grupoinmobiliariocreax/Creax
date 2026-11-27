import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import LocalizedTitle from "@/i18n/LocalizedTitle";
import ReferralContent from "@/components/referral/ReferralContent";

export const metadata: Metadata = {
  title: "Refiere y Gana | CREAX Grupo Inmobiliario",
  description:
    "Recomienda a un familiar o amigo y gana hasta S/ 2,000 cuando compre un departamento en un proyecto de CREAX Grupo Inmobiliario.",
};

export default function RefiereYGanaPage() {
  return (
    <div className="site-frame referral-frame">
      <LocalizedTitle es="Refiere y Gana | CREAX Grupo Inmobiliario" en="Refer & Earn | CREAX Real Estate Group" />
      <Navbar activeItem="Refiere y Gana" />
      <ReferralContent />
      <Footer />
    </div>
  );
}
