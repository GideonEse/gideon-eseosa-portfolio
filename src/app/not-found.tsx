import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";

export default function NotFound() {
  return <main id="main-content" className="shell inner-page not-found"><p className="section-label">404 / Page not found</p><h1>This page isn’t here<span className="period">.</span></h1><p>The link may have moved. The work is still close by.</p><Link className="button button-primary" href="/projects">Explore projects <ArrowIcon /></Link></main>;
}
