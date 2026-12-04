// Turns the raw page text of one school (./raw/<code>.json, a straight copy of the text
// supplied for that school's page) into the shape the school page components read.
//
// Nothing here rewrites wording. Programmes, slugs, placement names and the hero image are
// written by hand in each school's own file (./soet.js, ./socse.js, ...); everything else
// (about text, advantages, dean message, USPs, FAQs, events) is read from the raw text.

const find = (raw, pattern) => raw.sections.find((section) => pattern.test(section.heading)) || null;

const listItems = (section) => (section ? section.blocks.filter((b) => b.t === "ul").flatMap((b) => b.items) : []);
const numberedItems = (section) => (section ? section.blocks.filter((b) => b.t === "ol").flatMap((b) => b.items) : []);

const isLabel = (block, pattern) => (block.t === "strong" || block.t === "h3") && pattern.test(block.text);

// Pulls "Vision" and "Mission" out of the about text so the page can show them as their own cards.
function splitAbout(section) {
  const blocks = [];
  let vision = null;
  let mission = null;

  for (let i = 0; i < section.blocks.length; i += 1) {
    const block = section.blocks[i];
    if (isLabel(block, /^(our\s+)?vision:?$/i) && section.blocks[i + 1]?.t === "p") {
      vision = { label: block.text.replace(/:$/, ""), text: section.blocks[i + 1].text };
      i += 1;
    } else if (isLabel(block, /^(our\s+)?mission:?$/i) && section.blocks[i + 1]?.t === "ul") {
      mission = { label: block.text.replace(/:$/, ""), items: section.blocks[i + 1].items };
      i += 1;
    } else {
      blocks.push(block);
    }
  }
  return { heading: section.heading, blocks, vision, mission, image: section.image ?? null };
}

// "Dr. Name – Designation" is the first bold line of the dean's message, when the page has one.
// signatureCount: how many short closing lines (name, title, email...) to set apart as a signature.
function splitDean(section, { image = null, signatureCount = 0 } = {}) {
  let blocks = [...section.blocks];
  let name = null;
  let designation = null;

  if (blocks[0]?.t === "strong" && blocks[0].text.includes(" – ")) {
    const [first, ...rest] = blocks[0].text.split(" – ");
    name = first.trim();
    designation = rest.join(" – ").trim();
    blocks = blocks.slice(1);
  }

  const signature = signatureCount ? blocks.slice(-signatureCount).map((b) => b.text) : [];
  if (signatureCount) blocks = blocks.slice(0, -signatureCount);

  return { heading: section.heading, name, designation, body: blocks, signature, image };
}

function faqItems(section) {
  const items = [];
  for (let i = 0; i < section.blocks.length; i += 1) {
    const block = section.blocks[i];
    if (block.t === "strong" && section.blocks[i + 1]?.t === "p") {
      items.push({ question: block.text, answer: section.blocks[i + 1].text });
      i += 1;
    }
  }
  return items;
}

function eventGroups(section) {
  const groups = [];
  for (const block of section.blocks) {
    if (block.t === "strong") groups.push({ label: block.text, items: [] });
    else if (block.t === "ul" && groups.length) groups.at(-1).items.push(...block.items);
  }
  return groups;
}

// A table in the programmes section (e.g. the ICSI / ICAI course fees on the Commerce page),
// found by the heading just above it.
function tableAfterHeading(raw, pattern) {
  const blocks = find(raw, /^Programs Offered/i)?.blocks || [];
  const index = blocks.findIndex((b) => b.t === "h3" && pattern.test(b.text));
  const table = index >= 0 ? blocks[index + 1] : null;
  if (!table || table.t !== "table") return null;
  return { heading: blocks[index].text, columns: table.rows[0], rows: table.rows.slice(1) };
}

export function buildSchool(raw, options) {
  const { code, slug, heroImage, banner, deanImage = null, deanSignatureCount = 0, groups,  aboutImage, fees = null,faculty = null, notices, placements, certificateTables = [], showEvents = true, showSkills = true } = options;

  const about = splitAbout(find(raw, /^(About\b|School of Computer Science and Engineering$)/i));
  const dean = find(raw, /^Message/i);
  const skills = find(raw, /^Skill Development/i);
  const events = find(raw, /^Events/i);
  const faqs = find(raw, /^Frequently/i);
  const placementsSection = find(raw, /Placement/i);

  return {
    code,
    slug,
    name: raw.name,
    sourceUrl: raw.url,
    pageTitle: raw.pageTitle,
    metaDescription: raw.metaDescription,
    heroImage,
    aboutImage,
    faculty,
     fees,
    // The banner at the top of the school page: background image, short badge and title.
    banner,
    notices: raw.notices ?? [],

    // Programmes: `groups` keeps the page's own order and headings; `programs` is the same data
    // keyed by level, which is what the programme detail pages look programmes up in.
    groups,
    programs: Object.fromEntries(groups.map((group) => [group.key, group.items])),
    certificateTables: certificateTables.map((pattern) => tableAfterHeading(raw, pattern)).filter(Boolean),

    about,
    advantages: { heading: find(raw, /^Advantages/i).heading, items: numberedItems(find(raw, /^Advantages/i)) },
    dean: dean ? splitDean(dean, { image: deanImage, signatureCount: deanSignatureCount }) : null,
    usps: { heading: find(raw, /USP/i).heading, items: listItems(find(raw, /USP/i)) },
    skills: skills && showSkills ? { heading: skills.heading, items: listItems(skills) } : null,
    placements: { heading: placementsSection.heading, names: placements },
    events: events && showEvents ? { heading: "Events", groups: eventGroups(events) } : null,
    faqs: faqs ? { heading: faqs.heading, items: faqItems(faqs) } : null,
  };
}

// Groups that are degree or diploma programmes. The others (Research Centre, Craft Certificate
// Courses, Social Immersion Program) are listed on the page but are not counted as programmes.
const PROGRAMME_LEVELS = ["diploma", "undergraduate", "postgraduate", "pgdacc"];

// Number of individual programmes a school lists: a programme with specialisations counts
// once per specialisation, anything else counts once.
export function countProgrammes(school) {
  return school.groups
    .filter((group) => PROGRAMME_LEVELS.includes(group.key))
    .reduce((total, group) => total + group.items.reduce((sum, item) => sum + (item.specializations?.length || 1), 0), 0);
}

// Same count for one group, e.g. to label a tab "Undergraduate · 8".
export function countInGroup(group) {
  return group.items.reduce((sum, item) => sum + (item.specializations?.length || 1), 0);
}
