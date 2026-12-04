import { Body, BulletList, CardGrid, DataTable, GroupList, ImageGrid, SectionShell } from "../ui/blocks";

// Headed groups of bullets, then any number of headed tables (`tables: [{ heading, columns, rows }]`).
export default function AchievementSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>
      <GroupList groups={data.groups} />
      {data.imageGroups?.map((group) => (
        <ImageGrid key={group.heading} images={group.images} heading={group.heading} />
      ))}
      {data.tables?.map((table, index) => (
        <DataTable key={`${index}-${table.heading}`} table={table} heading={table.heading} />
      ))}
      <BulletList items={data.items} heading={data.itemsHeading} />
      <CardGrid cards={data.cards} heading={data.cardsHeading} />
    </SectionShell>
  );
}
