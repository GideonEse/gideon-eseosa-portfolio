import type { Metadata } from "next";
import { ArrowIcon } from "@/components/arrow-icon";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "Contact", description: "Contact Gideon Ehijene Eseosa for graduate, junior software or ICT support opportunities." };

export default function ContactPage() {
  return (
    <main id="main-content" className="shell inner-page contact-page">
      <header className="page-intro"><h1>Get in touch</h1><p>Open to graduate and junior opportunities across software engineering, frontend, backend, full-stack development and ICT support.</p></header>
      <div className="contact-grid"><div className="contact-primary"><a href={`mailto:${profile.email}`} className="contact-email">{profile.email}<ArrowIcon diagonal size={27} /></a><p>Email is the easiest way to reach me. You can also call or connect through LinkedIn.</p><a href={`tel:${profile.phoneHref}`} className="contact-phone">{profile.phoneLabel}</a></div><div className="contact-aside"><div><p className="section-label">Working arrangements</p><p>Remote, hybrid or onsite.</p></div><div><p className="section-label">Relocation</p><p>Within Nigeria or internationally.</p></div><div><p className="section-label">Elsewhere</p><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon diagonal size={15} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowIcon diagonal size={15} /></a></div><a className="button button-outline" href={profile.cv} download>Download CV <ArrowIcon diagonal /></a></div></div>
    </main>
  );
}
