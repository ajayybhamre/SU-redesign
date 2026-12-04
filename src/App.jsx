import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { buildSectionRoutes } from "./utils/buildSectionRoutes";
import { buildSchoolRoutes } from "./utils/buildSchoolRoutes";
import { LegacyProgrammeRedirect } from "./components/SchoolRedirects";
import { RESULTS_BASE, TRANSCRIPT_PATH, PHD_PATH } from "./utils/sitePaths";
import { useEffect, useState } from "react";

import Home from "./pages/Home/Home";
import Preloader from "./components/Preloader/Preloader";
import AOS from "aos";
import "aos/dist/aos.css";
import CursorArrow from "./components/CursorArrow";
import Popup from "./components/Popup";
import About from "./pages/About/About";
import Placement from "./pages/Placement/Placement";
import CampusLife from "./pages/CampusLife/CampusLife";
// import GrievanceRedressal from "./pages/GrievanceRedressal/GrievanceRedressal";
import Gallery from "./pages/Gallery/Gallery";
import Exams from "./pages/Exams/Exams";
import ResultLookup from "./pages/Exams/ResultLookup";
import TranscriptApplication from "./pages/Exams/TranscriptApplication";
import FloatingAction from "./components/FloatingAction";
import CourseDetails from "./schools/components/CourseDetails";
import SOET from "./schools/SOET/SOET";
import SOCSE from "./schools/SOCSE/SOCSE";
import SOCMS from "./schools/SOCMS/SOCMS";
import SOS from "./schools/SOS/SOS";
import SOPS from "./schools/SOPS/SOPS";
import SOL from "./schools/SOL/SOL";
import SOD from "./schools/SOD/SOD";

import NationalAdmissions from "./pages/Admissions/NationalAdmissions";
import InternationalAdmissions from "./pages/Admissions/InternationalAdmissions";
import { NATIONAL_PATHS, INTERNATIONAL_PATHS, nationalPath, internationalPath } from "./pages/Admissions/paths";

import Schools from "./schools/Schools";
import AcademicsPage from "./pages/Academics/AcademicsPage";
import RegulationsPage from "./pages/Academics/pages/RegulationsPage";
import EvaluationPage from "./pages/Academics/pages/EvaluationPage";
import CalendarPage from "./pages/Academics/pages/CalendarPage";
import COE from "./pages/COE/COE";
import COENotices from "./pages/COE/Notices";
import COEResults from "./pages/COE/Results";
import COETimetables from "./pages/COE/Timetables";
import COEHowToApply from "./pages/COE/HowToApply";
import Careers from "./pages/careers/Careers";
import CareerApplication from "./pages/careers/CareerApplication";
import CurrentOpenings from "./pages/careers/CurrentOpenings";

// IQAC Main Page & Sub-Pages
import IQAC from "./pages/IQAC/IQAC";

import IQACAimsObjectivesPage from "./pages/IQAC/subpages/IQACAimsObjectivesPage";
import IQACMembersPage from "./pages/IQAC/subpages/IQACMembersPage";
import IQACSustainabilityPage from "./pages/IQAC/subpages/IQACSustainabilityPage";
import IQACStrategicPlanPage from "./pages/IQAC/subpages/IQACStrategicPlanPage";
import IQACCommitteesPage from "./pages/IQAC/subpages/IQACCommitteesPage";
import IQACMinutesPage from "./pages/IQAC/subpages/IQACMinutesPage";
import IQACIIQADisclosurePage from "./pages/IQAC/subpages/IQACIIQADisclosurePage";
import IQACPublicDisclosurePage from "./pages/IQAC/subpages/IQACPublicDisclosurePage";
import IQACAcademicPolicyPage from "./pages/IQAC/subpages/IQACAcademicPolicyPage";
import IQACFeedbackSystemPage from "./pages/IQAC/subpages/IQACFeedbackSystemPage";
import IQACInstitutionalDistinctivenessPage from "./pages/IQAC/subpages/IQACInstitutionalDistinctivenessPage";
import IQACNAACPage from "./pages/IQAC/subpages/IQACNAACPage";
import CentralLibraryPage from "./pages/Library/CentralLibraryPage";
import Research from "./pages/Research/Research";
import AdjunctFaculty from "./pages/Adjunct-Faculty/AdjunctFaculty";
import Phd from "./pages/Phd/Phd";
import PhdAdmission from "./pages/Phd/PhdAdmission";
import PhdDegreeAwarded from "./pages/Phd/PhdDegreeAwarded";
import PhdInfoDegreesAwarded from "./pages/Phd/PhdInfoDegreesAwarded";
import PhdUndertaking from "./pages/Phd/PhdUndertaking";

import ScrollProgressBar from "./components/Animated/ScrollProgressBar";
import ScrollToTop from "./ScrollToTop";
import AnnouncementsNotices from "./components/Footer-Pages/Quick-Links/AnnouncementsNotices";
import UGCNotification from "./components/Footer-Pages/Quick-Links/UGCNotification";
import AcademicCouncil from "./components/Footer-Pages/useful-links/AcademicCouncil";
import ErpLogin from "./components/Footer-Pages/useful-links/ErpLogin";
import SunPolicy from "./components/Footer-Pages/useful-links/SunPolicy";
import NSS from "./components/Footer-Pages/Info-Links/NSS";
import NCC from "./components/Footer-Pages/Info-Links/NCC";
import NEP from "./components/Footer-Pages/Info-Links/NEP";
import Committees from "./components/Footer-Pages/Info-Links/Committees";
import RTI from "./components/Footer-Pages/Info-Links/RTI";
import PrivacyPolicy from "./components/Footer-Pages/legal/PrivacyPolicy";
import TermsConditions from "./components/Footer-Pages/legal/TermsConditions";
import UGCGallery from "./components/Footer-Pages/Quick-Links/UGCGallery";
import FAQ from "./components/Footer-Pages/Quick-Links/FAQ";
import EnquiryPopup from "./components/EnquiryPopup/EnquiryPopup";

function LegacyResultRedirect() {
  const { slug } = useParams();
  return <Navigate to={`${RESULTS_BASE}/${slug}`} replace />;
}

function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    AOS.init({
      duration: 2000,
      once: true,
    });
  }, []);

  useEffect(() => {
    // Hide preloader after 2 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader loading={loading} />;
  }

  return (
    <>
      <CursorArrow />
      <BrowserRouter>
        <ScrollProgressBar />
        <ScrollToTop />
        <Popup />
        <Routes>

          {buildSectionRoutes("about", About, "about-us")}
          {buildSectionRoutes("placements", Placement, "overview")}
          {buildSectionRoutes("research", Research, "overview")}
          {buildSectionRoutes("campusLife", CampusLife, "gallery-media")}
          {buildSectionRoutes("exams", Exams, "notices")}
          <Route path="/events" element={<Navigate to="/gallery-media" replace />} />
          <Route path={`${RESULTS_BASE}/:slug`} element={<ResultLookup />} />
          <Route path={TRANSCRIPT_PATH} element={<TranscriptApplication />} />
          <Route path="/exams/results/:slug" element={<LegacyResultRedirect />} />
          <Route path="/exams/transcript-application" element={<Navigate to={TRANSCRIPT_PATH} replace />} />
          <Route path={PHD_PATH} element={<Phd />} />
          <Route path="/phd" element={<Navigate to={PHD_PATH} replace />} />
          <Route path="/" element={<Home />} />
          {/* Admissions: every section has its own address, same as the main website (see pages/Admissions/paths.js) */}
          {Object.entries(NATIONAL_PATHS).map(([id, path]) => (
            <Route key={path} path={path} element={<NationalAdmissions sectionId={id} />} />
          ))}
          {Object.entries(INTERNATIONAL_PATHS)
            .filter(([id]) => id !== "brochure") /* the brochure page is shared and already routed above */
            .map(([id, path]) => (
              <Route key={path} path={path} element={<InternationalAdmissions sectionId={id} />} />
            ))}

          {/* Old admission URLs keep working */}
          <Route path="/national-admissions" element={<Navigate to={nationalPath("apply-online")} replace />} />
          <Route path="/international-admissions" element={<Navigate to={internationalPath("overview")} replace />} />
          <Route path="/apply" element={<Navigate to={nationalPath("apply-online")} replace />} />
          <Route path="/programs" element={<Navigate to={nationalPath("programs-offered")} replace />} />
          <Route path="/scholarships" element={<Navigate to={nationalPath("scholarships")} replace />} />
          <Route path="/documents" element={<Navigate to={nationalPath("document-list")} replace />} />
          <Route path="/fee-structure" element={<Navigate to={nationalPath("fee-structure")} replace />} />
          <Route path="/help" element={<Navigate to={nationalPath("faqs")} replace />} />
          <Route path="/brochure" element={<Navigate to={nationalPath("brochure")} replace />} />
          <Route path="/international" element={<Navigate to={internationalPath("overview")} replace />} />
          <Route path="/international/admision-procedure" element={<Navigate to={internationalPath("admission-procedure")} replace />} />
          <Route path="/international-admission/overview" element={<Navigate to={internationalPath("overview")} replace />} />
          <Route path="/international-admission/how-to-apply" element={<Navigate to={internationalPath("admission-procedure")} replace />} />
          <Route path="/admission-process" element={<Navigate to={internationalPath("admission-procedure")} replace />} />
          <Route path="/international-admission/programs" element={<Navigate to={internationalPath("programs-offered")} replace />} />
          <Route path="/programs-offered" element={<Navigate to={internationalPath("programs-offered")} replace />} />
          <Route path="/international-admission/partnerships" element={<Navigate to={internationalPath("mous")} replace />} />
          <Route path="/international-partnerships" element={<Navigate to={internationalPath("mous")} replace />} />
          <Route path="/international-admission/faqs" element={<Navigate to={nationalPath("faqs")} replace />} />
          <Route path="/international-faqs" element={<Navigate to={nationalPath("faqs")} replace />} />
          <Route path="/international-admission/contact" element={<Navigate to="/" replace />} />
          <Route path="/how-to-reach" element={<Navigate to={internationalPath("how-to-reach")} replace />} />
          <Route path="/contact" element={<Navigate to="/" replace />} />

          <Route path="/notice-annoucement" element={<AnnouncementsNotices />} />
          <Route path="/ugc-notices" element={<UGCNotification />} />
          <Route path="/acm" element={<AcademicCouncil />} />
          <Route path="/erp-login" element={<ErpLogin />} />
          <Route path="/sun-policy" element={<SunPolicy />} />
          <Route path="/nss" element={<NSS />} />
          <Route path="/ncc" element={<NCC />} />
          <Route path="/nep" element={<NEP />} />
          <Route path="/commitees" element={<Committees />} />
          <Route path="/committees" element={<Committees />} />
          <Route path="/iqac/rti" element={<RTI />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/ugc-gallery" element={<UGCGallery />} />
          <Route path="/faq" element={<FAQ />} />

          {/* Future Pages */}
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/schools" element={<Schools />} />
          {buildSchoolRoutes({
            "engineering-technology": SOET,
            "computer-science": SOCSE,
            management: SOCMS,
            science: SOS,
            pharma: SOPS,
            law: SOL,
            "fashion-beauty": SOD,
          })}
          <Route path="/schools/:schoolSlug/:courseSlug" element={<LegacyProgrammeRedirect />} />
          <Route path="/academics/regulations" element={<RegulationsPage />} />
          <Route path="/academics/evaluation" element={<EvaluationPage />} />
          <Route path="/academics/calendar" element={<CalendarPage />} />
          <Route path="/coe" element={<COE />} />
          <Route path="/coe/notices" element={<COENotices />} />
          <Route path="/coe/results" element={<COEResults />} />
          <Route path="/coe/timetables" element={<COETimetables />} />
          <Route path="/coe/how-to-apply" element={<COEHowToApply />} />
          <Route path="/jobs/jobs" element={<Careers />} />
          <Route path="/jobs/current-opening" element={<CurrentOpenings />} />
          <Route path="/jobs/career" element={<CareerApplication />} />
          {/* <Route path="/academic" element={<Academics />} /> */}

          {/* IQAC Landing Page & Sub-Pages */}
          <Route path="/iqac" element={<IQAC />} />
          <Route path="/iqac/about" element={<IQAC />} />
          <Route path="/iqac/aims-objectives" element={<IQACAimsObjectivesPage />} />
          <Route path="/iqac/members" element={<IQACMembersPage />} />
          <Route path="/iqac/sustainability" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/sustainability/gender-sensitivity" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/gender-sensitivity" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/sustainability/energy-conservation-measures" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/energy-conservation-measures.php" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/energy-conservation-measures" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/sustainability/waste-management" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/waste-management.php" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/waste-management" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/sustainability/water-conservation" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/sustainability/water-conservation-facilities" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/water-conservation-facilities.php" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/water-conservation-facilities" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/water-conservation" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/sustainability/green-campus" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/sustainability/green-campus-initiatives" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/green-campus-initiatives.php" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/institutional-values-social-responsibilities/green-campus-initiatives" element={<IQACSustainabilityPage />} />
          <Route path="/iqac/strategic-plan" element={<IQACStrategicPlanPage />} />
          <Route path="/iqac/committees" element={<IQACCommitteesPage />} />
          <Route path="/iqac/minutes" element={<IQACMinutesPage />} />
          <Route path="/iqac/iiqa-disclosure" element={<IQACIIQADisclosurePage />} />
          <Route path="/iqac/self-disclosure" element={<IQACIIQADisclosurePage />} />
          <Route path="/iqac/public-disclosure" element={<IQACPublicDisclosurePage />} />
          <Route path="/iqac/naac" element={<IQACNAACPage />} />
          <Route path="/iqac/academic-policy" element={<IQACAcademicPolicyPage />} />
          <Route path="/iqac/feedback-system" element={<IQACFeedbackSystemPage />} />
          <Route path="/iqac/institutional-distinctiveness" element={<IQACInstitutionalDistinctivenessPage />} />

          {/* Research & PhD */}
          <Route path="/research/phd/admission" element={<PhdAdmission />} />
          <Route path="/phd/admission" element={<Navigate to="/research/phd/admission" replace />} />
          <Route path="/research/phd/degree-awarded" element={<PhdDegreeAwarded />} />
          <Route path="/phd/degree-awarded" element={<Navigate to="/research/phd/degree-awarded" replace />} />
          <Route path="/research/phd/info-degrees-awarded" element={<PhdInfoDegreesAwarded />} />
          <Route path="/phd/info-degrees-awarded" element={<Navigate to="/research/phd/info-degrees-awarded" replace />} />
          <Route path="/research/phd/undertaking" element={<PhdUndertaking />} />
          <Route path="/phd/undertaking" element={<Navigate to="/research/phd/undertaking" replace />} />

          {/* Library Page */}
          <Route path="/central-library" element={<CentralLibraryPage />} />
          <Route path="/adjunct-faculty" element={<AdjunctFaculty />} />
          {/* <Route path="/schools/engineering" element={<SchoolEngineering />} /> */}
          <Route path="/schools/engineering/:courseSlug" element={<CourseDetails />} />

        </Routes>

        <FloatingAction />
        <EnquiryPopup />
      </BrowserRouter>
    </>
  );
}

export default App;