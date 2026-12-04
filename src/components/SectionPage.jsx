import { Navigate, useSearchParams } from "react-router-dom";
import {
  hasMainPath,
  tabPath,
} from "../utils/sitePaths";

/*
  Renders a tabbed page (About, Placements, Research, Campus Life, Exams)
  for an entry URL. Old links such as /exams?tab=results are redirected to
  the tab URL (/results).
*/
export function LegacySectionRoute({ section, Component, defaultTab }) {
  const [params] = useSearchParams();
  const tab = params.get("tab");

  if (tab && hasMainPath(section, tab)) {
    return <Navigate to={tabPath(section, tab)} replace />;
  }
  const active = tab || defaultTab;
  return <Component key={active} tab={active} />;
}
