// One school page, built from that school's content (src/schools/data/content/<code>.js).
// Sections appear only when the school's page has that content, always in this order.
import { useMemo } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header/Header";
import SEO from "../../components/SEO/SEO";

import SchoolHero from "./SchoolHero";
import ProgrammesSection from "./ProgrammesSection";
import AboutSection from "./AboutSection";
import AdvantagesSection from "./AdvantagesSection";
import DeanSection from "./DeanSection";
import SkillsSection from "./SkillsSection";
import EventsSection from "./EventsSection";
import FaqSection from "./FaqSection";
import EnquirySection from "./EnquirySection";
import FeeStructureSection  from "../page/SchoolWiseFeeCard";
import FacultySection from "../page/SchoolWiseFacultySection";

export default function SchoolPage({ school }) {
  const flow = useMemo(() => {
    // Light sections alternate between the two surface tones; dark ones stay dark.
    let count = 0;
    const tone = () => (count++ % 2 === 0 ? "base" : "muted");
    const list = [];

    list.push({
      id: "programmes",
      label: "Programmes",
      node: <ProgrammesSection school={school} tone={tone()} />,
    });
    list.push({
      id: "about",
      label: "About",
      node: <AboutSection school={school} tone={tone()} />,
    });
     if (school.dean)
      list.push({
        id: "dean",
        label: "Dean's Message",
        node: <DeanSection school={school} tone={tone()} />,
      });
      if (school.fees)
      list.push({
        id: "dean",
        label: "Dean's Message",
        node: <FeeStructureSection  school={school} tone={tone()} />,
      });
      if (school.faculty)
      list.push({
        id: "dean",
        label: "Dean's Message",
        node: <FacultySection  school={school} tone={tone()} />,
      });
    // list.push({
    //   id: "advantages",
    //   label: "Advantages",
    //   node: <AdvantagesSection school={school} tone={tone()} />,
    // });
   
    if (school.skills)
      list.push({
        id: "skills",
        label: "Skills & Labs",
        node: <SkillsSection school={school} tone={tone()} />,
      });
    if (school.events)
      list.push({
        id: "events",
        label: "Events",
        node: <EventsSection school={school} tone={tone()} />,
      });
    if (school.faqs?.items?.length)
      list.push({
        id: "faq",
        label: "FAQ",
        node: <FaqSection school={school} tone={tone()} />,
      });
    // list.push({ id: "enquire", label: "Contact", node: <EnquirySection /> });

    return list;
  }, [school]);

  return (
    <>
      <SEO title={school.pageTitle} description={school.metaDescription} />
      <Header overlay />
      <SchoolHero school={school} />
      <main className="text-justify [&_h2]:text-left [&_h3]:text-left [&_h4]:text-left [&_button]:text-left [&_li_a]:text-left">
        {flow.map(({ id, node }) => (
          <div key={id}>{node}</div>
        ))}
      </main>
      <Footer />
    </>
  );
}
