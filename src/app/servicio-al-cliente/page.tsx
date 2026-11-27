import type { Metadata } from "next";
import CustomerServiceContent from "@/components/customer-service/CustomerServiceContent";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import LocalizedTitle from "@/i18n/LocalizedTitle";

export const metadata: Metadata = {
  title: "Servicio al Cliente | CREAX Grupo Inmobiliario",
  description:
    "Accede a post venta, trámites, manuales, garantías y atención personalizada de CREAX Grupo Inmobiliario.",
};

export default function ServicioAlClientePage() {
  return (
    <div className="site-frame customer-service-frame">
      <LocalizedTitle es="Servicio al Cliente | CREAX Grupo Inmobiliario" en="Customer Service | CREAX Real Estate Group" />
      <Navbar activeItem="Servicio al Cliente" />
      <CustomerServiceContent />
      <Footer />
    </div>
  );
}
