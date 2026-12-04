import { Body, BulletList, DataTable, GroupList, LinkGrid, SectionShell } from "../ui/blocks";

export default function BoardSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>
      <DataTable table={data.table} />
      {data.tables?.map((table, index) => (
        <DataTable key={`${index}-${table.heading}`} table={table} heading={table.heading} />
      ))}
      <LinkGrid links={data.links} />
      <GroupList groups={data.groups} />
      <BulletList items={data.items} />
    </SectionShell>
  );
}
