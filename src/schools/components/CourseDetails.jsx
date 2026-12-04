// Route entry for a programme page: /<school-folder>/<programme> (see utils/schoolPaths.js).
// It only decides which page to show; the pages themselves live in their own files.

import { useParams } from "react-router-dom";

import { getProgramDetails } from "../data/courseDetailsData";
import { resolveProgrammeSlug } from "../../utils/schoolPaths";
import ProgrammeNotFound from "../programme/ProgrammeNotFound";
import ProgrammePage from "../programme/ProgrammePage";
import SchoolDetails from "./SchoolDetails";
import ExplorePage from "../explore/ExplorePage";
import { EXPLORE_PAGE } from "../explore/exploreData";

export default function CourseDetails({ schoolSlug: schoolFromRoute }) {
  const params = useParams();
  const schoolSlug = schoolFromRoute ?? params.schoolSlug;
  // /<school>/commonpage is the school's "Explore" page, not a programme.
  if (params.courseSlug === EXPLORE_PAGE) return <ExplorePage schoolSlug={schoolSlug} />;

  const courseSlug = params.courseSlug && resolveProgrammeSlug(schoolSlug, params.courseSlug);

  if (!courseSlug) return <SchoolDetails schoolSlug={schoolSlug} />;

  const programme = getProgramDetails(schoolSlug, courseSlug);
  return programme ? <ProgrammePage programme={programme} /> : <ProgrammeNotFound />;
}
