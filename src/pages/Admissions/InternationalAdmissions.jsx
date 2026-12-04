import AdmissionsPage from "./AdmissionsPage";
import page from "./data/internationalPage";

export default function InternationalAdmissions({ sectionId }) {
  return <AdmissionsPage page={page} sectionId={sectionId} />;
}
