import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { experience } from "@/content/experience";

export const metadata: Metadata = { title: "Experience", description: "Gideon Ehijene Eseosa's experience at SAHCO, Libra Motors Ltd and Afriteq Academy." };

export default function ExperiencePage() {
  return (
    <main id="main-content" className="shell inner-page">
      <header className="page-intro"><h1>Experience</h1><p>My SAHCO role (NYSC service, March–December 2026) combined software development with practical workplace ICT support. Earlier work gave me internship and teaching experience.</p></header>
      <div className="experience-list">{experience.map((item, index) => <article className="experience-item" key={item.company}><span className="experience-index">0{index + 1}</span><div><p className="experience-period">{item.period}</p><h2>{item.company}</h2><h3>{item.role}</h3><p>{item.description}</p>{item.details.length > 0 && <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}</div></article>)}</div>
      <section className="experience-education"><p className="section-label">Education</p><div><h2>Crawford University</h2><p>B.Sc. Computer Science and Mathematics · 2021–2025</p></div></section>
      <div className="page-end-link"><Link className="text-link" href="/contact">Get in touch <ArrowIcon diagonal size={16} /></Link></div>
    </main>
  );
}
