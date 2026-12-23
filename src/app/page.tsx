import Hero from "@/components/home/Hero";
import HomeVideoBackdrop from "@/components/home/HomeVideoBackdrop";
import ProjectsGrid from "@/components/home/ProjectsGrid";
import StatsBanner from "@/components/home/StatsBanner";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import LocalizedTitle from "@/i18n/LocalizedTitle";

export default function Home() {
  return (
    <div className="site-frame" id="home">
      <LocalizedTitle es="CREAX Grupo Inmobiliario" en="CREAX Real Estate Group" />
      <Navbar overlay />
      <main>
        <Hero />
        <HomeVideoBackdrop>
          <StatsBanner />
          <ProjectsGrid />
          <Testimonials />
        </HomeVideoBackdrop>
      </main>
      <Footer floatingContact={false} />
    </div>
  );
}
