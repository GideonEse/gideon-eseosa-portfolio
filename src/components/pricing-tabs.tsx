"use client";

import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import {
  infrastructureCosts,
  managementExclusions,
  managementPlans,
  managementTerms,
  ownershipHandover,
  packageAddons,
  websitePackages,
} from "@/content/pricing";

type TabId = "packages" | "management" | "infrastructure";

const tabs: { id: TabId; label: string }[] = [
  { id: "packages", label: "Website Packages" },
  { id: "management", label: "Website Management" },
  { id: "infrastructure", label: "Infrastructure & Hosting" },
];

export function PricingTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("packages");
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = tabs[nextIndex].id;
      setActiveTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  }

  return (
    <div className="pricing-wrap">
      <div className="pricing-toolbar">
        <div className="pricing-tabs" role="tablist" aria-label="Pricing sections">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={`pricing-tab ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "packages" && (
        <section
          id="panel-packages"
          className="pricing-panel"
          role="tabpanel"
          aria-labelledby="tab-packages"
        >
          <div className="pricing-callout">
            <p>
              All prices below are <strong>build-only</strong> (development &amp; deployment). Domains, hosting, managed
              databases, cloud storage, paid APIs, and copywriting are billed directly to the client.
            </p>
          </div>

          <div className="pricing-section-head">
            <h2>Website Packages</h2>
          </div>

          <div className="pricing-table-wrap">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Starting Price</th>
                  <th>Scope Included</th>
                  <th>Not Included (Extra)</th>
                </tr>
              </thead>
              <tbody>
                {websitePackages.map((pkg) => (
                  <tr key={pkg.category}>
                    <td className="pricing-cell-title" data-label="Category">{pkg.category}</td>
                    <td className="pricing-cell-price" data-label="Starting Price">{pkg.startingPrice}</td>
                    <td data-label="Scope Included">{pkg.scope}</td>
                    <td className="pricing-cell-muted" data-label="Not Included (Extra)">{pkg.outOfScope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pricing-subblock">
            <h3>Add-Ons &amp; Terms</h3>
            <div className="pricing-addons-grid">
              {packageAddons.map((item) => (
                <div key={item.title} className="pricing-addon-card">
                  <div className="pricing-addon-top">
                    <h4>{item.title}</h4>
                    {item.price && <span className="pricing-addon-price">{item.price}</span>}
                  </div>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pricing-footer-note">
            <p>
              Need a custom portal, admin dashboard, RBAC system, or full-stack web application? Quoted separately after
              a brief discovery call.
            </p>
            <Link className="text-link" href="/contact">
              Discuss a project <ArrowIcon diagonal size={15} />
            </Link>
          </div>
        </section>
      )}

      {activeTab === "management" && (
        <section
          id="panel-management"
          className="pricing-panel"
          role="tabpanel"
          aria-labelledby="tab-management"
        >
          <div className="pricing-callout">
            <p>
              Monthly care for a live website: updates, backups, security and fixes, so the site keeps working without
              you managing it. Each plan has a clear scope. Any work beyond it is quoted before it starts.
            </p>
          </div>

          <div className="pricing-plans-grid">
            {managementPlans.map((plan) => (
              <article key={plan.tier} className="pricing-plan-card">
                <p className="pricing-plan-tier">{plan.tier}</p>
                <p className="pricing-plan-price">{plan.price}</p>
                <p className="pricing-plan-summary">{plan.summary}</p>
                <ul className="pricing-plan-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pricing-terms-grid">
            <div>
              <h3>Not included in the monthly fee</h3>
              <ul className="pricing-bullet-list">
                {managementExclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Terms</h3>
              <ul className="pricing-bullet-list">
                {managementTerms.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {activeTab === "infrastructure" && (
        <section
          id="panel-infrastructure"
          className="pricing-panel"
          role="tabpanel"
          aria-labelledby="tab-infrastructure"
        >
          <div className="pricing-callout">
            <p>
              <strong>Who Pays What:</strong> To keep ownership clean and prevent surprise renewals, all third-party
              infrastructure accounts are registered under your name/company and billed directly by the provider (or
              passed through at cost).
            </p>
          </div>

          <div className="pricing-section-head">
            <h2>Typical Third-Party Costs (NGN)</h2>
          </div>

          <div className="pricing-table-wrap">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Typical Cost (NGN)</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {infrastructureCosts.map((row) => (
                  <tr key={row.service}>
                    <td className="pricing-cell-title" data-label="Service">{row.service}</td>
                    <td className="pricing-cell-price" data-label="Typical Cost (NGN)">{row.estimate}</td>
                    <td className="pricing-cell-muted" data-label="Notes">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pricing-cell-muted">
            Note: Third-party provider prices are indicative and may vary over time due to exchange rates and provider
            pricing updates.
          </p>

          <div className="pricing-callout pricing-handover">
            <h3>Ownership &amp; Handover</h3>
            <ul className="pricing-bullet-list">
              {ownershipHandover.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
