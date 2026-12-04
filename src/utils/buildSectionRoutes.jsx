import { Route } from "react-router-dom";
import { LegacySectionRoute } from "../components/SectionPage";
import { SECTION_ROUTES, LEGACY_BASE } from "./sitePaths";

/* One <Route> per main-site URL, plus the old entry URL (redirects ?tab=). */
export function buildSectionRoutes(section, Component, defaultTab) {
  const legacy = LEGACY_BASE[section];

  const routes = SECTION_ROUTES[section]
    .filter(({ path }) => path !== legacy)
    .map(({ path, tab }) => (
      <Route key={path} path={path} element={<Component key={tab} tab={tab} />} />
    ));

  // The old entry URL (e.g. /exams, /about). For Research it is also the
  // main-site URL, so it renders the overview tab itself.
  routes.push(
    <Route
      key={legacy}
      path={legacy}
      element={
        <LegacySectionRoute
          section={section}
          Component={Component}
          defaultTab={defaultTab}
        />
      }
    />
  );
  return routes;
}
