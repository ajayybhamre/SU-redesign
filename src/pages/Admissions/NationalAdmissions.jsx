import AdmissionsPage from "./AdmissionsPage";
import page from "./data/nationalPage";

// One route per section (see paths.js); `sectionId` says which one to show.
export default function NationalAdmissions({ sectionId }) {
  return <AdmissionsPage page={page} sectionId={sectionId} />;
}
