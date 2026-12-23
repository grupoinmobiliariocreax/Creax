import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ProjectDetailContent from "@/components/projects/ProjectDetailContent";
import { featuredProjects } from "@/data/projects";
import LocalizedTitle from "@/i18n/LocalizedTitle";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

/** La ficha depende del slug de la URL: se permite que la navegación espere a cargarla. */
export const instant = false;

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  if (!featuredProjects.some((item) => item.slug === "eterna-primavera" && item.details)) {
    throw new Error("Faltan los datos de referencia para las fichas de proyectos.");
  }

  return (
    <div className="site-frame">
      <LocalizedTitle
        es={`${project.name} | CREAX Grupo Inmobiliario`}
        en={`${project.name} | CREAX Real Estate Group`}
      />
      <Navbar />
      <ProjectDetailContent slug={project.slug} />
      <Footer />
    </div>
  );
}
