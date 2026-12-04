import { Body, BulletList, CtaButton, DataTable, FeeCards, GroupList, LinkGrid, SectionShell } from "../ui/blocks";

export default function FeesSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>
      <FeeCards programmes={data.programmes} />
      <DataTable table={data.table} />
      <GroupList groups={data.groups} />
      <BulletList items={data.items} />
      <LinkGrid links={data.links} />
      <CtaButton cta={data.cta} />
    </SectionShell>
  );
}
