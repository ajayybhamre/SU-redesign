// "Explore <school>" page: the school-wide sections (USPs, vision & mission, team, VAP, awards,
// achievements, events, gallery, organogram, calendar, magazine, FAQ) behind the same sidebar
// that the programme pages use. Content comes from ./exploreContent.js.
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import Footer from "../../components/Footer";
import Header from "../../components/Header/Header";
import SEO from "../../components/SEO/SEO";
import ProgrammeLayout from "../programme/ProgrammeLayout";
import { buildSections } from "../programme/sections";
import { schoolPath } from "../../utils/schoolPaths";
import { getSchool } from "../data/content";
import { getExploreContent } from "./exploreContent";

export default function ExplorePage({ schoolSlug }) {
  const school = getSchool(schoolSlug);
  if (!school) return null;

  const title = `Explore ${school.code}`;
  const sections = buildSections(getExploreContent(school.code));

  return (
    <>
      <SEO title={`${title} | ${school.name}`} description={`USPs, vision and mission, team, awards, achievements, events, gallery and more for the ${school.name}.`} />
      <Header overlay />
      <Breadcrumb
        badge={school.name}
        title={title}
        image={school.banner.image}
        trail={[
          { label: "Home", to: "/" },
          { label: "Schools", to: "/schools" },
          { label: school.code, to: schoolPath(school.slug) },
          { label: title },
        ]}
      />
      <ProgrammeLayout programme={{ title }} sections={sections} sidebarTitle={title} sidebarSubtitle={school.name} />
      <Footer />
    </>
  );
}
