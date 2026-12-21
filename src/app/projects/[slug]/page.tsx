import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/arrow-icon";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : { title: "Project not found" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.findIndex((entry) => entry.slug === slug) + 1) % projects.length];

  return (
    <main id="main-content" className="project-detail">
      <div className="shell detail-intro">
        <Link href="/projects" className="back-link"><span className="back-arrow"><ArrowIcon size={15} /></span> All projects</Link>
        <p className="section-label">Project {project.number} / 03</p>
        <h1>{project.title}</h1>
        <div className="detail-intro-grid"><p className="detail-lead">{project.summary}</p><dl><div><dt>Type</dt><dd>{project.category}</dd></div><div><dt>My role</dt><dd>{project.role}</dd></div></dl></div>
      </div>

      <div className="shell detail-hero-image"><Image src={project.images[0].src} width={project.images[0].width} height={project.images[0].height} alt={project.images[0].alt} loading="eager" sizes="(max-width: 1100px) 100vw, 1100px" /><span>{project.images[0].caption}</span></div>

      <div className="shell detail-body">
        <section className="detail-section detail-overview"><p className="section-label">01 / Overview & role</p><div><h2>The context</h2><p>{project.context}</p><p><strong>My role:</strong> {project.role}.</p></div></section>
        <section className="detail-section"><p className="section-label">02 / What I built</p><div><h2>The work</h2><ul className="editorial-list">{project.built.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="detail-gallery" aria-labelledby="gallery-heading"><div className="section-top"><div><p className="section-label">03 / Screenshots</p><h2 id="gallery-heading">Project screenshots</h2></div></div><div className="gallery-grid">{project.images.slice(1).map((image) => <figure key={image.src}><Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(max-width: 720px) 100vw, 50vw" /><figcaption>{image.caption}</figcaption></figure>)}</div></section>
        <section className="detail-section"><p className="section-label">04 / Technical decisions</p><div><h2>Decisions in the code</h2><div className="decision-list">{project.decisions.map((decision) => <div key={decision.title}><h3>{decision.title}</h3><p>{decision.text}</p></div>)}</div></div></section>
        {project.learning && <section className="detail-section"><p className="section-label">05 / What I learned</p><div><h2>Learning by building</h2><p>{project.learning}</p></div></section>}
        <section className="detail-section"><p className="section-label">{project.learning ? "06" : "05"} / Stack & links</p><div><h2>Tools used</h2><p className="stack-text">{project.stack.join(" · ")}</p><div className="detail-links">{project.live && <a className="button button-primary" href={project.live} target="_blank" rel="noopener noreferrer">{project.slug === "kynexa" ? "View live beta" : "View live frontend"} <ArrowIcon diagonal /></a>}{project.source && <a className="button button-outline" href={project.source} target="_blank" rel="noopener noreferrer">View source <ArrowIcon diagonal /></a>}{!project.source && <p>A public source link is unavailable for this project.</p>}</div>{project.slug === "imase-agro" && <p className="evidence-note">The linked client has been deployed. This case study describes verified source code; current backend runtime behavior has not been independently verified here.</p>}</div></section>
      </div>
      <Link className="shell next-project" href={`/projects/${next.slug}`}><span>Next project</span><strong>{next.title}</strong><ArrowIcon diagonal size={26} /></Link>
    </main>
  );
}

