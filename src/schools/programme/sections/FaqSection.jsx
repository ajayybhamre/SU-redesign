import { Accordion, Body, SectionShell } from "../ui/blocks";

// data.items: [{ question, answer }] — answer is a string or an array of paragraphs.
export default function FaqSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>
      <Accordion items={data.items} />
    </SectionShell>
  );
}
