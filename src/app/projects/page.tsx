import type { Metadata } from "next";
import { ProjectRow } from "@/components/project-row";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Projects", description: "Selected work by Gideon Ehijene Eseosa: IMASE AGRO Global, Kynexa and Smart Attendance." };

export default function ProjectsPage() {
  return (
    <main id="main-content" className="shell inner-page">
      <header className="page-intro"><h1>Projects</h1><p>A full-stack marketplace, a collaborative event platform and an academic attendance prototype. Explore the interfaces, my contributions and the decisions behind each project.</p></header>
      <div className="project-list projects-page-list">{projects.map((project, index) => <ProjectRow key={project.slug} project={project} featured={index === 0} />)}</div>
    </main>
  );
}
