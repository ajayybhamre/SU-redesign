import { Body, CardGrid, GroupList, ImageGrid, LinkGrid, SectionShell } from "../ui/blocks";

// Labs are shown as a grid of cards. `items` (plain strings) and `cards` both work.
// `images` adds a photo grid: [{ alt }] leaves the photo blank, [{ alt, image }] shows it (and opens it in a pop-up).
export default function LabsSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>
      <ImageGrid images={data.images} />
      <CardGrid cards={data.cards || data.items} />
      <GroupList groups={data.groups} />
      <LinkGrid links={data.links} />
    </SectionShell>
  );
}
