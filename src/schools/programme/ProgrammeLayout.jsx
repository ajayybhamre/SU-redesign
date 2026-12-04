// Part 2 of the page: the sidebar on the left and the active section on the right.
//
// The active section lives in the URL hash (…/aerospace-engineering#fees), so:
//   * every section can be linked to directly,
//   * the browser back button and refresh behave,
//   * nothing is left over when the visitor moves to another programme.

import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import ProgrammeEmptyState from "./ProgrammeEmptyState";
import ProgrammeSidebar from "./ProgrammeSidebar";

export default function ProgrammeLayout({ programme, sections, sidebarTitle, sidebarSubtitle }) {
  const { pathname, hash } = useLocation();
  const panelRef = useRef(null);

  // The chosen section is kept in component state and mirrored into the URL with history.replaceState.
  // That keeps the link shareable (…#fees) without making the router see a "navigation",
  // which is what used to send the page back to the top banner on every click.
  const source = `${pathname}${hash}`;
  const [choice, setChoice] = useState({ source, id: hash.slice(1) });
  // A different programme, or a link that arrives with another #section, resets the choice.
  if (choice.source !== source) setChoice({ source, id: hash.slice(1) });
  const selectedId = choice.id;

  const activeSection = sections.find((section) => section.id === selectedId) || sections[0];
  const activeId = activeSection?.id;

  const selectSection = (id) => {
    setChoice({ source, id });
    window.history.replaceState(window.history.state, "", `${pathname}#${id}`);
    // Only bring the panel back into view if the visitor has scrolled past its top.
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const ActiveComponent = activeSection?.Component;

  return (
    <section className="bg-[var(--surface)] pb-10 pt-10 transition-colors duration-300 md:pb-12 md:pt-12">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-8">
        {ActiveComponent ? (
          <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
            <ProgrammeSidebar
              sections={sections}
              activeId={activeId}
              onSelect={selectSection}
              title={sidebarTitle}
              subtitle={sidebarSubtitle}
            />
            <div
              ref={panelRef}
              className="min-h-[700px] min-w-0 scroll-mt-28 rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-6 md:p-10"
            >
              <ActiveComponent data={activeSection.data} title={activeSection.title} programme={programme} />
            </div>
          </div>
        ) : (
          <ProgrammeEmptyState programme={programme} />
        )}
      </div>
    </section>
  );
}
