import { Navigate, useParams } from "react-router-dom";
import CourseDetails from "../schools/components/CourseDetails";
import { SCHOOL_SLUGS, programmePath } from "../utils/schoolPaths";

/* Old /schools/<school>/<programme> links redirect to the main-site style URL. */
export function LegacyProgrammeRedirect() {
  const { schoolSlug, courseSlug } = useParams();
  if (SCHOOL_SLUGS.includes(schoolSlug)) {
    return <Navigate to={programmePath(schoolSlug, courseSlug)} replace />;
  }
  return <CourseDetails />;
}
