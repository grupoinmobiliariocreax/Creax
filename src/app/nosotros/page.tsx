import type { Metadata } from "next";
import AboutContent from "@/components/nosotros/AboutContent";
import AboutBackdrop from "@/components/nosotros/AboutBackdrop";
import ServicesSection from "@/components/nosotros/ServicesSection";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import LocalizedTitle from "@/i18n/LocalizedTitle";

export const metadata: Metadata = {
  title: "Nosotros | CREAX Grupo Inmobiliario",
  description:
    "Conoce la trayectoria, misión y visión de CREAX Grupo Inmobiliario.",
};

export default function NosotrosPage() {
  return (
    <div className="site-frame">
      <LocalizedTitle es="Nosotros | CREAX Grupo Inmobiliario" en="About Us | CREAX Real Estate Group" />
      <Navbar activeItem="Nosotros" />
      <AboutBackdrop>
        <AboutContent />
        <ServicesSection />
      </AboutBackdrop>
      <Footer />
    </div>
  );
}
