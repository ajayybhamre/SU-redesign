import { Navigate, Route } from "react-router-dom";
import CourseDetails from "../schools/components/CourseDetails";
import { SCHOOL_SLUGS, schoolPath } from "./schoolPaths";

/*
  pages: { "<school-slug>": SchoolPageComponent }
  Per school: the school page, every programme page (/<school>/:courseSlug)
  and the old /schools/<school> URL (redirects to the school page).
*/
export function buildSchoolRoutes(pages) {
  return SCHOOL_SLUGS.flatMap((slug) => {
    const Page = pages[slug];
    return [
      <Route key={`${slug}-school`} path={schoolPath(slug)} element={<Page />} />,
      <Route
        key={`${slug}-programme`}
        path={`/${slug}/:courseSlug`}
        element={<CourseDetails schoolSlug={slug} />}
      />,
      <Route
        key={`${slug}-legacy`}
        path={`/schools/${slug}`}
        element={<Navigate to={schoolPath(slug)} replace />}
      />,
    ];
  });
}
