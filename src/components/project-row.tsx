import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowIcon } from "@/components/arrow-icon";

export function ProjectRow({ project, featured = false }: { project: Project; featured?: boolean }) {
  const image = project.images[project.thumbnailIndex ?? 0];
  return (
    <article className={`project-row ${featured ? "project-row-featured" : ""}`}>
      <Link className="project-image-link" href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} loading={featured ? "eager" : "lazy"} sizes="(max-width: 720px) 100vw, 600px" className="project-image" />
      </Link>
      <div className="project-row-copy">
        <div><p className="project-category">{project.category}</p><h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3><p className="project-summary">{project.summary}</p></div>
        <p className="project-role">{project.role}</p>
        <p className="project-stack">{project.stack.filter((item) => !["React Router", "SQL", "OpenAPI", "Figma", "jsPDF", "xlsx"].includes(item)).join(" · ")}</p>
        <Link className="text-link" href={`/projects/${project.slug}`}>View case study <ArrowIcon size={16} /></Link>
      </div>
    </article>
  );
}

