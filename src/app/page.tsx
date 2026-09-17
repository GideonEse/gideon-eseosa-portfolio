import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { ProjectRow } from "@/components/project-row";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="shell hero">
        <div className="hero-copy">
          <h1>Gideon Ehijene Eseosa</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">I build web applications and APIs with React, Next.js, Node.js and PostgreSQL.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/projects">View projects <ArrowIcon /></Link><Link className="button button-outline" href="/contact">Get in touch</Link></div>
        </div>
        <aside className="hero-context" aria-label="Location and current role"><p>Based in <strong>Lagos, Nigeria</strong></p><div><p>Currently at <Link href="/experience">SAHCO <ArrowIcon diagonal size={14} /></Link></p><span>Software development &amp; ICT support</span></div></aside>
      </section>
      <section className="shell home-section selected-work" aria-labelledby="selected-work-heading">
        <div className="section-top"><h2 id="selected-work-heading">Selected projects</h2><Link className="text-link" href="/projects">All projects <ArrowIcon size={15} /></Link></div>
        <div className="home-projects">{projects.map((project, index) => <ProjectRow key={project.slug} project={project} featured={index === 0} />)}</div>
      </section>
      <section className="shell home-section preview-grid" aria-label="Experience and background">
        <div className="preview-panel"><h2>Experience</h2><div className="preview-meta"><strong>SAHCO</strong><span>{experience[0].role}</span><span>{experience[0].period}</span></div><p>REST API work alongside hands-on support for devices, networks and workplace systems.</p><Link className="text-link" href="/experience">View experience <ArrowIcon size={15} /></Link></div>
        <div className="preview-panel"><h2>About me</h2><div className="preview-meta"><strong>Computer Science and Mathematics graduate</strong><span>Crawford University</span><span>2021–2025</span></div><p>My work brings together user interfaces, APIs and practical technology support.</p><Link className="text-link" href="/about">More about me <ArrowIcon size={15} /></Link></div>
      </section>
      <section className="shell contact-band"><div><h2>Open to opportunities</h2><p>Graduate and junior software roles, technology programmes and ICT support.</p></div><Link className="button button-primary" href="/contact">Get in touch <ArrowIcon /></Link></section>
    </main>
  );
}
