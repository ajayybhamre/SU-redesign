import { Accordion, Body, BulletList, CardGrid, CtaButton, DataTable, GroupList, ImageGrid, LinkGrid, PeopleGrid, SectionShell } from "../ui/blocks";

// Fallback for any section key that has no dedicated component.
// Renders whichever fields exist: body, items, groups, cards, links, tables / table, images, cta.
// Use it for school-specific sections, e.g. in a programme file:
//   clinicalTraining: { type: "generic", title: "Clinical Training", body: "...", items: [...] }
export default function GenericSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>
      <BulletList items={data.items} columns={data.listColumns} />
      <GroupList groups={data.groups} />
      <CardGrid cards={data.cards} />
      <LinkGrid links={data.links} />
      {data.imageGroups?.map((group) => (
        <ImageGrid key={group.heading} images={group.images} heading={group.heading} />
      ))}
      <PeopleGrid people={data.people} />
      {data.peopleGroups?.map((group) => (
        <PeopleGrid key={group.heading} people={group.people} heading={group.heading} />
      ))}
      <DataTable table={data.table} />
      {data.tables?.map((table, index) => (
        <DataTable key={`${index}-${table.heading}`} table={table} heading={table.heading} />
      ))}
      <ImageGrid images={data.images} />
      <Accordion items={data.accordion} />
      <CtaButton cta={data.cta} />
    </SectionShell>
  );
}
