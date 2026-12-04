import { BulletList, CardGrid, Callout, Profile, SectionShell } from "../ui/blocks";

// `profile` (optional) puts a person card, e.g. the Head of Department, above the text.
export default function OverviewSection({ data, programme }) {
  return (
    <SectionShell eyebrow="Overview" heading={data.heading || programme.title}>
      <Profile profile={data.profile} />
      <Callout>{data.body}</Callout>
      <BulletList items={data.items} heading={data.itemsHeading} columns={2} />
      <CardGrid cards={data.cards} heading={data.cardsHeading} />
    </SectionShell>
  );
}
