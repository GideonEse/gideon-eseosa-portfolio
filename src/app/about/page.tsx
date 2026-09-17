import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { certifications, stack } from "@/content/profile";

export const metadata: Metadata = { title: "About", description: "About Gideon Ehijene Eseosa, his education, current software and ICT work, technical tools and certifications." };

export default function AboutPage() {
  return (
    <main id="main-content" className="shell inner-page">
      <header className="page-intro"><h1>About me</h1><p>I’m a Computer Science and Mathematics graduate working across software development and ICT support in Lagos.</p></header>
      <div className="about-lead"><p className="large-prose">My work moves between interfaces, APIs and the systems people rely on every day. At SAHCO, that means software work connected to an internal medical clinic platform alongside support for devices, networks and end users.</p><p>I build with JavaScript and TypeScript across React, Next.js, Node.js and Express, and work with SQL, PostgreSQL and MongoDB. I’m interested in graduate and junior opportunities where I can keep learning and contribute across a product.</p></div>
      <section className="about-section" aria-labelledby="education-heading"><div><p className="section-label">01 / Education</p><h2 id="education-heading">Education</h2></div><div className="about-entry"><span>2021–2025</span><div><h3>B.Sc. Computer Science and Mathematics</h3><p>Crawford University</p></div></div></section>
      <section className="about-section" aria-labelledby="stack-heading"><div><p className="section-label">02 / Practice</p><h2 id="stack-heading">Tools I use</h2></div><div className="stack-list">{stack.map((group) => <div key={group.label}><h3>{group.label}</h3><p>{group.items}</p></div>)}<p className="stack-note">Additional exposure: AI workflows and Genkit in some projects; Windows systems and networking fundamentals through ICT support.</p></div></section>
      <section className="about-section" aria-labelledby="certifications-heading"><div><p className="section-label">03 / Learning</p><h2 id="certifications-heading">Certifications</h2></div><div className="cert-list">{certifications.map((item) => <div key={item.title}><span>{item.year}</span><div><h3>{item.title}</h3><p>{item.issuer}</p></div></div>)}</div></section>
      <div className="page-end-link"><Link className="text-link" href="/experience">Where I’ve worked <ArrowIcon diagonal size={16} /></Link></div>
    </main>
  );
}
