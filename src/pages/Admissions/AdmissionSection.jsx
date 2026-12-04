import { Accordion, Body, BulletList, CardGrid, CtaButton, DataTable, GroupList, ImageGrid, LinkGrid, SectionShell } from "../../schools/programme/ui/blocks";
import { ActionButtons, ConditionList, ContactList, EventList, FaqSidebar, FigureImage, LogoGrid, NoteList, SchoolAccordion, SchoolCards, SideTabs, StepList } from "./blocks";

// One section of an Admissions page. Same job as GenericSection (schools/programme/sections), plus
// numbered steps, action buttons and a contact list. Renders whichever fields the section has:
//   body, steps, items, groups, cards, table / tables (each may have `conditions` shown under it), notes, schoolCards,
// schoolAccordion (eligibility), sideTabs (sidebar inside a section), events, logos, figure, faqCategories (FAQ with sidebar), imageGroups, links, accordion, actions, contact, cta
export default function AdmissionSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      {/* Text is justified and runs the full width of the panel (no narrow column, so no wide word gaps). */}
      <div className="[&_.max-w-3xl]:max-w-none [&_p]:text-justify [&_li]:text-justify">
      <SectionContent data={data} />
      {data.sideTabs && (
        <SideTabs
          tabs={data.sideTabs}
          renderTab={(tab) => (
            <div key={tab.id}>
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[var(--ink)]">{tab.heading || tab.title}</h3>
              <SectionContent data={tab} />
            </div>
          )}
        />
      )}
      </div>
    </SectionShell>
  );
}

// Everything a section (or one side tab of a section) can show.
function SectionContent({ data }) {
  return (
    <>
      <FigureImage figure={data.figure} />
      <Body>{data.body}</Body>
      <GroupList groups={data.introGroups} />
      <StepList steps={data.steps} heading={data.stepsHeading} />
      <BulletList items={data.items} columns={data.listColumns} />
      <GroupList groups={data.groups} />
      <CardGrid cards={data.cards} />
      <DataTable table={data.table} />
      <ConditionList conditions={data.table?.conditions} />
      {data.tables?.map((table, index) => (
        <div key={`${index}-${table.heading}`}>
          <DataTable table={table} heading={table.heading} />
          <ConditionList conditions={table.conditions} />
          <NoteList notes={table.notes} heading={table.notesHeading} />
        </div>
      ))}
      <NoteList notes={data.notes} heading={data.notesHeading} />
      <SchoolCards schools={data.schoolCards} />
      <SchoolAccordion schools={data.schoolAccordion} />
      <FaqSidebar categories={data.faqCategories} />
      <EventList events={data.events} heading={data.eventsHeading} />
      {data.imageGroups?.map((group) => (
        <ImageGrid key={group.heading} images={group.images} heading={group.heading} />
      ))}
      <LinkGrid links={data.links} />
      <Accordion items={data.accordion} />
      <ContactList contact={data.contact} heading={data.contactHeading} />
      <ActionButtons actions={data.actions} />
      <LogoGrid logos={data.logos} heading={data.logosHeading} />
      <CtaButton cta={data.cta} />
    </>
  );
}
