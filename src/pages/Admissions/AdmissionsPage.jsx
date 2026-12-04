// Shared page for National and International Admissions. Same look as the school pages
// (Header, Breadcrumb banner, content panel), but without a sidebar: the sections are opened from the
// Admissions dropdown in the header. Each section has its own address (see paths.js) and `sectionId` picks it.
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import Footer from "../../components/Footer";
import Header from "../../components/Header/Header";
import SEO from "../../components/SEO/SEO";
import { buildSections } from "../../schools/programme/sections";
import AdmissionSection from "./AdmissionSection";

// Every section in the content files has `type: "admission"`, which maps to AdmissionSection.
const profile = { sections: { admission: { Component: AdmissionSection } } };

export default function AdmissionsPage({ page, sectionId }) {
  const sections = buildSections(page.content, profile);
  const active = sections.find((section) => section.id === sectionId) || sections[0];
  const ActiveComponent = active?.Component;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} />
      <Header overlay />
      <Breadcrumb
        badge={page.badge}
        title={page.title}
        description={page.description}
        image={page.image}
        trail={[{ label: "Home", to: "/" }, { label: "Admissions" }, { label: page.title }, { label: active?.title }]}
      />
      <section className="bg-[var(--surface)] pb-10 pt-10 transition-colors duration-300 md:pb-12 md:pt-12">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-8">
          <div className="min-h-[600px] min-w-0 rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-6 md:p-10">
            {ActiveComponent && <ActiveComponent key={active.id} data={active.data} title={active.title} programme={{ title: page.title }} />}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
