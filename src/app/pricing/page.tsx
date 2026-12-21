import type { Metadata } from "next";
import { PricingTabs } from "@/components/pricing-tabs";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Web development rate card, monthly website management plans, and typical third-party infrastructure costs in NGN.",
};

export default function PricingPage() {
  return (
    <main id="main-content" className="shell inner-page pricing-page">
      <header className="page-intro pricing-intro">
        <p className="section-label">Rate Card · React / Next.js · Node.js / Express · PostgreSQL / MongoDB</p>
        <h1>Web Development &amp; Management Pricing</h1>
        <p>
          Build-only starting prices for new websites, monthly management plans for live sites, and typical third-party
          infrastructure costs.
        </p>
      </header>
      <PricingTabs />
    </main>
  );
}
