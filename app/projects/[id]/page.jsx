import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCaseStudyView from "@/components/ProjectCaseStudyView";
import { fetchProjectById, fetchProjects } from "@/lib/api";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = await fetchProjectById(resolvedParams.id);
  if (!project) {
    return { title: "Project Case Study" };
  }
  return {
    title: `${project.title} | Project Case Study`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const resolvedParams = await params;
  const project = await fetchProjectById(resolvedParams.id);
  if (!project) notFound();

  return (
    <div className="min-h-screen overflow-x-clip bg-[#020604] text-zinc-100">
      <Navbar />
      <div className="lg:pl-[84px]">
      <main className="pb-20 pt-24 lg:pt-12">
        <ProjectCaseStudyView project={project} />
      </main>
      <Footer />
      </div>
    </div>
  );
}
